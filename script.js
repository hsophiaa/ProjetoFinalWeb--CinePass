
// CONFIGURAÇÕES E DADOS INICIAIS DO CINEPASS

const LIMITE_MAXIMO = 6;
const PRECO_INTEIRA = 32;
const PRECO_MEIA = 16;

// Assentos inicialmente ocupados por sessão
const ocupadosPorSessao = {
    "14h": [
        "A2", "A3", "B4", "B5", "B6",
        "C2", "C7", "D4", "D5", "D8",
        "E1", "E9", "F3", "F7", "G10"
    ],

    "17h": [
        "A4", "A5", "B1", "B8", "C3",
        "C4", "C9", "D2", "D7", "E5",
        "E6", "F1", "F10", "G4", "G8"
    ],

    "20h": [
        "A1", "A7", "B2", "B9", "C5",
        "C6", "D1", "D9", "E3", "E4",
        "F2", "F5", "G3", "G6", "G7"
    ]
};

// Nomes dos filmes por horário
const nomesFilmes = {
  "14h": "Ainda Estou Aqui",
  "17h": "Oppenheimer",
  "20h": "Que Horas Ela Volta?"
};

// Variáveis de controle
let sessaoAtual = "14h";
let assentosSelecionados = [];


// ELEMENTOS DO HTML

const mapaAssentos = document.getElementById("mapa-assentos");
const todosOsBotoes = document.querySelectorAll(".assento");
const textoFeedback = document.getElementById("feedback-reserva");

const listaResumo = document.getElementById("lista-assentos-selecionados");
const mensagemVazia = document.getElementById("mensagem-vazia");
const qtdAssentosTexto = document.getElementById("quantidade-assentos");
const precoTotalTexto = document.getElementById("preco-total");

const btnConfirmar = document.getElementById("btn-confirmar-reserva");
const btnLimpar = document.getElementById("btn-limpar-selecao");
const secaoComprovante = document.getElementById("secao-comprovante");
const detalhesComprovante = document.getElementById("detalhes-comprovante");
const btnNovaReserva = document.getElementById("btn-nova-reserva");


// ATUALIZAÇÃO DO MAPA DE ASSENTOS

function atualizarMapa() {
  const listaOcupados = ocupadosPorSessao[sessaoAtual];

  for (let i = 0; i < todosOsBotoes.length; i++) {
    const botao = todosOsBotoes[i];
    const codigoAssento = botao.getAttribute("data-assento");

    botao.classList.remove("disponivel", "selecionado", "ocupado");
    botao.disabled = false;

    if (listaOcupados.includes(codigoAssento)) {
      botao.classList.add("ocupado");
      botao.disabled = true;
    } else {
      let estaSelecionado = false;
      for (let j = 0; j < assentosSelecionados.length; j++) {
        if (assentosSelecionados[j].assento === codigoAssento) {
          estaSelecionado = true;
          break;
        }
      }

      if (estaSelecionado) {
        botao.classList.add("selecionado");
      } else {
        botao.classList.add("disponivel");
      }
    }
  }
}


// CLIQUE NOS ASSENTOS (SELECIONAR / DESMARCAR / LIMITE DE 6)

function clicarNoAssento(evento) {
  const elementoClicado = evento.target;

  if (!elementoClicado.classList.contains("assento")) {
    return;
  }

  const codigoAssento = elementoClicado.getAttribute("data-assento");
  const listaOcupados = ocupadosPorSessao[sessaoAtual];

  if (listaOcupados.includes(codigoAssento)) {
    return;
  }

  let posicaoNaLista = -1;
  for (let i = 0; i < assentosSelecionados.length; i++) {
    if (assentosSelecionados[i].assento === codigoAssento) {
      posicaoNaLista = i;
      break;
    }
  }

  if (posicaoNaLista !== -1) {
    assentosSelecionados.splice(posicaoNaLista, 1);
    textoFeedback.textContent = "";
  } else {
    if (assentosSelecionados.length >= LIMITE_MAXIMO) {
      textoFeedback.textContent = "Você só pode selecionar no máximo 6 assentos por reserva.";
      textoFeedback.style.color = "#ff9999";
      return;
    }

    assentosSelecionados.push({
      assento: codigoAssento,
      tipo: ""
    });
    textoFeedback.textContent = "";
  }

  atualizarMapa();
  atualizarResumo();
}


// PAINEL DE RESUMO: ESCOLHA DE INTEIRA/MEIA E CÁLCULO DO TOTAL

function atualizarResumo() {
  listaResumo.innerHTML = "";
  let total = 0;

  if (assentosSelecionados.length === 0) {
    mensagemVazia.style.display = "block";
    btnConfirmar.disabled = true;
    btnLimpar.disabled = true;
  } else {
    mensagemVazia.style.display = "none";
    btnConfirmar.disabled = false;
    btnLimpar.disabled = false;
  }

  for (let i = 0; i < assentosSelecionados.length; i++) {
    const item = assentosSelecionados[i];

    if (item.tipo === "inteira") {
      total += PRECO_INTEIRA;
    } else if (item.tipo === "meia") {
      total += PRECO_MEIA;
    }

    const li = document.createElement("li");
    li.innerHTML =
      "<strong>Assento " + item.assento + ":</strong> " +
      "<select id=\"ingresso-" + item.assento + "\" name=\"ingresso-" + item.assento + "\" aria-label=\"Tipo de ingresso do assento " + item.assento + "\" onchange=\"mudarTipoIngresso('" + item.assento + "', this.value)\">" +
      "<option value=\"\" " + (item.tipo === "" ? "selected" : "") + ">Selecione...</option>" +
      "<option value=\"inteira\" " + (item.tipo === "inteira" ? "selected" : "") + ">Inteira (R$ 32,00)</option>" +
      "<option value=\"meia\" " + (item.tipo === "meia" ? "selected" : "") + ">Meia (R$ 16,00)</option>" +
      "</select>";

    listaResumo.appendChild(li);
  }

  qtdAssentosTexto.textContent = assentosSelecionados.length;
  precoTotalTexto.textContent = "R$ " + total.toFixed(2).replace(".", ",");
}

function mudarTipoIngresso(codigoAssento, novoTipo) {
  for (let i = 0; i < assentosSelecionados.length; i++) {
    if (assentosSelecionados[i].assento === codigoAssento) {
      assentosSelecionados[i].tipo = novoTipo;
      break;
    }
  }
  textoFeedback.textContent = "";
  atualizarResumo();
}


// CONFIRMAÇÃO DA RESERVA E COMPROVANTE

function confirmarReserva() {
  if (assentosSelecionados.length === 0) {
    textoFeedback.textContent = "Selecione pelo menos um assento antes de confirmar.";
    textoFeedback.style.color = "#ff9999";
  
    return;
  }

  for (let i = 0; i < assentosSelecionados.length; i++) {
    if (assentosSelecionados[i].tipo === "") {
      textoFeedback.textContent = "Escolha o tipo de ingresso (Inteira ou Meia) para todos os assentos.";
      textoFeedback.style.color = "#ff9999";
      return;
    }
  }

  let valorTotal = 0;
  let textoIngressos = "";

  for (let i = 0; i < assentosSelecionados.length; i++) {
    const item = assentosSelecionados[i];
    let nomeTipo = "";

    if (item.tipo === "inteira") {
      valorTotal += PRECO_INTEIRA;
      nomeTipo = "Inteira (R$ 32,00)";
    } else if (item.tipo === "meia") {
      valorTotal += PRECO_MEIA;
      nomeTipo = "Meia-entrada (R$ 16,00)";
    }

    textoIngressos += "<li>Assento <strong>" + item.assento + "</strong> — " + nomeTipo + "</li>";
    ocupadosPorSessao[sessaoAtual].push(item.assento);
  }

  if (detalhesComprovante && secaoComprovante) {
    detalhesComprovante.innerHTML =
      "<p><strong>Filme:</strong> " + nomesFilmes[sessaoAtual] + "</p>" +
      "<p><strong>Horário:</strong> " + sessaoAtual + " — Sala 01</p>" +
      "<p><strong>Assentos reservados:</strong></p>" +
      "<ul>" + textoIngressos + "</ul>" +
      "<p><strong>Valor Total:</strong> R$ " + valorTotal.toFixed(2).replace(".", ",") + "</p>";

    secaoComprovante.hidden = false;
  }

  assentosSelecionados = [];
  atualizarMapa();
  atualizarResumo();

  textoFeedback.textContent = "Reserva confirmada com sucesso!";
  textoFeedback.style.color = "#86efac";
}


// INICIALIZAÇÃO E EVENTOS

atualizarMapa();
atualizarResumo();

if (mapaAssentos) {
  mapaAssentos.addEventListener("click", clicarNoAssento);
}

if (btnConfirmar) {
  btnConfirmar.addEventListener("click", confirmarReserva);
}

if (btnNovaReserva) {
  btnNovaReserva.addEventListener("click", function () {
    secaoComprovante.hidden = true;
    textoFeedback.textContent = "";
  });
 }
// RF06 - Limpar seleção de assentos

function limparSelecao() {
    assentosSelecionados = [];

    atualizarMapa();
    atualizarResumo();

    textoFeedback.textContent = "";
}

btnLimpar.addEventListener("click", limparSelecao);

// RF09 - Escolha de filmes e troca de sessões

const seletorSessao = document.getElementById("select-sessao");

function mudarSessao() {
    sessaoAtual = seletorSessao.value;

    limparSelecao();

    secaoComprovante.hidden = true;
    detalhesComprovante.innerHTML = "";
}

seletorSessao.addEventListener("change", mudarSessao);
