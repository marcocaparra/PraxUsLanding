import { PROFILE_TYPES } from './types.js';

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function generateInitialMessage(cliente) {
  const valor = formatCurrency(cliente.valor_divida);

  if (cliente.perfil_inicial_demo === PROFILE_TYPES.RECEOSO) {
    return `Oi, ${cliente.nome}. Estou entrando em contato sobre um valor em aberto de ${valor}. Posso te explicar de forma objetiva o que é essa cobrança e quais são os próximos passos. ${cliente.texto_validacao_oficial}`;
  }

  if (cliente.perfil_inicial_demo === PROFILE_TYPES.EVASIVO) {
    return `Oi, ${cliente.nome}. Vi um valor em aberto de ${valor} no seu cadastro. Se fizer sentido, eu posso te mandar um resumo curto e você me diz se quer continuar por aqui.`;
  }

  return `Oi, ${cliente.nome}. Estou te chamando por causa de um valor em aberto de ${valor}. Se você quiser, eu posso te explicar em uma mensagem curta do que se trata e como seguir sem complicação.`;
}

export function generateAdaptiveResponse(contexto) {
  const { cliente, decision } = contexto;
  const valor = formatCurrency(cliente.valor_divida);

  if (decision.estrategia_atual === 'validacao_transparente') {
    return `Entendo a sua preocupação. Essa conversa trata do valor em aberto de ${valor}, com ${cliente.dias_atraso} dias de atraso, e eu posso te passar os dados de forma objetiva para você validar com calma. ${cliente.texto_validacao_oficial}`;
  }

  if (decision.estrategia_atual === 'baixa_friccao') {
    return `Sem problema. Eu posso resumir em uma linha: existe um valor em aberto de ${valor}. Se quiser, eu sigo daqui com a opção mais simples para você responder.`;
  }

  if (decision.estrategia_atual === 'proximo_passo_objetivo') {
    return `Perfeito. O próximo passo é eu te mostrar a opção disponível para seguir com esse valor de ${valor} de um jeito simples e claro. Se quiser, eu já continuo por aqui.`;
  }

  return `Claro. Essa cobrança se refere a um valor em aberto de ${valor}, hoje com ${cliente.dias_atraso} dias de atraso. Se fizer sentido para você, eu posso seguir com uma explicação breve e mostrar o melhor próximo passo.`;
}

