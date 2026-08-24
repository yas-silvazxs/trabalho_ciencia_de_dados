/* Alternancia de tema (white / black) com persistencia em localStorage.
   Aplica o tema antes da renderizacao e cria o botao de troca em toda pagina. */
(function () {
  var CHAVE = 'tema-site';
  var PADRAO = 'black';

  function temaSalvo() {
    try {
      var t = localStorage.getItem(CHAVE);
      if (t === 'white' || t === 'black') return t;
    } catch (e) {
      /* localStorage indisponivel (file:// restrito) */
    }
    return PADRAO;
  }

  function aplicar(tema) {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem(CHAVE, tema);
    } catch (e) {
      /* ignora */
    }
    atualizarBotao(tema);
    document.dispatchEvent(new CustomEvent('tema:mudou', { detail: { tema: tema } }));
  }

  function atualizarBotao(tema) {
    var btn = document.getElementById('temaToggle');
    if (!btn) return;
    var claro = tema === 'white';
    btn.querySelector('.tema-icone').textContent = claro ? '🌙' : '☀️';
    btn.querySelector('.tema-texto').textContent = claro ? 'Modo black' : 'Modo white';
    btn.setAttribute('aria-label', claro ? 'Ativar modo black' : 'Ativar modo white');
  }

  function criarBotao() {
    if (document.getElementById('temaToggle')) return;
    var btn = document.createElement('button');
    btn.id = 'temaToggle';
    btn.type = 'button';
    btn.className = 'tema-toggle';
    btn.innerHTML = '<span class="tema-icone"></span><span class="tema-texto"></span>';
    btn.addEventListener('click', function () {
      aplicar(document.documentElement.dataset.tema === 'white' ? 'black' : 'white');
    });
    document.body.appendChild(btn);
    atualizarBotao(document.documentElement.dataset.tema || PADRAO);
  }

  // aplica cedo para evitar "flash" do tema errado
  document.documentElement.dataset.tema = temaSalvo();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', criarBotao);
  } else {
    criarBotao();
  }

  window.Tema = {
    atual: function () {
      return document.documentElement.dataset.tema || PADRAO;
    },
    aplicar: aplicar,
    /* cores lidas do CSS para usar nos graficos */
    cores: function () {
      var css = getComputedStyle(document.documentElement);
      return {
        texto: css.getPropertyValue('--texto').trim(),
        textoSuave: css.getPropertyValue('--texto-suave').trim(),
        grade: css.getPropertyValue('--grade-grafico').trim()
      };
    }
  };
})();
