import { PROFILE_TYPES } from './types.js';

export function decideStrategy(currentState) {
  if (currentState.estado_atual === 'disposto') {
    return {
      estrategia_atual: 'proximo_passo_objetivo',
      gatilho_atual: 'continuidade',
    };
  }

  if (currentState.estado_atual === PROFILE_TYPES.RECEOSO) {
    return {
      estrategia_atual: 'validacao_transparente',
      gatilho_atual: 'seguranca',
    };
  }

  if (currentState.estado_atual === PROFILE_TYPES.EVASIVO) {
    return {
      estrategia_atual: 'baixa_friccao',
      gatilho_atual: 'continuidade',
    };
  }

  return {
    estrategia_atual: 'explicacao_curta',
    gatilho_atual: 'clareza',
  };
}

