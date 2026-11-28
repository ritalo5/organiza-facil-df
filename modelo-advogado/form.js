(function () {
  const form = document.getElementById('form-lead');
  if (!form) return;

  const feedback = document.getElementById('feedback');
  const params = new URLSearchParams(location.search);
  const campanha = document.body.dataset.campanha || '';

  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (chave) {
    const campo = document.getElementById(chave);
    if (!campo) return;
    campo.value = params.get(chave) || (chave === 'utm_campaign' ? campanha : '');
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    // Versao publica de demonstracao: nenhum dado e enviado.
    feedback.textContent = 'Demonstração: nenhum dado foi enviado. Na versão definitiva, o advogado recebe o contato pelo WhatsApp.';
  });
})();
