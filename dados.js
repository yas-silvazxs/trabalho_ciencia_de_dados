/* Camada de acesso ao bd.js: transforma db.cursos nas estruturas usadas
   pelas listas, tabelas, metricas e graficos. Nenhum dado fica no HTML. */
(function () {
  var CORES_COTA = {
    'Ampla concorrência': '#22c55e',
    'Escola pública': '#eab308',
    'Escola pública - negros': '#f97316',
    Negros: '#ef4444',
    PcD: '#8b5cf6'
  };
  var PALETA = ['#22c55e', '#eab308', '#ef4444', '#8b5cf6', '#38bdf8', '#f97316', '#ec4899'];

  function cursos(instituicao) {
    var lista = (window.db && window.db.cursos) || [];
    if (!instituicao || instituicao === 'ALL') return lista.slice();
    return lista.filter(function (c) {
      return c.instituicao === instituicao;
    });
  }

  function porGrupo(grupo, instituicao) {
    return cursos(instituicao).filter(function (c) {
      return c.grupo === grupo;
    });
  }

  /* agrupa entradas do mesmo grupo (ex.: Direito matutino + noturno) numa
     unica ficha para as paginas de lista */
  function grupos(instituicao) {
    var vistos = {};
    var saida = [];
    cursos(instituicao).forEach(function (c) {
      var chave = c.instituicao + '|' + c.grupo;
      if (vistos[chave]) {
        vistos[chave].entradas.push(c);
        return;
      }
      var ficha = {
        grupo: c.grupo,
        instituicao: c.instituicao,
        pagina: c.pagina,
        entradas: [c]
      };
      vistos[chave] = ficha;
      saida.push(ficha);
    });
    return saida.map(function (ficha) {
      ficha.resumo = resumo(ficha.entradas);
      ficha.modalidades = ficha.entradas
        .map(function (c) {
          return c.modalidade;
        })
        .join(' / ');
      return ficha;
    });
  }

  function anos(entradas) {
    var set = {};
    entradas.forEach(function (c) {
      (c.cotas || []).forEach(function (a) {
        set[a.ano] = true;
      });
    });
    return Object.keys(set).sort();
  }

  function tiposCota(entradas) {
    var set = {};
    entradas.forEach(function (c) {
      (c.cotas || []).forEach(function (a) {
        (a.tipoCota || []).forEach(function (t) {
          set[t.tipo] = true;
        });
      });
    });
    return Object.keys(set).sort();
  }

  function salarioBase(curso) {
    var lista = curso.salariosAtuais || [];
    return lista.reduce(function (max, s) {
      if (s.salario === null || s.salario === undefined) return max;
      return max === null || s.salario > max ? s.salario : max;
    }, null);
  }

  /* uma linha por ano + tipo de cota */
  function linhas(entradas) {
    var saida = [];
    entradas.forEach(function (curso) {
      var salario = salarioBase(curso);
      (curso.cotas || []).forEach(function (ano) {
        (ano.tipoCota || []).forEach(function (t) {
          saida.push({
            ano: ano.ano,
            curso: curso.nome,
            modalidade: curso.modalidade,
            cota: t.tipo,
            candidatos: t.candidatos,
            vagas: t.vagas,
            candPorVaga: t.candidatos && t.vagas ? t.candidatos / t.vagas : null,
            notaMinima: t.notaMinima,
            salario: salario
          });
        });
      });
    });
    saida.sort(function (a, b) {
      if (a.ano !== b.ano) return b.ano.localeCompare(a.ano);
      if (a.curso !== b.curso) return a.curso.localeCompare(b.curso);
      return a.cota.localeCompare(b.cota);
    });
    return saida;
  }

  function ultimoAno(entradas) {
    var lista = anos(entradas);
    return lista.length ? lista[lista.length - 1] : null;
  }

  /* metricas consolidadas do ano mais recente */
  function resumo(entradas) {
    var ano = ultimoAno(entradas);
    var candidatos = 0;
    var vagas = 0;
    var notaAmpla = null;
    var salario = null;

    entradas.forEach(function (curso) {
      var s = salarioBase(curso);
      if (s !== null && (salario === null || s > salario)) salario = s;
      (curso.cotas || []).forEach(function (a) {
        if (a.ano !== ano) return;
        (a.tipoCota || []).forEach(function (t) {
          candidatos += t.candidatos || 0;
          vagas += t.vagas || 0;
          if (t.tipo === 'Ampla concorrência' && t.notaMinima !== null) {
            if (notaAmpla === null || t.notaMinima > notaAmpla) notaAmpla = t.notaMinima;
          }
        });
      });
    });

    var cpv = vagas ? candidatos / vagas : null;
    return {
      ano: ano,
      candidatos: candidatos,
      vagas: vagas,
      candPorVaga: cpv,
      notaMinima: notaAmpla,
      salario: salario,
      nivel: nivel(cpv)
    };
  }

  function nivel(candPorVaga) {
    if (candPorVaga === null || candPorVaga === undefined) return 'Sem dados';
    if (candPorVaga >= 10) return 'Alta';
    if (candPorVaga >= 5) return 'Média';
    return 'Baixa';
  }

  /* series para o Chart.js: um dataset por tipo de cota (ou por curso+cota
     quando o grupo tem mais de um turno) */
  function series(entradas, campo) {
    var labels = anos(entradas);
    var mapa = {};
    var ordem = [];
    var varios = entradas.length > 1;

    entradas.forEach(function (curso, indice) {
      (curso.cotas || []).forEach(function (ano) {
        (ano.tipoCota || []).forEach(function (t) {
          var nome = varios ? curso.nome + ' - ' + t.tipo : t.tipo;
          if (!mapa[nome]) {
            mapa[nome] = { tipo: t.tipo, indice: indice, valores: {} };
            ordem.push(nome);
          }
          var valor;
          if (campo === 'candPorVaga') {
            valor = t.candidatos && t.vagas ? Number((t.candidatos / t.vagas).toFixed(2)) : null;
          } else {
            valor = t[campo];
            if (valor === undefined) valor = null;
          }
          mapa[nome].valores[ano.ano] = valor;
        });
      });
    });

    return {
      labels: labels,
      datasets: ordem.map(function (nome, i) {
        return {
          label: nome,
          /* entradas diferentes do mesmo curso (turnos) usam linha tracejada */
          tracejado: mapa[nome].indice > 0,
          cor: CORES_COTA[mapa[nome].tipo] || PALETA[i % PALETA.length],
          data: labels.map(function (ano) {
            var v = mapa[nome].valores[ano];
            return v === undefined ? null : v;
          })
        };
      })
    };
  }

  /* variacao da ampla concorrencia entre o primeiro e o ultimo ano da serie
     usada nos graficos de linha (mesmo campo plotado na pagina do curso) */
  function variacaoAmpla(ficha, campo) {
    var s = series(ficha.entradas, campo);
    var ampla = s.datasets.filter(function (d) {
      return d.label.indexOf('Ampla concorrência') !== -1;
    })[0];
    if (!ampla) return null;
    var pontos = [];
    ampla.data.forEach(function (v, i) {
      if (v !== null && v !== undefined) pontos.push({ ano: s.labels[i], valor: v });
    });
    if (pontos.length < 2) return null;
    var inicio = pontos[0];
    var fim = pontos[pontos.length - 1];
    return {
      ficha: ficha,
      inicio: inicio,
      fim: fim,
      variacao: fim.valor - inicio.valor
    };
  }

  function extremos(lista) {
    if (!lista.length) return { maior: null, menor: null };
    return { maior: lista[0], menor: lista[lista.length - 1] };
  }

  /* cards de destaque da pagina inicial: mesmas metricas dos graficos de
     linha das paginas de curso (candidatos inscritos e nota minima de corte) */
  function destaques() {
    var fichas = grupos('ALL');
    if (!fichas.length) return null;

    var porCandidatos = fichas
      .filter(function (f) {
        return f.resumo.candidatos > 0;
      })
      .sort(function (a, b) {
        return b.resumo.candidatos - a.resumo.candidatos;
      });

    var porNota = fichas
      .filter(function (f) {
        return f.resumo.notaMinima !== null;
      })
      .sort(function (a, b) {
        return b.resumo.notaMinima - a.resumo.notaMinima;
      });

    var variacoesCandidatos = fichas
      .map(function (f) {
        return variacaoAmpla(f, 'candidatos');
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return b.variacao - a.variacao;
      });

    var variacoesNota = fichas
      .map(function (f) {
        return variacaoAmpla(f, 'notaMinima');
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return b.variacao - a.variacao;
      });

    var candidatos = extremos(porCandidatos);
    var notas = extremos(porNota);
    var varCand = extremos(variacoesCandidatos);
    var varNota = extremos(variacoesNota);

    return {
      total: fichas.length,
      maisCandidatos: candidatos.maior,
      menosCandidatos: candidatos.menor,
      maiorNota: notas.maior,
      menorNota: notas.menor,
      maiorAltaCandidatos: varCand.maior,
      maiorQuedaCandidatos: varCand.menor,
      maiorAltaNota: varNota.maior,
      maiorQuedaNota: varNota.menor
    };
  }

  function numero(v, casas) {
    if (v === null || v === undefined) return '—';
    return Number(v).toLocaleString('pt-BR', {
      minimumFractionDigits: casas || 0,
      maximumFractionDigits: casas || 0
    });
  }

  function moeda(v) {
    if (v === null || v === undefined) return '—';
    return Number(v).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    });
  }

  window.Dados = {
    cursos: cursos,
    porGrupo: porGrupo,
    grupos: grupos,
    anos: anos,
    tiposCota: tiposCota,
    linhas: linhas,
    resumo: resumo,
    nivel: nivel,
    series: series,
    destaques: destaques,
    numero: numero,
    moeda: moeda
  };
})();
