/* Pagina de curso: monta metricas, tabela, salarios, analise e graficos
   a partir do bd.js. O curso vem de data-grupo/data-instituicao no <body>. */
(function () {
  var grupo = document.body.dataset.grupo;
  var instituicao = document.body.dataset.instituicao;
  var entradas = Dados.porGrupo(grupo, instituicao);
  var graficos = {};

  function texto(id, valor) {
    var el = document.getElementById(id);
    if (el) el.textContent = valor;
  }

  function pill(rotulo, valor) {
    var div = document.createElement('div');
    div.className = 'metric-pill';
    var s = document.createElement('small');
    s.textContent = rotulo;
    var f = document.createElement('strong');
    f.textContent = valor;
    div.appendChild(s);
    div.appendChild(f);
    return div;
  }

  function celula(valor, tag) {
    var td = document.createElement('td');
    if (tag) {
      var span = document.createElement('span');
      span.className = 'curso-tag';
      span.textContent = valor;
      td.appendChild(span);
    } else {
      td.textContent = valor;
    }
    return td;
  }

  function preencherSelect(id, valores, rotuloTodos) {
    var sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = '';
    var todos = document.createElement('option');
    todos.value = 'all';
    todos.textContent = rotuloTodos;
    sel.appendChild(todos);
    valores.forEach(function (v) {
      var opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
  }

  function filtros() {
    var cota = document.getElementById('filtroCota');
    var ano = document.getElementById('filtroAno');
    return {
      cota: cota ? cota.value : 'all',
      ano: ano ? ano.value : 'all'
    };
  }

  function renderTabela() {
    var corpo = document.getElementById('tabelaCorpo');
    if (!corpo) return;
    var f = filtros();
    var linhas = Dados.linhas(entradas).filter(function (l) {
      return (f.cota === 'all' || l.cota === f.cota) && (f.ano === 'all' || l.ano === f.ano);
    });

    corpo.innerHTML = '';
    if (!linhas.length) {
      var tr = document.createElement('tr');
      var td = document.createElement('td');
      td.colSpan = 9;
      td.className = 'tabela-vazia';
      td.textContent = 'Nenhum dado para os filtros selecionados.';
      tr.appendChild(td);
      corpo.appendChild(tr);
      return;
    }

    linhas.forEach(function (l) {
      var tr = document.createElement('tr');
      tr.appendChild(celula(l.ano));
      tr.appendChild(celula(l.curso));
      tr.appendChild(celula(l.cota, true));
      tr.appendChild(celula(l.modalidade));
      tr.appendChild(celula(Dados.numero(l.candidatos)));
      tr.appendChild(celula(Dados.numero(l.vagas)));
      tr.appendChild(celula(Dados.numero(l.candPorVaga, 2)));
      tr.appendChild(celula(Dados.numero(l.notaMinima)));
      tr.appendChild(celula(Dados.moeda(l.salario)));
      corpo.appendChild(tr);
    });
  }

  function renderSalarios() {
    var corpo = document.getElementById('salariosCorpo');
    if (!corpo) return;
    corpo.innerHTML = '';
    var itens = [];
    entradas.forEach(function (c) {
      (c.salariosAtuais || []).forEach(function (s) {
        itens.push(s);
      });
    });
    if (!itens.length) {
      var tr = document.createElement('tr');
      var td = document.createElement('td');
      td.colSpan = 3;
      td.className = 'tabela-vazia';
      td.textContent = 'Sem dados de salário.';
      tr.appendChild(td);
      corpo.appendChild(tr);
      return;
    }
    itens.forEach(function (s) {
      var tr = document.createElement('tr');
      tr.appendChild(celula(s.cargo));
      tr.appendChild(celula(Dados.moeda(s.salario)));
      tr.appendChild(celula(s.referencia));
      corpo.appendChild(tr);
    });
  }

  function renderCabecalho() {
    var r = Dados.resumo(entradas);
    texto('cursoTitulo', grupo);
    texto(
      'cursoSubtitulo',
      instituicao +
        ' • ' +
        entradas
          .map(function (c) {
            return c.modalidade;
          })
          .join(' / ') +
        (r.ano ? ' • dados mais recentes: ' + r.ano : '')
    );

    var metricas = document.getElementById('metricasCurso');
    if (metricas) {
      metricas.innerHTML = '';
      metricas.appendChild(pill('Candidatos (' + r.ano + ')', Dados.numero(r.candidatos)));
      metricas.appendChild(pill('Vagas', Dados.numero(r.vagas)));
      metricas.appendChild(pill('Cand./vaga', Dados.numero(r.candPorVaga, 2)));
      metricas.appendChild(pill('Nota mín. (ampla)', Dados.numero(r.notaMinima)));
      metricas.appendChild(pill('Concorrência', r.nivel));
      metricas.appendChild(pill('Salário médio', Dados.moeda(r.salario)));
    }

    var analise = document.getElementById('analiseTexto');
    if (analise) {
      analise.innerHTML = '';
      entradas.forEach(function (c) {
        if (!c.analise) return;
        var p = document.createElement('p');
        p.textContent = (entradas.length > 1 ? c.nome + ': ' : '') + c.analise;
        analise.appendChild(p);
      });
      var card = analise.closest ? analise.closest('.analise-card') : null;
      if (card) card.style.display = analise.children.length ? '' : 'none';
    }
  }

  function opcoesGrafico(titulo, eixoY, aviso) {
    var cores = window.Tema ? Tema.cores() : { texto: '#eee', textoSuave: '#bbb', grade: '#333' };
    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        title: { display: !!titulo, text: titulo, color: cores.texto, font: { size: 15 } },
        subtitle: {
          display: !!aviso,
          text: aviso || '',
          color: cores.textoSuave,
          font: { size: 12, style: 'italic' },
          padding: { bottom: 6 }
        },
        legend: { position: 'top', labels: { color: cores.texto, font: { size: 12 } } },
        tooltip: { callbacks: {} }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: !!eixoY, text: eixoY, color: cores.textoSuave },
          grid: { color: cores.grade },
          ticks: { color: cores.textoSuave }
        },
        x: {
          grid: { color: cores.grade },
          ticks: { color: cores.textoSuave }
        }
      }
    };
  }

  /* ---------- analise automatica exibida abaixo de cada grafico ---------- */

  function pontosDe(labels, dados) {
    var out = [];
    dados.forEach(function (v, i) {
      if (v !== null && v !== undefined) out.push({ ano: labels[i], valor: v });
    });
    return out;
  }

  function pct(dif, base) {
    if (!base) return null;
    return (dif / base) * 100;
  }

  function variacaoFrase(rotulo, pts, unidade) {
    var ini = pts[0];
    var fim = pts[pts.length - 1];
    var dif = fim.valor - ini.valor;
    var p = pct(dif, ini.valor);
    var base =
      rotulo + ': ' + Dados.numero(ini.valor) + ' em ' + ini.ano + ' e ' + Dados.numero(fim.valor) + ' em ' + fim.ano;
    if (dif === 0) return base + ' — mesmo patamar no início e no fim da série.';
    return (
      base +
      ' — ' +
      (dif > 0 ? 'alta' : 'queda') +
      ' de ' +
      Dados.numero(Math.abs(dif)) +
      ' ' +
      (Math.abs(dif) === 1 ? unidade.replace(/s$/, '') : unidade) +
      (p === null ? '' : ' (' + (dif > 0 ? '+' : '−') + Dados.numero(Math.abs(p), 1) + '%)') +
      ' no período.'
    );
  }

  function totaisPorAno(labels, datasets) {
    return labels.map(function (ano, i) {
      var soma = null;
      datasets.forEach(function (d) {
        var v = d.data[i];
        if (v === null || v === undefined) return;
        soma = (soma || 0) + v;
      });
      return { ano: ano, valor: soma };
    });
  }

  function ultimoIndiceComDado(datasets, labels) {
    for (var i = labels.length - 1; i >= 0; i--) {
      for (var j = 0; j < datasets.length; j++) {
        var v = datasets[j].data[i];
        if (v !== null && v !== undefined) return i;
      }
    }
    return -1;
  }

  function escalaNota() {
    return instituicao === 'UTFPR' ? 'escala UTFPR (0 a 1.000)' : 'escala UEPG (pontuação do vestibular)';
  }

  function analiseCandidatos(serie, datasets) {
    var itens = [];
    var labels = serie.labels;
    var idx = ultimoIndiceComDado(datasets, labels);
    if (idx === -1) return itens;
    var anoFinal = labels[idx];

    datasets.forEach(function (d) {
      if (d.label.indexOf('Ampla concorrência') === -1) return;
      var pts = pontosDe(labels, d.data);
      if (pts.length >= 2) itens.push(variacaoFrase(d.label, pts, 'inscritos'));
      else if (pts.length === 1) {
        itens.push(
          d.label + ': ' + Dados.numero(pts[0].valor) + ' inscritos em ' + pts[0].ano + ', único ano com dado oficial.'
        );
      }
    });

    var totais = totaisPorAno(labels, datasets).filter(function (t) {
      return t.valor !== null;
    });
    if (totais.length) {
      var ordenados = totais.slice().sort(function (a, b) {
        return b.valor - a.valor;
      });
      var pico = ordenados[0];
      var vale = ordenados[ordenados.length - 1];
      if (totais.length > 1 && pico.ano !== vale.ano) {
        itens.push(
          'Pico de procura em ' +
            pico.ano +
            ' com ' +
            Dados.numero(pico.valor) +
            ' inscritos somando todas as cotas; o menor volume foi em ' +
            vale.ano +
            ', com ' +
            Dados.numero(vale.valor) +
            '.'
        );
      }
      var totalFinal = totais[totais.length - 1];
      var maior = null;
      datasets.forEach(function (d) {
        var v = d.data[idx];
        if (v === null || v === undefined) return;
        if (!maior || v > maior.valor) maior = { label: d.label, valor: v };
      });
      if (maior && totalFinal.valor) {
        itens.push(
          'Em ' +
            anoFinal +
            ', o total inscrito foi de ' +
            Dados.numero(totalFinal.valor) +
            ' candidatos e a cota com mais inscritos foi "' +
            maior.label +
            '", com ' +
            Dados.numero(maior.valor) +
            ' (' +
            Dados.numero((maior.valor / totalFinal.valor) * 100, 1) +
            '% do total).'
        );
      }
    }

    var vagas = Dados.series(entradas, 'vagas');
    var disputa = [];
    datasets.forEach(function (d) {
      var alvo = vagas.datasets.filter(function (v) {
        return v.label === d.label;
      })[0];
      if (!alvo) return;
      var c = d.data[idx];
      var vg = alvo.data[idx];
      if (!c || !vg) return;
      disputa.push({ label: d.label, valor: c / vg, vagas: vg });
    });
    if (disputa.length) {
      disputa.sort(function (a, b) {
        return b.valor - a.valor;
      });
      var top = disputa[0];
      itens.push(
        'Maior disputa em ' +
          anoFinal +
          ': "' +
          top.label +
          '", com ' +
          Dados.numero(top.valor, 2) +
          ' candidatos por vaga (' +
          Dados.numero(top.vagas) +
          ' vagas ofertadas).'
      );
      if (disputa.length > 1) {
        var baixo = disputa[disputa.length - 1];
        itens.push(
          'Menor disputa em ' +
            anoFinal +
            ': "' +
            baixo.label +
            '", com ' +
            Dados.numero(baixo.valor, 2) +
            ' candidatos por vaga — a via de entrada menos concorrida do gráfico.'
        );
      }
    }

    var semInscritos = datasets
      .filter(function (d) {
        return d.data[idx] === 0;
      })
      .map(function (d) {
        return d.label;
      });
    if (semInscritos.length) {
      itens.push('Sem inscritos registrados em ' + anoFinal + ': ' + semInscritos.join(', ') + '.');
    }

    return itens;
  }

  function analiseNotas(serie, datasets) {
    var itens = [];
    var labels = serie.labels;
    var idx = ultimoIndiceComDado(datasets, labels);
    if (idx === -1) return itens;
    var anoFinal = labels[idx];

    datasets.forEach(function (d) {
      if (d.label.indexOf('Ampla concorrência') === -1) return;
      var pts = pontosDe(labels, d.data);
      if (pts.length >= 2) itens.push(variacaoFrase(d.label, pts, 'pontos'));
      else if (pts.length === 1) {
        itens.push(
          d.label + ': corte de ' + Dados.numero(pts[0].valor) + ' pontos em ' + pts[0].ano + ', único ano com dado oficial.'
        );
      }
    });

    var todos = [];
    datasets.forEach(function (d) {
      pontosDe(labels, d.data).forEach(function (p) {
        todos.push({ label: d.label, ano: p.ano, valor: p.valor });
      });
    });
    if (todos.length) {
      todos.sort(function (a, b) {
        return b.valor - a.valor;
      });
      var maior = todos[0];
      var menor = todos[todos.length - 1];
      itens.push(
        'Maior corte de toda a série: ' +
          Dados.numero(maior.valor) +
          ' pontos em ' +
          maior.ano +
          ' na cota "' +
          maior.label +
          '" — ' +
          escalaNota() +
          '.'
      );
      if (todos.length > 1) {
        itens.push(
          'Menor corte registrado: ' +
            Dados.numero(menor.valor) +
            ' pontos em ' +
            menor.ano +
            ' na cota "' +
            menor.label +
            '", diferença de ' +
            Dados.numero(maior.valor - menor.valor) +
            ' pontos para o maior valor da série.'
        );
      }
    }

    var noAno = [];
    datasets.forEach(function (d) {
      var v = d.data[idx];
      if (v === null || v === undefined) return;
      noAno.push({ label: d.label, valor: v });
    });
    if (noAno.length > 1) {
      noAno.sort(function (a, b) {
        return b.valor - a.valor;
      });
      itens.push(
        'Em ' +
          anoFinal +
          ', o corte variou de ' +
          Dados.numero(noAno[noAno.length - 1].valor) +
          ' pontos ("' +
          noAno[noAno.length - 1].label +
          '") a ' +
          Dados.numero(noAno[0].valor) +
          ' pontos ("' +
          noAno[0].label +
          '"), uma distância de ' +
          Dados.numero(noAno[0].valor - noAno[noAno.length - 1].valor) +
          ' pontos entre as vias de entrada.'
      );
    }

    var lacunas = [];
    labels.forEach(function (ano, i) {
      var temDado = datasets.some(function (d) {
        return d.data[i] !== null && d.data[i] !== undefined;
      });
      if (!temDado) lacunas.push(ano);
    });
    if (lacunas.length) {
      itens.push('Anos sem nota de corte publicada na base: ' + lacunas.join(', ') + '.');
    }

    return itens;
  }

  function renderAnalise(canvasId, campo, serie, datasets) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    var secao = canvas.closest ? canvas.closest('.grafico-container') : null;
    if (!secao) return;

    var bloco = secao.querySelector('.analise-grafico');
    if (!bloco) {
      bloco = document.createElement('div');
      bloco.className = 'analise-grafico';
      var titulo = document.createElement('h4');
      titulo.textContent = 'Análise do gráfico';
      var lista = document.createElement('ul');
      bloco.appendChild(titulo);
      bloco.appendChild(lista);
      secao.appendChild(bloco);
    }

    var ul = bloco.querySelector('ul');
    ul.innerHTML = '';
    var itens = campo === 'candidatos' ? analiseCandidatos(serie, datasets) : analiseNotas(serie, datasets);
    if (!itens.length) {
      var vazio = document.createElement('li');
      vazio.textContent = 'Sem dados suficientes para analisar os filtros selecionados.';
      ul.appendChild(vazio);
      return;
    }
    itens.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
  }

  function desenhar(canvasId, campo, titulo, eixoY) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;

    var f = filtros();
    var serie = Dados.series(entradas, campo);
    var datasets = serie.datasets.filter(function (d) {
      return f.cota === 'all' || d.label.indexOf(f.cota) !== -1;
    });

    renderAnalise(canvasId, campo, serie, datasets);
    if (typeof Chart === 'undefined') return;

    var anoUnico = serie.labels.length < 2;
    var aviso = anoUnico
      ? 'Único ano com dados oficiais: ' + serie.labels[0] + ' (curso sem histórico anterior).'
      : '';

    if (graficos[canvasId]) graficos[canvasId].destroy();
    graficos[canvasId] = new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels: serie.labels,
        datasets: datasets.map(function (d) {
          return {
            label: d.label,
            data: d.data,
            borderColor: d.cor,
            backgroundColor: d.cor + '22',
            tension: 0.35,
            borderWidth: 3,
            borderDash: d.tracejado ? [7, 5] : [],
            pointStyle: d.tracejado ? 'rect' : 'circle',
            pointRadius: anoUnico ? 9 : 4,
            pointHoverRadius: anoUnico ? 12 : 7,
            spanGaps: true
          };
        })
      },
      options: opcoesGrafico(titulo, eixoY, aviso)
    });
  }

  function renderGraficos() {
    desenhar('graficoCandidatos', 'candidatos', '', 'Candidatos inscritos');
    desenhar('graficoNotas', 'notaMinima', '', 'Nota mínima de corte');
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!entradas.length) {
      texto('cursoTitulo', grupo);
      texto('cursoSubtitulo', 'Curso não encontrado no banco de dados.');
      return;
    }

    preencherSelect('filtroCota', Dados.tiposCota(entradas), 'Todos os tipos');
    preencherSelect('filtroAno', Dados.anos(entradas).slice().reverse(), 'Todos os anos');

    renderCabecalho();
    renderTabela();
    renderSalarios();
    renderGraficos();

    ['filtroCota', 'filtroAno'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', function () {
        renderTabela();
        renderGraficos();
      });
    });

    document.addEventListener('tema:mudou', renderGraficos);
  });
})();
