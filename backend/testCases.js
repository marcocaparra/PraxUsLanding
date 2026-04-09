import { processInbound, processOutbound, resetStore } from './handler.js';

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function runTests() {
  resetStore();

  const outboundJose = processOutbound({ id_cliente: 1, session_id: 1001 });
  assert(outboundJose.estrategia_inicial === 'abertura_clara', 'José deve iniciar com abertura_clara');
  assert(outboundJose.status_fluxo === 'mensagem_inicial_enviada', 'Outbound de José deve atualizar o status');

  const inboundJose = processInbound({
    id_cliente: 1,
    session_id: 1001,
    mensagem: 'Não entendi do que se trata essa cobrança',
  });
  assert(inboundJose.perfil_detectado === 'perdido', 'José deve ser classificado como perdido');
  assert(inboundJose.estrategia_atual === 'explicacao_curta', 'José deve receber explicação curta');

  const inboundCarla = processInbound({
    id_cliente: 2,
    session_id: 1002,
    mensagem: 'Como eu confirmo que isso não é golpe?',
  });
  assert(inboundCarla.perfil_detectado === 'receoso', 'Carla deve ser classificada como receosa');
  assert(
    inboundCarla.mensagem_resposta.endsWith('Para sua segurança, você pode confirmar essas informações no site oficial antes de seguir.'),
    'Resposta da Carla deve terminar com a validação oficial',
  );

  const inboundCarlaAltaIntencao = processInbound({
    id_cliente: 2,
    session_id: 1002,
    mensagem: 'Certo, quais são os próximos passos para resolver isso?',
  });
  assert(inboundCarlaAltaIntencao.estado_atual === 'disposto', 'Carla deve avançar para estado disposto');
  assert(inboundCarlaAltaIntencao.estrategia_atual === 'proximo_passo_objetivo', 'Carla deve receber próximo passo objetivo');

  const inboundMarcos = processInbound({
    id_cliente: 3,
    session_id: 1003,
    mensagem: 'ok',
  });
  assert(inboundMarcos.perfil_detectado === 'evasivo', 'Marcos deve continuar evasivo');
  assert(inboundMarcos.estrategia_atual === 'baixa_friccao', 'Marcos deve receber abordagem de baixa fricção');

  console.log('Todos os testes passaram.');
  console.log({
    outboundJose,
    inboundJose,
    inboundCarla,
    inboundCarlaAltaIntencao,
    inboundMarcos,
  });
}

runTests();
