document.addEventListener("DOMContentLoaded", () => {
  const pista = document.getElementById("carrossel-pista");
  const container = document.getElementById("container-pets");
  const btnAnterior = document.getElementById("btn-anterior");
  const btnProximo = document.getElementById("btn-proximo");

  if (!pista || !container || !btnAnterior || !btnProximo) return;

  const cards = Array.from(pista.querySelectorAll(".card-pet"));
  if (cards.length === 0) return;

  let indiceAtual = 0;


  function cardsPorTela() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function moverCarrossel() {
    const larguraCard = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(pista).gap) || 0;
    const deslocamento = indiceAtual * (larguraCard + gap);

    pista.style.transform = `translateX(-${deslocamento}px)`;


    btnAnterior.disabled = indiceAtual === 0;
    btnProximo.disabled = indiceAtual >= cards.length - cardsPorTela();

    btnAnterior.style.opacity = btnAnterior.disabled ? "0.4" : "1";
    btnProximo.style.opacity = btnProximo.disabled ? "0.4" : "1";
    btnAnterior.style.cursor = btnAnterior.disabled ? "default" : "pointer";
    btnProximo.style.cursor = btnProximo.disabled ? "default" : "pointer";
  }

  function irParaProximo() {
    const maximo = cards.length - cardsPorTela();
    if (indiceAtual < maximo) {
      indiceAtual++;
      moverCarrossel();
    }
  }

  function irParaAnterior() {
    if (indiceAtual > 0) {
      indiceAtual--;
      moverCarrossel();
    }
  }

  btnProximo.addEventListener("click", irParaProximo);
  btnAnterior.addEventListener("click", irParaAnterior);


  window.addEventListener("resize", () => {
    const maximo = cards.length - cardsPorTela();
    if (indiceAtual > maximo) indiceAtual = Math.max(0, maximo);
    moverCarrossel();
  });


  moverCarrossel();
});