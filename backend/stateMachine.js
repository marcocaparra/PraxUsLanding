import { INTENTION_LEVELS, PROFILE_TYPES } from './types.js';

export function updateState(currentState, classificationResult) {
  const nextState = { ...currentState };

  nextState.tentativas = Number(currentState.tentativas || 0) + 1;
  nextState.perfil_detectado = classificationResult.perfil_detectado;
  nextState.intencao_atual = classificationResult.intencao_atual;

  if (currentState.estado_atual === PROFILE_TYPES.PERDIDO && classificationResult.perfil_detectado === PROFILE_TYPES.RECEOSO) {
    nextState.estado_atual = PROFILE_TYPES.RECEOSO;
    return nextState;
  }

  if (currentState.estado_atual === PROFILE_TYPES.RECEOSO && classificationResult.intencao_atual === INTENTION_LEVELS.ALTA) {
    nextState.estado_atual = 'disposto';
    return nextState;
  }

  if (currentState.estado_atual === PROFILE_TYPES.EVASIVO) {
    if (classificationResult.perfil_detectado === PROFILE_TYPES.PERDIDO) {
      nextState.estado_atual = PROFILE_TYPES.PERDIDO;
      return nextState;
    }

    if (classificationResult.perfil_detectado === PROFILE_TYPES.RECEOSO) {
      nextState.estado_atual = PROFILE_TYPES.RECEOSO;
      return nextState;
    }
  }

  nextState.estado_atual = classificationResult.perfil_detectado;
  return nextState;
}

