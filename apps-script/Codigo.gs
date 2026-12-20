/**
 * Congresso para Mulheres: Só Deus basta! — Fraternidade O Caminho
 * Recebe as inscrições do site (GitHub Pages) e grava na planilha.
 */

const ABA = 'Inscrições';
const LIMITE_VAGAS = 300;
const CABECALHO = ['Data/hora', 'Nome completo', 'Data de nascimento', 'Telefone', 'Cidade', 'Pagou?'];

// O site consulta as vagas restantes: GET ...?acao=vagas
function doGet(e) {
  return json_({ ok: true, restantes: vagasRestantes() });
}

// O site envia uma inscrição: POST com os dados em JSON
function doPost(e) {
  try {
    const dados = JSON.parse(e.postData.contents || '{}');
    return json_(salvarInscricao(dados));
  } catch (err) {
    return json_({ ok: false, msg: 'Não foi possível processar a inscrição. Tente novamente.' });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Busca (ou cria) a aba de inscrições
function pegarAba_() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA);
    aba.appendRow(CABECALHO);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, CABECALHO.length)
      .setFontWeight('bold').setBackground('#f6dde2').setFontColor('#6e2440');
    aba.setColumnWidth(2, 260);
  }
  return aba;
}

// Evita que um texto digitado vire fórmula na planilha
function limpar_(valor) {
  const texto = String(valor || '').trim().slice(0, 150);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

function totalInscritas_(aba) {
  return Math.max(0, aba.getLastRow() - 1);
}

function vagasRestantes() {
  return Math.max(0, LIMITE_VAGAS - totalInscritas_(pegarAba_()));
}

function salvarInscricao(dados) {
  // Campo invisível anti-robô: pessoas não preenchem, robôs sim
  if (dados.site) return { ok: true, restantes: vagasRestantes() };

  const trava = LockService.getScriptLock();
  trava.waitLock(20000);
  try {
    const nome = limpar_(dados.nome);
    const nascimento = limpar_(dados.nascimento);
    const telefone = limpar_(dados.telefone);
    const cidade = limpar_(dados.cidade);

    if (!nome || !nascimento || !telefone || !cidade) {
      return { ok: false, msg: 'Preencha todos os campos.' };
    }

    const aba = pegarAba_();
    const total = totalInscritas_(aba);

    // Mesmo telefone já inscrito? Não duplica.
    const digitos = telefone.replace(/\D/g, '');
    if (total > 0) {
      const telefones = aba.getRange(2, 4, total, 1).getValues()
        .map(l => String(l[0]).replace(/\D/g, ''));
      if (telefones.indexOf(digitos) !== -1) {
        return { ok: true, dup: true, restantes: Math.max(0, LIMITE_VAGAS - total) };
      }
    }

    if (total >= LIMITE_VAGAS) {
      return { ok: false, msg: 'Que pena! As 300 vagas já foram preenchidas.' };
    }

    aba.appendRow([new Date(), nome, "'" + nascimento, "'" + telefone, cidade, false]);
    aba.getRange(aba.getLastRow(), 6).insertCheckboxes();

    return { ok: true, restantes: LIMITE_VAGAS - total - 1 };
  } finally {
    trava.releaseLock();
  }
}
