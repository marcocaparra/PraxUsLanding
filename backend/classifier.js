import { INTENTION_LEVELS, PROFILE_TYPES } from './types.js';

const receosoKeywords = ['golpe', 'fraude', 'autentic', 'confirm', 'desconf', 'medo', 'enganad', 'seguro', 'oficial'];
const perdidoKeywords = ['não entendi', 'nao entendi', 'explica', 'explicação', 'explicacao', 'dúvida', 'duvida', 'confuso', 'não sei', 'nao sei', 'do que se trata'];
const evasivoKeywords = ['depois', 'agora não', 'agora nao', 'sem tempo', 'não posso', 'nao posso', 'talvez', 'ok', 'blz', 'hm'];
const actionKeywords = ['como pagar', 'quero pagar', 'parcelar', 'acordo', 'boleto', 'pix', 'quitar', 'resolver', 'próximo passo', 'proximo passo'];

function normalize(message) {
  return String(message || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

export function classifyMessage(message) {
  const normalized = normalize(message);
  const wordCount = normalized ? normalized.split(/\s+/).filter(Boolean).length : 0;

  if (!normalized || wordCount <= 2 || includesAny(normalized, evasivoKeywords)) {
    return {
      perfil_detectado: PROFILE_TYPES.EVASIVO,
      estado_emocional: 'distante',
      intencao_atual: INTENTION_LEVELS.BAIXA,
    };
  }

  if (includesAny(normalized, receosoKeywords)) {
    return {
      perfil_detectado: PROFILE_TYPES.RECEOSO,
      estado_emocional: 'desconfiado',
      intencao_atual: includesAny(normalized, actionKeywords) ? INTENTION_LEVELS.ALTA : INTENTION_LEVELS.MEDIA,
    };
  }

  if (includesAny(normalized, perdidoKeywords)) {
    return {
      perfil_detectado: PROFILE_TYPES.PERDIDO,
      estado_emocional: 'confuso',
      intencao_atual: INTENTION_LEVELS.MEDIA,
    };
  }

  if (includesAny(normalized, actionKeywords)) {
    return {
      perfil_detectado: PROFILE_TYPES.PERDIDO,
      estado_emocional: 'aberto',
      intencao_atual: INTENTION_LEVELS.ALTA,
    };
  }

  return {
    perfil_detectado: PROFILE_TYPES.PERDIDO,
    estado_emocional: 'em_observacao',
    intencao_atual: INTENTION_LEVELS.MEDIA,
  };
}

