export const PROFILE_TYPES = Object.freeze({
  PERDIDO: 'perdido',
  RECEOSO: 'receoso',
  EVASIVO: 'evasivo',
});

export const FLOW_STATUS = Object.freeze({
  NOVO: 'novo',
  MENSAGEM_INICIAL_ENVIADA: 'mensagem_inicial_enviada',
  RESPOSTA_ADAPTATIVA_ENVIADA: 'resposta_adaptativa_enviada',
});

export const INTENTION_LEVELS = Object.freeze({
  BAIXA: 'baixa',
  MEDIA: 'media',
  ALTA: 'alta',
});

/**
 * @typedef {Object} ClientRecord
 * @property {number} id_cliente
 * @property {number} session_id
 * @property {string} nome
 * @property {string} genero
 * @property {number} idade
 * @property {string} cidade_uf
 * @property {number} valor_divida
 * @property {number} dias_atraso
 * @property {number} score_credito_mock
 * @property {'perdido'|'receoso'|'evasivo'} perfil_inicial_demo
 * @property {string} estado_atual
 * @property {string} perfil_detectado
 * @property {'baixa'|'media'|'alta'} intencao_atual
 * @property {string} estrategia_atual
 * @property {string} gatilho_atual
 * @property {string} estrategia_inicial
 * @property {string} gatilho_inicial
 * @property {number} tentativas
 * @property {string} mensagem_1
 * @property {string} ultima_mensagem_cliente
 * @property {string} ultima_mensagem_ia
 * @property {string} status_fluxo
 * @property {string} ultima_atualizacao
 * @property {string} texto_validacao_oficial
 */

/**
 * @typedef {Object} OutboundPayload
 * @property {number} id_cliente
 * @property {number} session_id
 */

/**
 * @typedef {Object} InboundPayload
 * @property {number} id_cliente
 * @property {number} session_id
 * @property {string} mensagem
 */

/**
 * @typedef {Object} ClassificationResult
 * @property {'perdido'|'receoso'|'evasivo'} perfil_detectado
 * @property {string} estado_emocional
 * @property {'baixa'|'media'|'alta'} intencao_atual
 */

/**
 * @typedef {Object} DecisionResult
 * @property {string} estrategia_atual
 * @property {string} gatilho_atual
 */

/**
 * @typedef {Object} OutboundResponse
 * @property {number} id_cliente
 * @property {number} session_id
 * @property {string} estrategia_inicial
 * @property {string} gatilho_inicial
 * @property {string} mensagem_1
 * @property {string} status_fluxo
 */

/**
 * @typedef {Object} InboundResponse
 * @property {number} id_cliente
 * @property {number} session_id
 * @property {string} perfil_detectado
 * @property {string} estado_atual
 * @property {'baixa'|'media'|'alta'} intencao_atual
 * @property {string} estrategia_atual
 * @property {string} gatilho_atual
 * @property {number} tentativas
 * @property {string} mensagem_resposta
 */

