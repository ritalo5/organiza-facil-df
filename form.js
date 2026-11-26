(function () {
  const form = document.getElementById('form-lead');
  if (!form) return;
  const feedback = document.getElementById('feedback');

  // UTM e codigo do parceiro vindos da URL.
  const params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => {
    const el = document.getElementById(k);
    if (el) el.value = params.get(k) || '';
  });
  const parceiro = document.getElementById('parceiro-codigo');
  if (parceiro) parceiro.value = params.get('parceiro') || '';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.textContent = '';
    if (!form.reportValidity()) return;

    const dados = Object.fromEntries(new FormData(form).entries());
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    feedback.textContent = 'Enviando...';

    try {
      const resp = await fetch('https://n8n-n8n.arxrrt.easypanel.host/webhook/landing-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      });
      if (!resp.ok) throw new Error('Falha no envio');
      feedback.textContent = 'Recebido! Em breve entramos em contato pelo WhatsApp.';
      form.reset();
      ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => {
        const el = document.getElementById(k);
        if (el) el.value = params.get(k) || '';
      });
    } catch (err) {
      feedback.textContent = 'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.';
    } finally {
      btn.disabled = false;
    }
  });
})();
