/* Lista/busca de cursos das paginas uepg.html e utfpr.html.
   Todos os cursos, contadores e metricas vem do bd.js via dados.js. */
(function () {
  var instituicao = window.UNIVERSITY || 'ALL';
  var fichas = [];
  var selecionada = null;

  function classeNivel(nivel) {
    if (nivel === 'Alta') return 'alta';
    if (nivel === 'Média') return 'media';
    if (nivel === 'Baixa') return 'baixa';
    return 'media';
  }

  function criarCard(ficha) {
    var r = ficha.resumo;
    var card = document.createElement('div');
    card.className = 'card mb-3 curso-card';
    card.tabIndex = 0;

    var corpo = document.createElement('div');
    corpo.className = 'card-body d-flex justify-content-between align-items-start gap-3';

    var esquerda = document.createElement('div');
    var titulo = document.createElement('h5');
    titulo.className = 'mb-1';
    titulo.textContent = ficha.grupo;
    var sub = document.createElement('p');
    sub.className = 'text-muted mb-1 small';
    sub.textContent = ficha.instituicao + ' • ' + ficha.modalidades;
    var rodape = document.createElement('small');
    rodape.className = 'text-muted';
    rodape.textContent =
      r.candPorVaga === null
        ? 'Sem dados de concorrência'
        : Dados.numero(r.candPorVaga, 2) + ' candidatos/vaga (' + r.ano + ')';
    esquerda.appendChild(titulo);
    esquerda.appendChild(sub);
    esquerda.appendChild(rodape);

    var badge = document.createElement('span');
    badge.className = 'badge-concorrencia ' + classeNivel(r.nivel);
    badge.textContent = r.nivel;

    corpo.appendChild(esquerda);
    corpo.appendChild(badge);
    card.appendChild(corpo);

    function abrir() {
      selecionar(ficha, card);
    }
    card.addEventListener('click', abrir);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrir();
      }
    });
    return card;
  }

  function pill(rotulo, valor) {
    var div = document.createElement('div');
    div.className = 'metric-pill';
    var small = document.createElement('small');
    small.textContent = rotulo;
    var strong = document.createElement('strong');
    strong.textContent = valor;
    div.appendChild(small);
    div.appendChild(strong);
    return div;
  }

  function selecionar(ficha, card) {
    selecionada = ficha;
    document.querySelectorAll('.curso-card.ativo').forEach(function (c) {
      c.classList.remove('ativo');
    });
    if (card) card.classList.add('ativo');

    var r = ficha.resumo;
    var nome = document.getElementById('selectedCourseName');
    var desc = document.getElementById('selectedCourseDescription');
    var metricas = document.getElementById('selectedCourseMetrics');
    if (nome) nome.textContent = ficha.grupo;
    if (desc) {
      desc.textContent =
        ficha.instituicao +
        ' • ' +
        ficha.modalidades +
        (r.ano ? ' • dados de ' + r.ano : '');
    }
    if (metricas) {
      metricas.innerHTML = '';
      metricas.appendChild(pill('Candidatos', Dados.numero(r.candidatos)));
      metricas.appendChild(pill('Vagas', Dados.numero(r.vagas)));
      metricas.appendChild(pill('Cand./vaga', Dados.numero(r.candPorVaga, 2)));
      metricas.appendChild(pill('Nota mín.', Dados.numero(r.notaMinima)));
      metricas.appendChild(pill('Salário méd.', Dados.moeda(r.salario)));
    }

    var painel = document.querySelector('.selected-course-panel');
    var antigo = document.getElementById('saibaMaisBtn');
    if (antigo) antigo.remove();
    if (painel) {
      var link = document.createElement('a');
      link.id = 'saibaMaisBtn';
      link.href = ficha.pagina;
      link.className = 'btn btn-primary w-100 mt-3 py-2 fw-semibold';
      link.textContent = 'Ver tabela e gráficos de ' + ficha.grupo;
      painel.appendChild(link);
    }
  }

  function renderizar(lista) {
    var container = document.getElementById('courseList');
    if (!container) return;
    container.innerHTML = '';
    if (!lista.length) {
      var vazio = document.createElement('p');
      vazio.className = 'text-muted p-3 mb-0';
      vazio.textContent = 'Nenhum curso encontrado.';
      container.appendChild(vazio);
      return;
    }
    lista.forEach(function (ficha) {
      container.appendChild(criarCard(ficha));
    });
  }

  function filtrar() {
    var busca = document.getElementById('searchInput');
    var termo = busca ? busca.value.toLowerCase().trim() : '';
    var aba = document.querySelector('.course-tab.active');
    var alvo = (aba && aba.dataset.tab) || 'ALL';

    var lista = fichas;
    if (termo) {
      lista = lista.filter(function (f) {
        return f.grupo.toLowerCase().indexOf(termo) !== -1;
      });
    }
    var mapa = { HIGH: 'Alta', MEDIUM: 'Média', LOW: 'Baixa' };
    if (mapa[alvo]) {
      lista = lista.filter(function (f) {
        return f.resumo.nivel === mapa[alvo];
      });
    }
    renderizar(lista);
  }

  document.addEventListener('DOMContentLoaded', function () {
    fichas = Dados.grupos(instituicao).sort(function (a, b) {
      return a.grupo.localeCompare(b.grupo, 'pt-BR');
    });

    var uepg = document.getElementById('uepgCount');
    var utfpr = document.getElementById('utfprCount');
    if (uepg) uepg.textContent = Dados.grupos('UEPG').length;
    if (utfpr) utfpr.textContent = Dados.grupos('UTFPR').length;

    var busca = document.getElementById('searchInput');
    if (busca) busca.addEventListener('input', filtrar);

    var abas = document.querySelectorAll('.course-tab');
    if (abas.length && !document.querySelector('.course-tab.active')) {
      abas[0].classList.add('active');
    }
    abas.forEach(function (aba) {
      aba.addEventListener('click', function () {
        abas.forEach(function (a) {
          a.classList.remove('active');
        });
        aba.classList.add('active');
        filtrar();
      });
    });

    filtrar();
    if (fichas.length) {
      selecionar(fichas[0], document.querySelector('.curso-card'));
    }
  });
})();
