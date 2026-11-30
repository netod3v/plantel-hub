self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || event.request.method !== 'GET') return;

  // Leave accounts, notes and team data on the normal network path.
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Plantel Hub</title><main><h1>Sem conexão</h1><p>Conecte-se à internet e recarregue para abrir o Plantel Hub.</p></main>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  )));
});
