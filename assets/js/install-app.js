(() => {
  const buttons = document.querySelectorAll('[data-install-app]');
  const dialog = document.getElementById('install-dialog');
  const instructions = document.getElementById('install-instructions');
  const standalone = window.matchMedia('(display-mode: standalone)');
  const isAppleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let installPrompt;
  let installed = false;

  function updateButtons() {
    const hidden = installed || standalone.matches || navigator.standalone === true;
    buttons.forEach(button => { button.hidden = hidden; });
  }

  function showInstructions() {
    instructions.textContent = isAppleMobile
      ? 'No Safari, toque em Compartilhar e escolha Adicionar à Tela de Início. Se aparecer a opção Abrir como App da Web, deixe-a ativada.'
      : 'No menu do navegador, procure Instalar app ou Adicionar à tela inicial. No celular, abra o Hub no Chrome se a opção não aparecer.';
    dialog.showModal();
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = undefined;
    installed = true;
    updateButtons();
  });

  standalone.addEventListener('change', updateButtons);
  buttons.forEach(button => button.addEventListener('click', async () => {
    const prompt = installPrompt;
    installPrompt = undefined;
    if (!prompt) {
      showInstructions();
      return;
    }
    try {
      await prompt.prompt();
    } catch {
      showInstructions();
    }
  }));
  updateButtons();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.warn('Plantel Hub: não foi possível registrar o service worker.', error);
    });
  }
})();
