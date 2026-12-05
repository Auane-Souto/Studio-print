const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Preenche o serviço no formulário quando o visitante clica em "Saiba mais".
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const select = document.querySelector('select[name="servico"]');
    if (select) select.value = link.dataset.service;
  });
});

// Máscara simples para telefones brasileiros.
document.querySelectorAll('input[type="tel"]').forEach(input => {
  input.addEventListener('input', () => {
    let digits = input.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 10) digits = digits.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    else if (digits.length > 6) digits = digits.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    else if (digits.length > 2) digits = digits.replace(/^(\d{2})(\d*)/, '($1) $2');
    input.value = digits;
  });
});

// O formulário prepara a solicitação e abre o WhatsApp da empresa.
const quoteForm = document.querySelector('#quote-form');
quoteForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!quoteForm.reportValidity()) return;

  const data = new FormData(quoteForm);
  const fields = [
    ['Nome', data.get('nome')],
    ['Telefone', data.get('telefone')],
    ['WhatsApp', data.get('whatsapp')],
    ['E-mail', data.get('email')],
    ['Serviço desejado', data.get('servico')],
    ['Mensagem', data.get('mensagem')]
  ];
  const message = 'Olá, Studio Print! Gostaria de solicitar um orçamento.\\n\\n' +
    fields.filter(([, value]) => String(value || '').trim())
      .map(([label, value]) => `${label}: ${String(value).trim()}`).join('\\n');
  const whatsappUrl = `https://wa.me/5583989060567?text=${encodeURIComponent(message)}`;
  document.querySelector('#form-feedback').textContent = 'Abrindo o WhatsApp com sua solicitação preenchida...';
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

// Animação de entrada com fallback para navegadores sem IntersectionObserver.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
