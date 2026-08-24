/* Cards de destaque da pagina inicial, calculados a partir do bd.js.
   As perguntas usam as mesmas metricas dos graficos de linha das paginas
   de curso: candidatos inscritos e nota minima de corte. */
(function () {
  function card(icone, titulo, texto) {
    var div = document.createElement('div');
    div.className = 'card-pergunta';
    var i = document.createElement('div');
    i.className = 'icone';
    i.textContent = icone;
    var h = document.createElement('h3');
    h.textContent = titulo;
    var p = document.createElement('p');
    p.textContent = texto;
    div.appendChild(i);
    div.appendChild(h);
    div.appendChild(p);
    return div;
  }

  function nome(ficha) {
    return ficha.grupo + ' (' + ficha.instituicao + ')';
  }

  /* as duas instituicoes usam escalas de nota diferentes */
  function escala(ficha) {
    return ficha.instituicao === 'UTFPR' ? ' (escala UTFPR, 0 a 1.000)' : ' (escala UEPG)';
  }

  function variacao(v, campo) {
    var sinal = v.variacao >= 0 ? '+' : '−';
    return (
      nome(v.ficha) +
      ': de ' +
      Dados.numero(v.inicio.valor) +
      ' em ' +
      v.inicio.ano +
      ' para ' +
      Dados.numero(v.fim.valor) +
      ' em ' +
      v.fim.ano +
      ' (' +
      sinal +
      Dados.numero(Math.abs(v.variacao)) +
      ' ' +
      campo +
      ' na ampla concorrência).'
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var container = document.getElementById('cardsDestaque');
    if (!container) return;

    var uepg = Dados.grupos('UEPG').length;
    var utfpr = Dados.grupos('UTFPR').length;
    var elUepg = document.getElementById('uepgCount');
    var elUtfpr = document.getElementById('utfprCount');
    if (elUepg) elUepg.textContent = uepg;
    if (elUtfpr) elUtfpr.textContent = utfpr;

    var d = Dados.destaques();
    container.innerHTML = '';
    if (!d) {
      container.appendChild(card('⚠️', 'Sem dados', 'O banco de dados não retornou cursos.'));
      return;
    }

    container.appendChild(
      card('📚', 'Quantos cursos estão na base?', uepg + ' cursos da UEPG e ' + utfpr + ' da UTFPR-PG.')
    );

    if (d.maisCandidatos) {
      container.appendChild(
        card(
          '🏆',
          'Qual curso teve mais candidatos inscritos?',
          nome(d.maisCandidatos) +
            ': ' +
            Dados.numero(d.maisCandidatos.resumo.candidatos) +
            ' inscritos em ' +
            d.maisCandidatos.resumo.ano +
            '.'
        )
      );
    }

    if (d.menosCandidatos) {
      container.appendChild(
        card(
          '📉',
          'E qual teve menos candidatos inscritos?',
          nome(d.menosCandidatos) +
            ': ' +
            Dados.numero(d.menosCandidatos.resumo.candidatos) +
            ' inscritos em ' +
            d.menosCandidatos.resumo.ano +
            '.'
        )
      );
    }

    if (d.maiorNota) {
      container.appendChild(
        card(
          '🎯',
          'Qual curso tem a maior nota de corte?',
          nome(d.maiorNota) +
            ': ' +
            Dados.numero(d.maiorNota.resumo.notaMinima) +
            ' pontos na ampla concorrência em ' +
            d.maiorNota.resumo.ano +
            escala(d.maiorNota) +
            '.'
        )
      );
    }

    if (d.menorNota) {
      container.appendChild(
        card(
          '🎓',
          'E a menor nota de corte?',
          nome(d.menorNota) +
            ': ' +
            Dados.numero(d.menorNota.resumo.notaMinima) +
            ' pontos na ampla concorrência em ' +
            d.menorNota.resumo.ano +
            escala(d.menorNota) +
            '.'
        )
      );
    }

    if (d.maiorAltaCandidatos) {
      container.appendChild(
        card('📈', 'Onde os inscritos mais cresceram?', variacao(d.maiorAltaCandidatos, 'candidatos'))
      );
    }

    if (d.maiorQuedaCandidatos && d.maiorQuedaCandidatos.variacao < 0) {
      container.appendChild(
        card('🔍', 'Algum curso perdeu candidatos?', variacao(d.maiorQuedaCandidatos, 'candidatos'))
      );
    } else {
      container.appendChild(
        card('🔍', 'Algum curso perdeu candidatos?', 'Nenhum curso da base perdeu inscritos na ampla concorrência.')
      );
    }

    if (d.maiorAltaNota) {
      container.appendChild(card('📊', 'Onde a nota de corte mais subiu?', variacao(d.maiorAltaNota, 'pontos')));
    }

    if (d.maiorQuedaNota && d.maiorQuedaNota.variacao < 0) {
      container.appendChild(card('💡', 'Onde a nota de corte mais caiu?', variacao(d.maiorQuedaNota, 'pontos')));
    }
  });
})();
