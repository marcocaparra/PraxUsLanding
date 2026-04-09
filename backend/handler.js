import { readFileSync } from 'node:fs';
import { classifyMessage } from './classifier.js';
import { decideStrategy } from './decisionEngine.js';
import { generateAdaptiveResponse, generateInitialMessage } from './responseBuilder.js';
import { updateState } from './stateMachine.js';
import { FLOW_STATUS, PROFILE_TYPES } from './types.js';

const mockClientsPath = new URL('./mockClients.json', import.meta.url);

function loadClients() {
  return JSON.parse(readFileSync(mockClientsPath, 'utf8'));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function keyFor(idCliente, sessionId) {
  return `${idCliente}:${sessionId}`;
}

const initialStore = loadClients();
const store = new Map(initialStore.map((client) => [keyFor(client.id_cliente, client.session_id), clone(client)]));

function ensureNumericId(value, fieldName) {
  if (!Number.isInteger(value)) {
    throw new Error(`${fieldName} deve ser numérico.`);
  }
}

function getClient(idCliente, sessionId) {
  const client = store.get(keyFor(idCliente, sessionId));

  if (!client) {
    throw new Error('Cliente ou sessão não encontrados.');
  }

  return client;
}

function saveClient(client) {
  store.set(keyFor(client.id_cliente, client.session_id), clone(client));
  return client;
}

function nowIso() {
  return new Date().toISOString();
}

function initialDecisionFromProfile(client) {
  if (client.perfil_inicial_demo === PROFILE_TYPES.RECEOSO) {
    return {
      estrategia_inicial: 'abertura_transparente',
      gatilho_inicial: 'seguranca',
    };
  }

  if (client.perfil_inicial_demo === PROFILE_TYPES.EVASIVO) {
    return {
      estrategia_inicial: 'abertura_baixa_friccao',
      gatilho_inicial: 'continuidade',
    };
  }

  return {
    estrategia_inicial: 'abertura_clara',
    gatilho_inicial: 'clareza',
  };
}

export function resetStore() {
  store.clear();
  initialStore.forEach((client) => {
    store.set(keyFor(client.id_cliente, client.session_id), clone(client));
  });
}

export function getClientSnapshot(idCliente, sessionId) {
  return clone(getClient(idCliente, sessionId));
}

export function processOutbound(payload) {
  ensureNumericId(payload.id_cliente, 'id_cliente');
  ensureNumericId(payload.session_id, 'session_id');

  const client = getClient(payload.id_cliente, payload.session_id);
  const initialDecision = initialDecisionFromProfile(client);
  const mensagemInicial = generateInitialMessage(client);

  client.estrategia_inicial = initialDecision.estrategia_inicial;
  client.gatilho_inicial = initialDecision.gatilho_inicial;
  client.mensagem_1 = mensagemInicial;
  client.ultima_mensagem_ia = mensagemInicial;
  client.status_fluxo = FLOW_STATUS.MENSAGEM_INICIAL_ENVIADA;
  client.ultima_atualizacao = nowIso();

  saveClient(client);

  return {
    id_cliente: client.id_cliente,
    session_id: client.session_id,
    estrategia_inicial: client.estrategia_inicial,
    gatilho_inicial: client.gatilho_inicial,
    mensagem_1: client.mensagem_1,
    status_fluxo: client.status_fluxo,
  };
}

export function processInbound(payload) {
  ensureNumericId(payload.id_cliente, 'id_cliente');
  ensureNumericId(payload.session_id, 'session_id');

  if (typeof payload.mensagem !== 'string') {
    throw new Error('mensagem deve ser texto.');
  }

  const client = getClient(payload.id_cliente, payload.session_id);
  const classificationResult = classifyMessage(payload.mensagem);
  const updatedState = updateState(client, classificationResult);
  const decision = decideStrategy(updatedState);
  const mensagemResposta = generateAdaptiveResponse({
    cliente: updatedState,
    classification: classificationResult,
    decision,
  });

  client.ultima_mensagem_cliente = payload.mensagem;
  client.perfil_detectado = classificationResult.perfil_detectado;
  client.estado_atual = updatedState.estado_atual;
  client.intencao_atual = classificationResult.intencao_atual;
  client.estrategia_atual = decision.estrategia_atual;
  client.gatilho_atual = decision.gatilho_atual;
  client.tentativas = updatedState.tentativas;
  client.ultima_mensagem_ia = mensagemResposta;
  client.status_fluxo = FLOW_STATUS.RESPOSTA_ADAPTATIVA_ENVIADA;
  client.ultima_atualizacao = nowIso();

  saveClient(client);

  return {
    id_cliente: client.id_cliente,
    session_id: client.session_id,
    perfil_detectado: client.perfil_detectado,
    estado_atual: client.estado_atual,
    intencao_atual: client.intencao_atual,
    estrategia_atual: client.estrategia_atual,
    gatilho_atual: client.gatilho_atual,
    tentativas: client.tentativas,
    mensagem_resposta: client.ultima_mensagem_ia,
  };
}

