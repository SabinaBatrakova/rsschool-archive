export function connectWS(): WebSocket {
  const ws = new WebSocket('ws://localhost:4000');

  ws.addEventListener('open', () => {
    console.log('CONNECTED');
  });

  ws.addEventListener('close', () => {
    console.log('DISCONNECTED');
  });

  ws.addEventListener('error', () => {
    console.log('ERROR');
  });

  ws.addEventListener('message', (event: MessageEvent) => {
    console.log('MESSAGE', event.data);
  });

  return ws;
}
