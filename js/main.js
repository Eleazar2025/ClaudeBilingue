(function () {
  'use strict';

  // A altura do cabeçalho fixo muda conforme a largura da tela
  const header = document.querySelector('.header');

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--altura-header', header.offsetHeight + 'px');
  }).observe(header);

  const licoes = document.querySelectorAll('.licao');
  const links = document.querySelectorAll('.licoes__link');

  let iniciado = false;

  // Mostra apenas a lição indicada no endereço (padrão: lição 1)
  function mostrarLicao() {
    const alvo = location.hash.slice(1);
    let atual = Array.from(licoes).find((licao) => licao.id === alvo);

    // Âncoras do menu (sobre, contato) não trocam a lição aberta
    if (!atual) {
      if (iniciado) return;
      atual = licoes[0];
    }
    iniciado = true;

    licoes.forEach((licao) => {
      licao.hidden = licao !== atual;
    });

    links.forEach((link) => {
      if (link.hash === '#' + atual.id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('hashchange', mostrarLicao);
  mostrarLicao();

  // Alterna os textos entre inglês e português
  const botoes = document.querySelectorAll('.idioma__botao');
  const textos = document.querySelectorAll('[data-idioma]');

  botoes.forEach((botao) => {
    botao.addEventListener('click', () => {
      const escolha = botao.dataset.escolha;

      textos.forEach((texto) => {
        texto.hidden = texto.dataset.idioma !== escolha;
      });

      botoes.forEach((outro) => {
        outro.setAttribute('aria-pressed', String(outro === botao));
      });
    });
  });
})();
