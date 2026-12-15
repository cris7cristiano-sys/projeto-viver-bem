// ==========================================
// PROJETO VIVER BEM
// JAVASCRIPT PRINCIPAL
// ==========================================


// ==========================================
// USUÁRIO
// ==========================================

let usuarioNome =
  localStorage.getItem("usuarioNome") || "";


// ==========================================
// ATUALIZAR SAUDAÇÃO
// ==========================================

function atualizarSaudacaoUsuario() {

  let saudacao =
    document.getElementById(
      "saudacaoUsuario"
    );


  if (!saudacao) return;


  if (usuarioNome.trim() === "") {

    saudacao.innerText =
      "Olá! 👋";

    return;

  }


  saudacao.innerText =
    "Olá, " +
    usuarioNome +
    "! 👋";

}


// ==========================================
// CONTINUAR PRIMEIRO ACESSO
// ==========================================

function continuarPrimeiroAcesso() {

  let campoNome =
    document.getElementById(
      "nomeUsuario"
    );


  if (!campoNome) return;


  let nome =
    campoNome.value.trim();


  if (nome === "") {

    alert(
      "Digite seu nome para continuar!"
    );

    return;

  }


  usuarioNome = nome;


  localStorage.setItem(
    "usuarioNome",
    usuarioNome
  );


  atualizarSaudacaoUsuario();

  mostrarTela("inicio");

}


// ==========================================
// HISTÓRICO DE PESO
// ==========================================

let historicoPeso =
  JSON.parse(localStorage.getItem("historicoPeso")) || [];


// ==========================================
// REGISTRAR PESO
// ==========================================

function registrarPeso() {

  let campoPeso =
    document.getElementById("peso");

  let peso =
    campoPeso.value.trim();


  if (peso === "") {

    alert("Digite seu peso primeiro!");

    return;
  }


  let data =
    new Date().toLocaleDateString("pt-BR");


  historicoPeso.push({

    data: data,

    peso: Number(peso)

  });


  localStorage.setItem(
    "historicoPeso",
    JSON.stringify(historicoPeso)
  );


  document.getElementById("pesoAtual").innerText =
    Number(peso).toFixed(1) + " kg";


  mostrarHistorico();

  atualizarEvolucao();


  campoPeso.value = "";


  alert(
    "Peso salvo: " +
    Number(peso).toFixed(1) +
    " kg"
  );

}


// ==========================================
// MOSTRAR HISTÓRICO DE PESO
// ==========================================

function mostrarHistorico() {

  let tabela =
    document.getElementById("historico");


  if (!tabela) return;


  tabela.innerHTML = `

    <tr>

      <th>Data</th>

      <th>Peso</th>

    </tr>

  `;


  historicoPeso.forEach(function(registro) {

    let novaLinha =
      tabela.insertRow(-1);


    novaLinha.insertCell(0).innerText =
      registro.data;


    novaLinha.insertCell(1).innerText =
      Number(registro.peso).toFixed(1) +
      " kg";

  });

}


// ==========================================
// ATUALIZAR PESO ATUAL
// ==========================================

function atualizarPesoAtual() {

  let elemento =
    document.getElementById("pesoAtual");


  if (!elemento) return;


  if (historicoPeso.length === 0) {

    elemento.innerText =
      "—";

    return;
  }


  let ultimo =
    historicoPeso[
      historicoPeso.length - 1
    ];


  elemento.innerText =
    Number(ultimo.peso).toFixed(1) +
    " kg";

}


// ==========================================
// HISTÓRICO DE TREINO
// ==========================================

let historicoTreino =
  JSON.parse(localStorage.getItem("historicoTreino")) || [];


// ==========================================
// REGISTRAR TREINO
// ==========================================

function registrarTreino() {

  if (!treinoEstaDisponivel()) return;

  let exercicio =
    document.getElementById("exercicio").value;

  let exercicioBiblioteca = buscarExercicioBiblioteca(exercicio);

  if (!exercicio) {
    alert("Selecione um exercício para registrar o treino.");
    return;
  }

  if (!exercicioPertenceAoGrupoSelecionado(exercicio)) {
    alert("O exercício selecionado não pertence ao grupo muscular atual.");
    return;
  }


  let carga =
    document.getElementById("cargaTreino").value;


  let serie1 =
    document.getElementById("serie1").value;


  let serie2 =
    document.getElementById("serie2").value;


  let serie3 =
    document.getElementById("serie3").value;


  if (
    serie1 === "" ||
    serie2 === "" ||
    serie3 === ""
  ) {

    alert(
      "Preencha todas as séries!"
    );

    return;
  }


  if (carga === "") {

    carga = 0;

  }


  let data =
    new Date().toLocaleDateString("pt-BR");


  historicoTreino.push({

    data: data,

    exercicio: exercicio,

    exercicioId: exercicioBiblioteca ? exercicioBiblioteca.id : null,

    grupoMuscularId: exercicioBiblioteca ? exercicioBiblioteca.grupoMuscularId : null,

    carga: Number(carga),

    serie1: Number(serie1),

    serie2: Number(serie2),

    serie3: Number(serie3)

  });


  localStorage.setItem(
    "historicoTreino",
    JSON.stringify(historicoTreino)
  );


  mostrarHistoricoTreino();

  atualizarEvolucao();


  document.getElementById(
    "cargaTreino"
  ).value = "";

  document.getElementById("exercicio").value = "";


  document.getElementById(
    "serie1"
  ).value = "";


  document.getElementById(
    "serie2"
  ).value = "";


  document.getElementById(
    "serie3"
  ).value = "";


  alert("Treino salvo!");

}


// ==========================================
// MOSTRAR HISTÓRICO DE TREINO
// ==========================================

function mostrarHistoricoTreino() {

  if (!treinoEstaDisponivel()) return;

  let tabela =
    document.getElementById(
      "historicoTreino"
    );


  if (!tabela) return;


  let registros = historicoTreino.filter(registro => exercicioPertenceAoGrupoSelecionado(registro.exercicio, registro.grupoMuscularId));
  let quantidadeSeries = Math.max(3, ...registros.map(registro => obterSeriesExecutadas(registro).length));
  tabela.replaceChildren();
  let cabecalho = tabela.insertRow(-1);
  ["Data", "Exercício", "Carga", ...Array.from({ length: quantidadeSeries }, (_, indice) => `S${indice + 1}`)].forEach(titulo => {
    let celula = document.createElement("th");
    celula.textContent = titulo;
    cabecalho.appendChild(celula);
  });
  registros.forEach(registro => {
    let linha = tabela.insertRow(-1);
    linha.insertCell(-1).textContent = registro.data || "—";
    linha.insertCell(-1).textContent = registro.exercicio || "—";
    let series = obterSeriesExecutadas(registro);
    let carga = registro.carga !== undefined && registro.carga !== null && Number.isFinite(Number(registro.carga))
      ? `${registro.carga} kg`
      : "—";
    if (Array.isArray(registro.series)) {
      let cargas = [...new Set(series.map(serie => serie.carga).filter(valor => valor !== null))];
      carga = cargas.length > 1 ? "Variável" : (cargas.length ? `${cargas[0]} kg` : "—");
    }
    linha.insertCell(-1).textContent = carga;
    for (let indice = 0; indice < quantidadeSeries; indice++) {
      let celula = linha.insertCell(-1);
      let serie = series[indice];
      if (!serie) { celula.textContent = "—"; continue; }
      celula.textContent = Array.isArray(registro.series)
        ? `${serie.carga === null ? "" : `${serie.carga} kg · `}${serie.repeticoes}`
        : String(serie.repeticoes);
    }
  });

}


// ==========================================
// HISTÓRICO DE SONO
// ==========================================

let historicoSono =
  JSON.parse(localStorage.getItem("historicoSono")) || [];


// ==========================================
// REGISTRAR SONO
// ==========================================

function registrarSono() {

  let horaDormiu =
    document.getElementById(
      "horaDormiu"
    ).value;


  let horaAcordou =
    document.getElementById(
      "horaAcordou"
    ).value;


  if (
    horaDormiu === "" ||
    horaAcordou === ""
  ) {

    alert(
      "Informe a hora que dormiu e acordou!"
    );

    return;
  }


  let partesDormiu =
    horaDormiu.split(":");


  let partesAcordou =
    horaAcordou.split(":");


  let inicio =
    Number(partesDormiu[0]) * 60 +
    Number(partesDormiu[1]);


  let fim =
    Number(partesAcordou[0]) * 60 +
    Number(partesAcordou[1]);


  if (fim <= inicio) {

    fim += 24 * 60;

  }


  let diferenca =
    fim - inicio;


  let horas =
    Math.floor(diferenca / 60);


  let minutos =
    diferenca % 60;


  let tempoSono =
    horas +
    "h " +
    minutos +
    "min";


  let data =
    new Date().toLocaleDateString(
      "pt-BR"
    );


  // Se estiver editando, manter a data original
  if (
    window.sonoEmEdicao !== undefined &&
    window.sonoEmEdicao !== null &&
    historicoSono[window.sonoEmEdicao]
  ) {

    data =
      historicoSono[
        window.sonoEmEdicao
      ].data;

  }


// ========================================
// SALVAR OU EDITAR SONO
// ========================================

let registroSono = {

  data: data,

  horaDormiu: horaDormiu,

  horaAcordou: horaAcordou,

  tempo: tempoSono,

  minutos: diferenca

};


if (
  window.sonoEmEdicao !== undefined &&
  window.sonoEmEdicao !== null
) {

  // Atualizar registro existente

  historicoSono[
    window.sonoEmEdicao
  ] = registroSono;


  // Limpar modo de edição

  window.sonoEmEdicao = null;

}

else {

  // Novo registro

  historicoSono.push(
    registroSono
  );

}


  localStorage.setItem(
    "historicoSono",
    JSON.stringify(historicoSono)
  );


  mostrarHistoricoSono();

window.sonoEmEdicao = null;
  atualizarEvolucao();


  document.getElementById(
    "horaDormiu"
  ).value = "";


  document.getElementById(
    "horaAcordou"
  ).value = "";


  alert(
    "Sono registrado: " +
    tempoSono
  );

}
// ==========================================
// EDITAR REGISTRO DE SONO
// ==========================================

function editarSono(indice) {

  let registro =
    historicoSono[indice];


  if (!registro) return;


  document.getElementById(
    "horaDormiu"
  ).value =
    registro.horaDormiu;


  document.getElementById(
    "horaAcordou"
  ).value =
    registro.horaAcordou;


  window.sonoEmEdicao =
    indice;


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}
// ==========================================
// MOSTRAR HISTÓRICO DE SONO
// ==========================================

function mostrarHistoricoSono() {

  let tabela =
    document.getElementById(
      "historicoSono"
    );


  if (!tabela) return;


  tabela.innerHTML = `

    <tr>

      <th>Data</th>

      <th>Tempo de sono</th>

      <th>Ações</th>

    </tr>

  `;


  historicoSono.forEach(
    function(registro, indice) {

      let novaLinha =
        tabela.insertRow(-1);


      novaLinha.insertCell(0).innerText =
        registro.data;


      novaLinha.insertCell(1).innerText =
        registro.tempo;


      novaLinha.insertCell(2).innerHTML = `

        <button
          class="btn-editar-sono"
          onclick="editarSono(${indice})">

          ✏️ Editar

        </button>

      `;

    }
  );

}


// ==========================================
// METAS DE TREINO
// ==========================================

let metasTreino =
  JSON.parse(
    localStorage.getItem("metasTreino")
  ) || [];

const gruposMuscularesPadrao = [
  { id: "peito", nome: "Peito", ativo: true, ordem: 1 },
  { id: "costas", nome: "Costas", ativo: true, ordem: 2 },
  { id: "ombros", nome: "Ombros", ativo: true, ordem: 3 },
  { id: "biceps", nome: "Bíceps", ativo: true, ordem: 4 },
  { id: "triceps", nome: "Tríceps", ativo: true, ordem: 5 },
  { id: "antebraco", nome: "Antebraço", ativo: true, ordem: 6 },
  { id: "quadriceps", nome: "Quadríceps", ativo: true, ordem: 7 },
  { id: "posterior-gluteos", nome: "Posterior e Glúteos", ativo: true, ordem: 8 },
  { id: "panturrilhas", nome: "Panturrilhas", ativo: true, ordem: 9 },
  { id: "abdomen", nome: "Abdômen", ativo: true, ordem: 10 }
];
const grupoSemClassificacao = "Sem grupo";
const grupoSemClassificacaoId = "__sem_grupo__";
const versaoEsquemaTreinoAtual = 1;
const chaveBackupTreino = "backupTreinoAntesMigracao_v1";
let gruposMusculares = gruposMuscularesPadrao.map(grupo => grupo.nome);
let gruposTreinoCatalogo = JSON.parse(localStorage.getItem("gruposMuscularesTreino")) || [];
let bibliotecaExercicios = JSON.parse(localStorage.getItem("bibliotecaExercicios")) || [];
let versaoEsquemaTreino = Number(localStorage.getItem("treinoSchemaVersion")) || 0;
let treinoDisponivel = true;
let mensagemBloqueioTreino = "";
const iconesGruposMusculares = {
  "Peito": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 10 10 17l3 17 8 6 4-8 7-2 7 2 4 8 8-6 3-17-10-7-12 5-12-5Z"/><path d="M17 20c4-4 9-4 14 0l1 10-8 5-9-6 2-9ZM47 20c-4-4-9-4-14 0l-1 10 8 5 9-6-2-9Z" class="alvo"/><path d="M32 15v24M15 38l-2 13M49 38l2 13"/></svg>`,
  "Tríceps": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M25 8c4 2 6 6 6 11l-2 8 7 7-4 8-10-8-5-11 2-10c1-3 3-5 6-5Z"/><path d="m29 26 8-3 6 4 1 8-6 8-8-4 4-8-5-5Z" class="alvo"/><path d="m43 27 5-5 5 2-2 7-6 3M24 13l-3-5"/></svg>`,
  "Bíceps": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 12c4 0 7 3 8 7l1 8 7 4 5 8-5 7-12-2-7-8 2-9-3-9c0-3 1-5 4-6Z"/><path d="m29 25 7-4 7 3 3 8-5 8-8 1-6-6 2-6-4-4Z" class="alvo"/><path d="m43 24 4-5 6 1 1 6-6 5M20 12l-4-5"/></svg>`,
  "Perna": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m21 8 20 1 1 11-4 8-2 12 3 14-8 2-5-14-3-11-5-9 3-8Z"/><path d="m22 14 14 1-2 9-7 4-6-5 1-9ZM28 31l9-2-1 11-5 6-4-8Z" class="alvo"/><path d="m38 40 5 14M19 56l12-1M24 12l-3 8"/></svg>`,
  "Abdômen": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m22 8-8 5 3 15 5 8-2 17 10 4 10-4-2-17 5-8 3-15-8-5-8 4-8-4Z"/><path d="m23 20 8-3 8 3-1 7-7 2-7-2-1-7ZM24 31l7-2 7 2-1 7-6 2-6-2-1-7ZM25 41l6-2 6 2v7l-6 3-6-3v-7Z" class="alvo"/><path d="M31 19v30M18 28l5 3M44 28l-5 3"/></svg>`,
  "Ombros": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M23 12c2-4 5-6 9-6s7 2 9 6l6 3 7 10-5 9-7-4-2 10-8 6-8-6-2-10-7 4-5-9 7-10 6-3Z"/><path d="M19 18c3-4 7-5 11-2l2 8-5 7-9-3-3-5 4-5ZM45 18c-3-4-7-5-11-2l-2 8 5 7 9-3 3-5-4-5Z" class="alvo"/><path d="m18 37-2 16M46 37l2 16M32 17v29"/></svg>`,
  "Costas": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m23 9-8 5-5 12 7 8 5-4 2 10-4 11 12 5 12-5-4-11 2-10 5 4 7-8-5-12-8-5-9 5-9-5Z"/><path d="m18 18 8-4 6 4 6-4 8 4 3 8-7 8-6-3-4 5-4-5-6 3-7-8 3-8Z" class="alvo"/><path d="M32 18v31M25 23l7 5 7-5M24 39l8 4 8-4"/></svg>`,
  "Antebraço": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m17 11 8-2 5 9-2 9 9 4 7 12-4 8-11-2-8-9-6-15 2-14Z"/><path d="m26 27 8 2 6 10-4 8-8-2-5-8 3-10Z" class="alvo"/><path d="m18 12-4-4M40 47l-2 8M32 31l-1 14"/></svg>`,
  "Quadríceps": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m20 8 22 1 1 12-5 8-1 13 4 12-9 2-6-13-5-13-5-9 4-13Z"/><path d="m22 14 15 1-2 10-8 6-7-6 2-11ZM28 32l10-3-1 11-6 6-5-7 2-7Z" class="alvo"/><path d="m39 42 4 12M19 55l13-1"/></svg>`,
  "Posterior e Glúteos": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m19 8 26 1-2 12-5 7 1 13 5 12-9 2-7-14-3-10-3 10-7 14-9-2 5-12 1-13-5-7-2-13Z"/><path d="M22 16c4-4 7-4 10 0l-1 9-7 4-5-6 3-7ZM42 16c-4-4-7-4-10 0l1 9 7 4 5-6-3-7ZM27 32l5-3 5 3-1 9-4 7-4-7-1-9Z" class="alvo"/><path d="M32 12v27M23 43l-4 10M41 43l4 10"/></svg>`,
  "Panturrilhas": `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m17 8 13 1-1 17-4 8 2 17-9 3-4-16 2-13-2-17ZM36 8l12 1-1 17-4 8 2 17-9 3-4-16 2-13-2-17Z"/><path d="m18 29 9-2 2 10-3 8-7-2-3-8 2-6ZM37 29l9-2 2 10-3 8-7-2-3-8 2-6Z" class="alvo"/><path d="m17 55 10-2M36 55l10-2"/></svg>`
};
let gruposExerciciosHistoricos = JSON.parse(localStorage.getItem("gruposExerciciosHistoricos")) || {};
let grupoTreinoSelecionado = "";

// A programação semanal tem armazenamento, backup e recuperação próprios.
const chaveProgramacaoSemanalTreino = "programacaoSemanalTreino";
const prefixoBackupProgramacaoSemanalTreino = "backupProgramacaoSemanalTreino_v1_";
const versaoProgramacaoSemanalTreino = 1;
const chaveRascunhoExecucaoTreino = "execucaoTreinoRascunho_v1";
const chaveCheckpointHistoricoExecucao = "checkpointHistoricoExecucaoTreino_v1";
const versaoExecucaoTreino = 1;
const diasSemanaProgramacao = [
  { id: "segunda", nome: "Segunda-feira", curto: "Seg" },
  { id: "terca", nome: "Terça-feira", curto: "Ter" },
  { id: "quarta", nome: "Quarta-feira", curto: "Qua" },
  { id: "quinta", nome: "Quinta-feira", curto: "Qui" },
  { id: "sexta", nome: "Sexta-feira", curto: "Sex" },
  { id: "sabado", nome: "Sábado", curto: "Sáb" },
  { id: "domingo", nome: "Domingo", curto: "Dom" }
];
let programacaoSemanalTreino = null;
let programacaoSemanalDisponivel = true;
let mensagemErroProgramacaoSemanal = "";
let editorProgramacaoSemanalAtivo = false;
let editorProgramacaoSemanalSujo = false;
let idRascunhoProgramacaoSemanal = "";
let execucaoTreinoAtual = null;
let erroRascunhoExecucaoTreino = "";
let rascunhoExecucaoInvalido = false;
let brutoRascunhoExecucaoInvalido = null;

function salvarGruposExerciciosHistoricos() {
  localStorage.setItem("gruposExerciciosHistoricos", JSON.stringify(gruposExerciciosHistoricos));
}

function normalizarNomeTreino(valor) {
  return String(valor || "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function gerarIdExercicioTreino() {
  let id;
  do {
    id = window.crypto && typeof window.crypto.randomUUID === "function"
      ? "ex-" + window.crypto.randomUUID()
      : "ex-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) + "-" + Math.random().toString(36).slice(2);
  } while (bibliotecaExercicios.some(exercicio => exercicio.id === id));
  return id;
}

function buscarExercicioBiblioteca(nome) {
  let normalizado = normalizarNomeTreino(nome);
  return bibliotecaExercicios.find(exercicio => normalizarNomeTreino(exercicio.nome) === normalizado) || null;
}

function resolverGrupoTreino(nomeGrupo) {
  let normalizado = normalizarNomeTreino(nomeGrupo);
  if (normalizado === "ombro") normalizado = "ombros";
  if (!normalizado || normalizado === "sem grupo" || normalizado === "perna") return null;
  let grupo = gruposTreinoCatalogo.find(item => normalizarNomeTreino(item.nome) === normalizado || item.id === normalizado);
  return grupo || null;
}

function obterGrupoMuscularPorId(id) {
  let grupo = gruposTreinoCatalogo.find(item => item.id === id);
  return grupo ? grupo.nome : grupoSemClassificacao;
}

function criarOuAtualizarExercicioBiblioteca(nome, grupoNome, opcoes = {}) {
  let exercicio = buscarExercicioBiblioteca(nome);
  let grupo = resolverGrupoTreino(grupoNome);
  if (!exercicio) {
    exercicio = {
      id: gerarIdExercicioTreino(),
      nome: nome,
      grupoMuscular: grupo ? grupo.nome : null,
      grupoMuscularId: grupo ? grupo.id : null,
      ativo: opcoes.ativo !== undefined ? opcoes.ativo : true,
      classificacaoPendente: !grupo
    };
    if (grupoNome && !grupo) exercicio.grupoMuscularOriginal = grupoNome;
    bibliotecaExercicios.push(exercicio);
  } else {
    if (opcoes.atualizarGrupo !== false) {
      exercicio.grupoMuscular = grupo ? grupo.nome : null;
      exercicio.grupoMuscularId = grupo ? grupo.id : null;
      exercicio.classificacaoPendente = !grupo;
      if (grupoNome && !grupo && grupoNome !== grupoSemClassificacao && !exercicio.grupoMuscularOriginal) exercicio.grupoMuscularOriginal = grupoNome;
    }
    if (opcoes.ativo !== undefined) exercicio.ativo = opcoes.ativo;
  }
  return exercicio;
}

function mesclarCatalogoGruposTreino() {
  let catalogo = gruposMuscularesPadrao.map(grupo => ({ ...grupo }));
  gruposTreinoCatalogo.forEach(grupoSalvo => {
    if (!grupoSalvo || !grupoSalvo.id || !grupoSalvo.nome) return;
    let existente = catalogo.find(grupo => grupo.id === grupoSalvo.id || normalizarNomeTreino(grupo.nome) === normalizarNomeTreino(grupoSalvo.nome));
    if (!existente) catalogo.push({ ...grupoSalvo, ordem: Number(grupoSalvo.ordem) || catalogo.length + 1, ativo: grupoSalvo.ativo !== false });
  });
  gruposTreinoCatalogo = catalogo.sort((a, b) => a.ordem - b.ordem);
  gruposMusculares = gruposTreinoCatalogo.filter(grupo => grupo.ativo !== false).map(grupo => grupo.nome);
}

function calcularChecksumBackupTreino(valor) {
  let hash = 2166136261;
  for (let indice = 0; indice < valor.length; indice++) {
    hash ^= valor.charCodeAt(indice);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function validarArrayJsonBackup(raw, campo) {
  if (raw === null) return true;
  try {
    let valor = JSON.parse(raw);
    return valor === null || (Array.isArray(valor) && valor.every(item => item && typeof item === "object" && !Array.isArray(item)));
  } catch (erro) {
    return false;
  }
}

function validarBackupTreino(backup) {
  if (!backup || backup.versao !== 1 || !backup.valoresOriginais || typeof backup.valoresOriginais !== "object") return false;
  let valores = backup.valoresOriginais;
  let chaves = ["metasTreino", "historicoTreino", "gruposExerciciosHistoricos", "gruposMuscularesTreino", "bibliotecaExercicios", "treinoSchemaVersion"];
  if (!chaves.every(chave => Object.prototype.hasOwnProperty.call(valores, chave) && (valores[chave] === null || typeof valores[chave] === "string"))) return false;
  if (!validarArrayJsonBackup(valores.metasTreino, "metasTreino") || !validarArrayJsonBackup(valores.historicoTreino, "historicoTreino") || !validarArrayJsonBackup(valores.gruposMuscularesTreino, "gruposMuscularesTreino") || !validarArrayJsonBackup(valores.bibliotecaExercicios, "bibliotecaExercicios")) return false;
  if (valores.gruposExerciciosHistoricos !== null) {
    try {
      let mapa = JSON.parse(valores.gruposExerciciosHistoricos);
      if (mapa !== null && (typeof mapa !== "object" || Array.isArray(mapa))) return false;
    } catch (erro) { return false; }
  }
  if (valores.treinoSchemaVersion !== null && !/^\d+$/.test(valores.treinoSchemaVersion)) return false;
  if (backup.checksum && backup.checksum !== calcularChecksumBackupTreino(JSON.stringify(valores))) return false;
  return true;
}

function obterBackupTreinoValidado() {
  let raw = localStorage.getItem(chaveBackupTreino);
  if (!raw) return null;
  try {
    let backup = JSON.parse(raw);
    return validarBackupTreino(backup) ? { backup: backup, raw: raw } : null;
  } catch (erro) { return null; }
}

function mostrarAvisoIntegridadeTreino() {
  let telas = ["treino", "treinoIndividual", "meusTreinos", "treinoGrupo", "execucaoTreino", "metas", "evolucaoTreino"];
  telas.forEach(idTela => {
    let tela = document.getElementById(idTela);
    if (!tela || document.getElementById("avisoIntegridadeTreino_" + idTela)) return;
    let aviso = document.createElement("div");
    aviso.id = "avisoIntegridadeTreino_" + idTela;
    aviso.className = "card";
    aviso.setAttribute("role", "alert");
    let texto = document.createElement("p");
    texto.innerText = mensagemBloqueioTreino || "O módulo Treino está indisponível por um problema de integridade dos dados. É necessária uma recuperação pelo backup.";
    aviso.appendChild(texto);
    let botao = document.createElement("button");
    botao.type = "button";
    botao.innerText = "Restaurar backup do Treino";
    botao.onclick = restaurarBackupTreino;
    aviso.appendChild(botao);
    if (validarCheckpointHistoricoExecucao(localStorage.getItem(chaveCheckpointHistoricoExecucao))) {
      let botaoHistorico = document.createElement("button");
      botaoHistorico.type = "button";
      botaoHistorico.className = "botao-secundario";
      botaoHistorico.innerText = "Recuperar somente o histórico da execução";
      botaoHistorico.onclick = restaurarCheckpointHistoricoExecucao;
      aviso.appendChild(botaoHistorico);
    }
    tela.insertBefore(aviso, tela.firstChild);
  });
}

function bloquearModuloTreino(mensagem) {
  treinoDisponivel = false;
  mensagemBloqueioTreino = mensagem || "O módulo Treino está indisponível por um problema de integridade dos dados. É necessária uma recuperação pelo backup.";
  ["gruposMusculares", "listaMetas", "listaExerciciosHistoricos", "detalhesTreino"].forEach(id => {
    let elemento = document.getElementById(id);
    if (elemento) elemento.innerHTML = "";
  });
  ["historicoTreino", "resumoTreino"].forEach(id => {
    let elemento = document.getElementById(id);
    if (elemento) elemento.innerHTML = "";
  });
  ["formularioRegistroTreino", "formularioNovoExercicioTreino", "listaExecucaoTreino", "adicionarExercicioExecucao", "botaoFinalizarExecucao", "botaoCancelarExecucao"].forEach(id => {
    let formulario = document.getElementById(id);
    if (formulario && formulario.querySelectorAll) {
      formulario.querySelectorAll("input, select, button").forEach(controle => { controle.disabled = true; });
    }
    if (formulario && "disabled" in formulario) formulario.disabled = true;
  });
  mostrarAvisoIntegridadeTreino();
}

function treinoEstaDisponivel() {
  if (treinoDisponivel) return true;
  mostrarAvisoIntegridadeTreino();
  return false;
}

function restaurarValorStorage(chave, valor) {
  if (valor === null) localStorage.removeItem(chave);
  else localStorage.setItem(chave, valor);
  return localStorage.getItem(chave) === valor;
}

function contarItensStorageSeguro(chave) {
  let bruto = localStorage.getItem(chave);
  if (bruto === null) return 0;
  try {
    let valor = JSON.parse(bruto);
    return Array.isArray(valor) ? valor.length : "não disponível";
  } catch (erro) {
    return "não disponível";
  }
}

function gravarStorageVerificado(chave, valor) {
  localStorage.setItem(chave, valor);
  if (localStorage.getItem(chave) !== valor) throw new Error("A gravação de " + chave + " não pôde ser verificada.");
}

function restaurarBackupTreino() {
  let registroBackup = obterBackupTreinoValidado();
  if (!registroBackup) {
    bloquearModuloTreino("O backup do Treino não existe ou está inválido. O módulo permanece bloqueado; os dados atuais não foram alterados.");
    alert("Não foi possível restaurar: o backup está ausente ou inválido. Nenhum dado atual foi substituído.");
    return false;
  }

  let valores = registroBackup.backup.valoresOriginais;
  let dadosBackupHistorico = valores.historicoTreino === null ? [] : (JSON.parse(valores.historicoTreino) || []);
  let dadosBackupBiblioteca = valores.bibliotecaExercicios === null ? [] : (JSON.parse(valores.bibliotecaExercicios) || []);
  let dadosAtuaisHistorico = contarItensStorageSeguro("historicoTreino");
  let dadosAtuaisBiblioteca = contarItensStorageSeguro("bibliotecaExercicios");
  let dataBackup = registroBackup.backup.criadoEm || "data não informada";
  let confirmacao = "A restauração substituirá as estruturas atuais por seus valores originais: metas, histórico, grupos históricos, catálogo, biblioteca e versão do esquema. " +
    "Todos os exercícios da biblioteca, treinos, metas ou classificações criados ou alterados depois do backup de " + dataBackup + " serão perdidos. " +
    "Treinos atuais: " + dadosAtuaisHistorico + "; treinos no backup: " + dadosBackupHistorico.length +
    ". Exercícios atuais: " + dadosAtuaisBiblioteca + "; exercícios no backup: " + dadosBackupBiblioteca.length +
    ". O backup será mantido. Deseja continuar?";
  if (!confirm(confirmacao)) return false;

  let chaves = ["metasTreino", "historicoTreino", "gruposExerciciosHistoricos", "gruposMuscularesTreino", "bibliotecaExercicios", "treinoSchemaVersion"];
  let valoresAtuais = {};
  chaves.forEach(chave => { valoresAtuais[chave] = localStorage.getItem(chave); });

  try {
    chaves.forEach(chave => {
      if (!restaurarValorStorage(chave, valores[chave])) throw new Error("Falha ao restaurar " + chave);
    });
  } catch (erro) {
    let rollbackOk = true;
    chaves.forEach(chave => {
      try {
        if (!restaurarValorStorage(chave, valoresAtuais[chave])) rollbackOk = false;
      } catch (erroRollback) { rollbackOk = false; }
    });
    bloquearModuloTreino(rollbackOk
      ? "A restauração não foi concluída. Os dados que estavam no navegador foram mantidos; o módulo Treino continua bloqueado. O backup original foi preservado."
      : "A restauração e o rollback falharam. O módulo Treino está bloqueado; o backup original foi preservado para recuperação manual.");
    alert(mensagemBloqueioTreino);
    return false;
  }

  treinoDisponivel = false;
  mensagemBloqueioTreino = "Os dados originais foram restaurados. Recarregue o aplicativo para reiniciar a migração com as estruturas recuperadas.";
  mostrarAvisoIntegridadeTreino();
  alert(mensagemBloqueioTreino);
  if (window.location && typeof window.location.reload === "function") window.location.reload();
  return true;
}

function migrarEstruturaDadosTreino() {
  if (versaoEsquemaTreino >= versaoEsquemaTreinoAtual) {
    if (obterBackupTreinoValidado()) return true;
    bloquearModuloTreino("A estrutura do Treino está migrada, mas o backup de segurança está ausente ou inválido. O módulo foi bloqueado para evitar alterações sem recuperação disponível.");
    return false;
  }

  try {
    if (localStorage.getItem(chaveBackupTreino) === null) {
      let valoresOriginais = {
        metasTreino: localStorage.getItem("metasTreino"),
        historicoTreino: localStorage.getItem("historicoTreino"),
        gruposExerciciosHistoricos: localStorage.getItem("gruposExerciciosHistoricos"),
        gruposMuscularesTreino: localStorage.getItem("gruposMuscularesTreino"),
        bibliotecaExercicios: localStorage.getItem("bibliotecaExercicios"),
        treinoSchemaVersion: localStorage.getItem("treinoSchemaVersion")
      };
      let backup = {
        versao: 1,
        criadoEm: new Date().toISOString(),
        valoresOriginais: valoresOriginais,
        checksum: calcularChecksumBackupTreino(JSON.stringify(valoresOriginais))
      };
      // O backup é gravado e validado antes de qualquer estrutura ser migrada.
      let backupSerializado = JSON.stringify(backup);
      localStorage.setItem(chaveBackupTreino, backupSerializado);
      if (localStorage.getItem(chaveBackupTreino) !== backupSerializado || !validarBackupTreino(JSON.parse(backupSerializado))) {
        throw new Error("Não foi possível validar a cópia de segurança do Treino.");
      }
    }

    if (!obterBackupTreinoValidado()) throw new Error("O backup existente está ausente ou inválido.");

    mesclarCatalogoGruposTreino();

    let nomes = [];
    metasTreino.forEach(meta => { if (meta.exercicio && !nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(meta.exercicio))) nomes.push(meta.exercicio); });
    historicoTreino.forEach(registro => { if (registro.exercicio && !nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(registro.exercicio))) nomes.push(registro.exercicio); });
    Object.keys(gruposExerciciosHistoricos).forEach(nome => { if (!nomes.some(outro => normalizarNomeTreino(outro) === normalizarNomeTreino(nome))) nomes.push(nome); });

    bibliotecaExercicios.forEach(exercicio => {
      if (!exercicio.id) exercicio.id = gerarIdExercicioTreino();
      if (exercicio.ativo === undefined) exercicio.ativo = true;
      if (exercicio.grupoMuscularId === undefined) {
        let grupoSalvo = gruposExerciciosHistoricos[exercicio.nome] || exercicio.grupoMuscular;
        let grupo = resolverGrupoTreino(grupoSalvo);
        exercicio.grupoMuscular = grupo ? grupo.nome : null;
        exercicio.grupoMuscularId = grupo ? grupo.id : null;
        exercicio.classificacaoPendente = !grupo;
        if (grupoSalvo && !grupo && grupoSalvo !== grupoSemClassificacao && !exercicio.grupoMuscularOriginal) exercicio.grupoMuscularOriginal = grupoSalvo;
      }
    });

    metasTreino.forEach(meta => {
      let exercicio = criarOuAtualizarExercicioBiblioteca(meta.exercicio, meta.grupoMuscular || gruposExerciciosHistoricos[meta.exercicio], { atualizarGrupo: false });
      let grupo = resolverGrupoTreino(meta.grupoMuscular || gruposExerciciosHistoricos[meta.exercicio]);
      if (exercicio.grupoMuscularId === undefined || (!exercicio.grupoMuscularId && grupo)) {
        exercicio.grupoMuscular = grupo ? grupo.nome : null;
        exercicio.grupoMuscularId = grupo ? grupo.id : null;
        exercicio.classificacaoPendente = !grupo;
      }
      if (meta.grupoMuscular && !resolverGrupoTreino(meta.grupoMuscular) && meta.grupoMuscular !== grupoSemClassificacao && !meta.grupoMuscularOriginal) meta.grupoMuscularOriginal = meta.grupoMuscular;
      meta.exercicioId = exercicio.id;
      meta.grupoMuscularId = exercicio.grupoMuscularId;
      meta.classificacaoPendente = !exercicio.grupoMuscularId;
      meta.grupoMuscular = exercicio.grupoMuscularId ? obterGrupoMuscularPorId(exercicio.grupoMuscularId) : grupoSemClassificacao;
    });

    nomes.forEach(nome => {
      if (!nome || buscarExercicioBiblioteca(nome)) return;
      let grupoSalvo = Object.entries(gruposExerciciosHistoricos).find(([nomeSalvo]) => normalizarNomeTreino(nomeSalvo) === normalizarNomeTreino(nome));
      criarOuAtualizarExercicioBiblioteca(nome, grupoSalvo ? grupoSalvo[1] : null, { atualizarGrupo: false });
    });

    gruposTreinoCatalogo.forEach(grupo => {
      if (!grupo.id || !grupo.nome) throw new Error("Catálogo de grupos musculares inválido.");
    });

    bibliotecaExercicios.forEach(exercicio => {
      let meta = metasTreino.find(item => normalizarNomeTreino(item.exercicio) === normalizarNomeTreino(exercicio.nome));
      if (meta) {
        meta.exercicioId = exercicio.id;
        meta.grupoMuscularId = exercicio.grupoMuscularId;
        meta.classificacaoPendente = !exercicio.grupoMuscularId;
        meta.grupoMuscular = exercicio.grupoMuscularId ? obterGrupoMuscularPorId(exercicio.grupoMuscularId) : grupoSemClassificacao;
      }
    });

    Object.keys(gruposExerciciosHistoricos).forEach(nome => {
      let exercicio = buscarExercicioBiblioteca(nome);
      if (exercicio) gruposExerciciosHistoricos[nome] = exercicio.grupoMuscularId ? obterGrupoMuscularPorId(exercicio.grupoMuscularId) : grupoSemClassificacao;
    });

    gravarStorageVerificado("gruposMuscularesTreino", JSON.stringify(gruposTreinoCatalogo));
    gravarStorageVerificado("bibliotecaExercicios", JSON.stringify(bibliotecaExercicios));
    gravarStorageVerificado("metasTreino", JSON.stringify(metasTreino));
    gravarStorageVerificado("gruposExerciciosHistoricos", JSON.stringify(gruposExerciciosHistoricos));
    if (!obterBackupTreinoValidado()) throw new Error("O backup deixou de passar na validação antes da conclusão.");
    gravarStorageVerificado("treinoSchemaVersion", String(versaoEsquemaTreinoAtual));
    versaoEsquemaTreino = versaoEsquemaTreinoAtual;
    return true;
  } catch (erro) {
    console.error("Migração do módulo Treino não concluída. A cópia original foi preservada.", erro);
    let mensagem = obterBackupTreinoValidado()
      ? "Ocorreu um problema de integridade nos dados de Treino durante a migração. O módulo foi bloqueado; use a recuperação pelo backup."
      : "Ocorreu um problema de integridade nos dados de Treino e o backup está ausente ou inválido. O módulo foi bloqueado; os demais módulos continuam disponíveis.";
    bloquearModuloTreino(mensagem);
    alert(mensagem);
    return false;
  }
}

function obterGrupoExercicio(nome) {
  let exercicio = buscarExercicioBiblioteca(nome);
  if (exercicio) return exercicio.grupoMuscularId ? obterGrupoMuscularPorId(exercicio.grupoMuscularId) : grupoSemClassificacao;
  let meta = metasTreino.find(item => item.exercicio.toLowerCase() === nome.toLowerCase());
  let entradaHistorica = Object.entries(gruposExerciciosHistoricos).find(([nomeSalvo]) => nomeSalvo.toLowerCase() === nome.toLowerCase());
  return (meta && meta.grupoMuscular) || (entradaHistorica && entradaHistorica[1]) || grupoSemClassificacao;
}

function obterGrupoIdExercicio(nome) {
  let exercicio = buscarExercicioBiblioteca(nome);
  if (exercicio) return exercicio.grupoMuscularId || null;
  let grupo = resolverGrupoTreino(obterGrupoExercicio(nome));
  return grupo ? grupo.id : null;
}

function exercicioPertenceAoGrupoSelecionado(nome, grupoMuscularId) {
  if (!grupoTreinoSelecionado) return true;
  if (grupoMuscularId !== undefined) {
    if (grupoTreinoSelecionado === grupoSemClassificacaoId) return !grupoMuscularId;
    return grupoMuscularId === grupoTreinoSelecionado;
  }
  if (grupoTreinoSelecionado === grupoSemClassificacaoId) return !obterGrupoIdExercicio(nome);
  return obterGrupoIdExercicio(nome) === grupoTreinoSelecionado;
}

function gerarIdProgramacaoSemanal(prefixo) {
  let sufixo = window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  return (prefixo || "prog-") + sufixo;
}

function clonarDadosProgramacao(valor) {
  return JSON.parse(JSON.stringify(valor));
}

function validarProgramacaoSemanal(valor) {
  if (!valor || typeof valor !== "object" || Array.isArray(valor) || valor.versao !== versaoProgramacaoSemanalTreino) return false;
  if (typeof valor.id !== "string" || !valor.id || typeof valor.nome !== "string" || !valor.nome.trim()) return false;
  if (!Array.isArray(valor.treinos) || !Array.isArray(valor.diasDescanso)) return false;

  let diasValidos = new Set(diasSemanaProgramacao.map(dia => dia.id));
  let descansos = new Set();
  for (let dia of valor.diasDescanso) {
    if (!diasValidos.has(dia) || descansos.has(dia)) return false;
    descansos.add(dia);
  }

  let idsTreino = new Set();
  let diasComTreino = new Set();
  for (let treino of valor.treinos) {
    if (!treino || typeof treino.id !== "string" || !treino.id || idsTreino.has(treino.id) || typeof treino.nome !== "string" || !treino.nome.trim()) return false;
    idsTreino.add(treino.id);
    if (!Array.isArray(treino.diasSemana) || !treino.diasSemana.length || !Array.isArray(treino.grupos) || !treino.grupos.length) return false;

    let diasTreino = new Set();
    for (let dia of treino.diasSemana) {
      if (!diasValidos.has(dia) || diasTreino.has(dia)) return false;
      diasTreino.add(dia);
      diasComTreino.add(dia);
    }

    let gruposTreino = new Set();
    for (let grupoProgramado of treino.grupos) {
      if (!grupoProgramado || typeof grupoProgramado.grupoMuscularId !== "string" || gruposTreino.has(grupoProgramado.grupoMuscularId) || !Array.isArray(grupoProgramado.exercicios) || !grupoProgramado.exercicios.length) return false;
      gruposTreino.add(grupoProgramado.grupoMuscularId);
      if (!gruposTreinoCatalogo.some(grupo => grupo.id === grupoProgramado.grupoMuscularId)) return false;

      let exerciciosGrupo = new Set();
      for (let item of grupoProgramado.exercicios) {
        if (!item || typeof item.exercicioId !== "string" || !item.exercicioId || exerciciosGrupo.has(item.exercicioId)) return false;
        exerciciosGrupo.add(item.exercicioId);
        let exercicio = bibliotecaExercicios.find(candidato => candidato.id === item.exercicioId);
        if (!exercicio || exercicio.grupoMuscularId !== grupoProgramado.grupoMuscularId) return false;
        if (!Number.isSafeInteger(item.seriesPlanejadas) || item.seriesPlanejadas < 1 || !Number.isSafeInteger(item.repeticoesPlanejadas) || item.repeticoesPlanejadas < 1) return false;
      }
    }
  }

  for (let dia of descansos) if (diasComTreino.has(dia)) return false;
  return true;
}

function calcularChecksumBackupProgramacao(dados) {
  return calcularChecksumBackupTreino(JSON.stringify(dados));
}

function validarBackupProgramacaoSemanal(backup) {
  if (!backup || backup.versao !== 1 || !Number.isSafeInteger(backup.ordem) || backup.ordem < 1 || typeof backup.criadoEm !== "string" || !(backup.valorAnterior === null || typeof backup.valorAnterior === "string")) return false;
  if (backup.valorAnterior !== null) {
    try {
      if (!validarProgramacaoSemanal(JSON.parse(backup.valorAnterior))) return false;
    } catch (erro) { return false; }
  }
  let dados = { versao: backup.versao, ordem: backup.ordem, criadoEm: backup.criadoEm, valorAnterior: backup.valorAnterior };
  return backup.checksum === calcularChecksumBackupProgramacao(dados);
}

function listarBackupsProgramacaoSemanal() {
  let backups = [];
  for (let indice = 0; indice < localStorage.length; indice++) {
    let chave = localStorage.key(indice);
    if (!chave || !chave.startsWith(prefixoBackupProgramacaoSemanalTreino)) continue;
    let bruto = localStorage.getItem(chave);
    try {
      let backup = JSON.parse(bruto);
      if (validarBackupProgramacaoSemanal(backup)) backups.push({ chave: chave, backup: backup });
    } catch (erro) {}
  }
  return backups.sort((a, b) => b.backup.ordem - a.backup.ordem || b.backup.criadoEm.localeCompare(a.backup.criadoEm));
}

function bloquearProgramacaoSemanal(mensagem) {
  programacaoSemanalDisponivel = false;
  mensagemErroProgramacaoSemanal = mensagem || "A programação semanal está bloqueada por um problema de integridade.";
  editorProgramacaoSemanalAtivo = false;
  editorProgramacaoSemanalSujo = false;
  mostrarProgramacaoSemanal();
}

function inicializarProgramacaoSemanal() {
  try {
    let bruto = localStorage.getItem(chaveProgramacaoSemanalTreino);
    if (bruto !== null) {
      let dados = JSON.parse(bruto);
      if (!validarProgramacaoSemanal(dados)) throw new Error("A programação ou alguma referência à biblioteca é inválida.");
      programacaoSemanalTreino = dados;
    }
  } catch (erro) {
    console.error("Não foi possível validar a programação semanal.", erro);
    programacaoSemanalDisponivel = false;
    mensagemErroProgramacaoSemanal = "A programação semanal ou uma referência aos exercícios está inválida. Os dados foram preservados; recupere uma cópia de segurança para continuar.";
  }

  let editor = document.getElementById("editorProgramacaoSemanal");
  if (editor) {
    editor.addEventListener("input", marcarEditorProgramacaoSujo);
    editor.addEventListener("change", marcarEditorProgramacaoSujo);
  }
  window.addEventListener("beforeunload", function(evento) {
    if (editorProgramacaoSemanalAtivo && editorProgramacaoSemanalSujo) {
      evento.preventDefault();
      evento.returnValue = "";
    }
  });
  mostrarProgramacaoSemanal();
}

function marcarEditorProgramacaoSujo() {
  if (editorProgramacaoSemanalAtivo) editorProgramacaoSemanalSujo = true;
}

function mostrarProgramacaoSemanal() {
  let aviso = document.getElementById("programacaoIndisponivel");
  let mensagem = document.getElementById("mensagemErroProgramacao");
  let resumo = document.getElementById("resumoProgramacaoSemanal");
  let editor = document.getElementById("editorProgramacaoSemanal");
  if (!aviso || !resumo || !editor) return;

  mostrarSessoesExecutadas();
  mostrarAvisoExecucaoPendente();

  aviso.hidden = programacaoSemanalDisponivel;
  resumo.hidden = !programacaoSemanalDisponivel;
  editor.hidden = true;
  resumo.style.display = programacaoSemanalDisponivel ? "block" : "none";
  if (mensagem) mensagem.textContent = mensagemErroProgramacaoSemanal;
  if (!programacaoSemanalDisponivel) return;

  let vazio = document.getElementById("programacaoVazia");
  let listaSemana = document.getElementById("programacaoSemanaView");
  let botaoEditar = document.getElementById("botaoEditarProgramacao");
  if (!listaSemana || !vazio || !botaoEditar) return;
  listaSemana.replaceChildren();
  vazio.hidden = Boolean(programacaoSemanalTreino);
  botaoEditar.textContent = programacaoSemanalTreino ? "Editar programação semanal" : "Montar programação semanal";
  if (!programacaoSemanalTreino) return;

  let titulo = document.createElement("h3");
  titulo.className = "nome-programacao-semanal";
  titulo.textContent = programacaoSemanalTreino.nome;
  listaSemana.appendChild(titulo);

  let hoje = (new Date().getDay() + 6) % 7;
  diasSemanaProgramacao.forEach((dia, indice) => {
    let cartaoDia = document.createElement("section");
    cartaoDia.className = "card dia-programacao" + (indice === hoje ? " dia-programacao-hoje" : "");
    let cabecalho = document.createElement("div");
    cabecalho.className = "cabecalho-dia-programacao";
    let nomeDia = document.createElement("h3");
    nomeDia.textContent = dia.nome;
    cabecalho.appendChild(nomeDia);
    if (indice === hoje) {
      let etiqueta = document.createElement("span");
      etiqueta.className = "etiqueta-hoje";
      etiqueta.textContent = "HOJE";
      cabecalho.appendChild(etiqueta);
    }
    cartaoDia.appendChild(cabecalho);

    let treinosDoDia = programacaoSemanalTreino.treinos.filter(treino => treino.diasSemana.includes(dia.id));
    if (treinosDoDia.length) {
      treinosDoDia.forEach(treino => cartaoDia.appendChild(criarResumoTreinoProgramado(treino)));
    } else {
      let estado = document.createElement("p");
      estado.className = "estado-dia-programacao";
      estado.textContent = programacaoSemanalTreino.diasDescanso.includes(dia.id) ? "Descanso" : "Sem treino planejado";
      cartaoDia.appendChild(estado);
    }
    listaSemana.appendChild(cartaoDia);
  });
}

function criarResumoTreinoProgramado(treino) {
  let detalhes = document.createElement("details");
  detalhes.className = "resumo-treino-programado";
  let resumo = document.createElement("summary");
  let quantidadeExercicios = treino.grupos.reduce((total, grupo) => total + grupo.exercicios.length, 0);
  let quantidadeGrupos = treino.grupos.length;
  resumo.textContent = `${treino.nome} · ${quantidadeGrupos} ${quantidadeGrupos === 1 ? "grupo" : "grupos"} · ${quantidadeExercicios} ${quantidadeExercicios === 1 ? "exercício" : "exercícios"}`;
  detalhes.appendChild(resumo);

  treino.grupos.forEach(grupoTreino => {
    let grupo = gruposTreinoCatalogo.find(item => item.id === grupoTreino.grupoMuscularId);
    let secao = document.createElement("div");
    secao.className = "resumo-grupo-programado";
    let titulo = document.createElement("h4");
    titulo.textContent = grupo ? grupo.nome : "Grupo removido";
    secao.appendChild(titulo);
    let lista = document.createElement("ol");
    grupoTreino.exercicios.forEach(item => {
      let exercicio = bibliotecaExercicios.find(candidato => candidato.id === item.exercicioId);
      let linha = document.createElement("li");
      let nome = exercicio ? exercicio.nome : "Exercício indisponível";
      if (exercicio && exercicio.ativo === false) nome += " (inativo)";
      linha.textContent = `${nome} — ${item.seriesPlanejadas} séries × ${item.repeticoesPlanejadas} repetições`;
      lista.appendChild(linha);
    });
    secao.appendChild(lista);
    detalhes.appendChild(secao);
  });

  let botaoIniciar = document.createElement("button");
  botaoIniciar.type = "button";
  botaoIniciar.className = "botao-primario botao-iniciar-treino";
  botaoIniciar.textContent = "▶ Iniciar treino";
  botaoIniciar.addEventListener("click", evento => {
    evento.preventDefault();
    evento.stopPropagation();
    iniciarExecucaoTreino(treino.id);
  });
  detalhes.appendChild(botaoIniciar);
  return detalhes;
}

function mostrarSessoesExecutadas() {
  let lista = document.getElementById("listaSessoesExecutadas");
  if (!lista) return;
  lista.replaceChildren();
  let sessoes = new Map();
  historicoTreino.forEach(registro => {
    if (!registro || !registro.sessaoExecucaoId) return;
    if (!sessoes.has(registro.sessaoExecucaoId)) sessoes.set(registro.sessaoExecucaoId, []);
    sessoes.get(registro.sessaoExecucaoId).push(registro);
  });
  let ordenadas = [...sessoes.entries()].reverse();
  if (!ordenadas.length) {
    let vazio = document.createElement("p");
    vazio.className = "estado-dia-programacao";
    vazio.textContent = "Nenhuma sessão realizada ainda.";
    lista.appendChild(vazio);
    return;
  }
  ordenadas.forEach(([sessaoId, registros]) => {
    let card = document.createElement("details");
    card.className = "sessao-realizada";
    let resumo = document.createElement("summary");
    let primeiro = registros[0];
    let data = primeiro.data || "Data indisponível";
    let origem = primeiro.nomeTreinoProgramado || "Treino realizado";
    resumo.textContent = `${data} · ${origem} · ${registros.length} ${registros.length === 1 ? "exercício" : "exercícios"}`;
    card.appendChild(resumo);
    let listaExercicios = document.createElement("ol");
    registros.forEach(registro => {
      let linha = document.createElement("li");
      let series = obterSeriesExecutadas(registro).map(serie => {
        let carga = serie.carga === null ? "sem carga" : `${serie.carga} kg`;
        return `${carga} × ${serie.repeticoes} reps`;
      });
      linha.textContent = `${registro.exercicio}: ${series.join("; ") || "sem séries registradas"}`;
      listaExercicios.appendChild(linha);
    });
    card.appendChild(listaExercicios);
    let identificador = document.createElement("span");
    identificador.className = "sr-only";
    identificador.textContent = `Identificador da sessão ${sessaoId}`;
    card.appendChild(identificador);
    lista.appendChild(card);
  });
}

function gerarIdExecucaoTreino(prefixo) {
  let id;
  do {
    id = (prefixo || "exec-") + (window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) + "-" + Math.random().toString(36).slice(2));
  } while (execucaoTreinoAtual && execucaoTreinoAtual.sessaoId === id);
  return id;
}

function mostrarAvisoExecucaoPendente() {
  let avisoInvalido = document.getElementById("rascunhoExecucaoInvalido");
  let mensagemInvalido = document.getElementById("mensagemRascunhoExecucaoInvalido");
  if (avisoInvalido) avisoInvalido.hidden = !rascunhoExecucaoInvalido;
  if (mensagemInvalido && rascunhoExecucaoInvalido) mensagemInvalido.textContent = "O rascunho foi preservado sem alterações. Exporte uma cópia antes de descartá-lo; novos treinos não serão iniciados enquanto ele estiver pendente.";
  let aviso = document.getElementById("execucaoPendente");
  let mensagem = document.getElementById("mensagemExecucaoPendente");
  if (!aviso || !mensagem) return;
  aviso.hidden = !execucaoTreinoAtual;
  if (execucaoTreinoAtual) mensagem.textContent = `${execucaoTreinoAtual.nomeTreino} · iniciado em ${new Date(execucaoTreinoAtual.iniciadaEm).toLocaleString("pt-BR")}. Os dados preenchidos estão salvos como rascunho.`;
}

function exportarRascunhoExecucaoInvalido() {
  if (!rascunhoExecucaoInvalido || brutoRascunhoExecucaoInvalido === null || typeof Blob === "undefined" || !window.URL || !window.URL.createObjectURL) {
    alert("Não foi possível preparar a cópia para download. O rascunho permanece preservado no armazenamento local.");
    return false;
  }
  let blob = new Blob([brutoRascunhoExecucaoInvalido], { type: "application/json;charset=utf-8" });
  let url = window.URL.createObjectURL(blob);
  let link = document.createElement("a");
  link.href = url;
  link.download = "rascunho-execucao-treino-preservado.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
  return true;
}

function descartarRascunhoExecucaoInvalido() {
  if (!rascunhoExecucaoInvalido || brutoRascunhoExecucaoInvalido === null) return false;
  if (!confirm("Descartar definitivamente o rascunho inválido? Recomendo baixar uma cópia antes. O histórico e a programação não serão alterados.")) return false;
  try {
    if (localStorage.getItem(chaveRascunhoExecucaoTreino) !== brutoRascunhoExecucaoInvalido) {
      alert("O rascunho mudou desde que foi lido. Ele foi mantido; recarregue o aplicativo antes de tentar novamente.");
      return false;
    }
    localStorage.removeItem(chaveRascunhoExecucaoTreino);
    if (localStorage.getItem(chaveRascunhoExecucaoTreino) !== null) throw new Error("O rascunho não foi removido.");
    brutoRascunhoExecucaoInvalido = null;
    rascunhoExecucaoInvalido = false;
    erroRascunhoExecucaoTreino = "";
    mostrarAvisoRascunhoExecucao();
    mostrarAvisoExecucaoPendente();
    mostrarProgramacaoSemanal();
    return true;
  } catch (erro) {
    let restaurado = false;
    try {
      localStorage.setItem(chaveRascunhoExecucaoTreino, brutoRascunhoExecucaoInvalido);
      restaurado = localStorage.getItem(chaveRascunhoExecucaoTreino) === brutoRascunhoExecucaoInvalido;
    } catch (erroRollback) {
      restaurado = localStorage.getItem(chaveRascunhoExecucaoTreino) === brutoRascunhoExecucaoInvalido;
    }
    if (!restaurado) bloquearModuloTreino("Não foi possível confirmar a preservação do rascunho inválido. O módulo Treino foi bloqueado para evitar sobrescrever dados incertos.");
    alert(restaurado ? "Não foi possível descartar o rascunho; a cópia original foi restaurada." : mensagemBloqueioTreino);
    console.error("Falha ao descartar rascunho inválido.", erro);
    return false;
  }
}

function retomarExecucaoTreino() {
  if (!execucaoTreinoAtual || !treinoEstaDisponivel()) return false;
  renderizarExecucaoTreino();
  mostrarTela("execucaoTreino");
  return true;
}

function validarRascunhoExecucaoTreino(dados) {
  if (!dados || dados.versao !== versaoExecucaoTreino || typeof dados.sessaoId !== "string" || !dados.sessaoId || typeof dados.iniciadaEm !== "string" || !Number.isFinite(Date.parse(dados.iniciadaEm)) || typeof dados.nomeTreino !== "string" || !dados.nomeTreino.trim() || !(dados.novoExercicioNome === undefined || typeof dados.novoExercicioNome === "string") || !(dados.novoGrupoId === undefined || typeof dados.novoGrupoId === "string") || !Array.isArray(dados.exercicios)) return false;
  let idsExercicios = new Set();
  for (let exercicio of dados.exercicios) {
    if (!exercicio || typeof exercicio.execucaoId !== "string" || !exercicio.execucaoId || idsExercicios.has(exercicio.execucaoId) || typeof exercicio.nome !== "string" || !exercicio.nome.trim() || !(exercicio.exercicioId === null || typeof exercicio.exercicioId === "string") || !(exercicio.grupoMuscularId === null || typeof exercicio.grupoMuscularId === "string") || !Array.isArray(exercicio.series)) return false;
    idsExercicios.add(exercicio.execucaoId);
    let idsSeries = new Set();
    for (let serie of exercicio.series) {
      if (!serie || typeof serie.id !== "string" || !serie.id || idsSeries.has(serie.id) || typeof serie.carga !== "string" || typeof serie.repeticoes !== "string") return false;
      idsSeries.add(serie.id);
    }
  }
  return true;
}

function criarRascunhoExecucaoTreino(treino) {
  let agora = new Date().toISOString();
  return {
    versao: versaoExecucaoTreino,
    sessaoId: gerarIdExecucaoTreino("sessao-"),
    iniciadaEm: agora,
    treinoProgramadoId: treino.id,
    programacaoSemanalId: programacaoSemanalTreino.id,
    nomeProgramacaoSemanal: programacaoSemanalTreino.nome,
    nomeTreino: treino.nome,
    novoExercicioNome: "",
    novoGrupoId: "",
    exercicios: treino.grupos.flatMap(grupoTreino => {
      let grupo = gruposTreinoCatalogo.find(item => item.id === grupoTreino.grupoMuscularId);
      return grupoTreino.exercicios.map(item => {
        let exercicio = bibliotecaExercicios.find(candidato => candidato.id === item.exercicioId);
        return {
          execucaoId: gerarIdExecucaoTreino("item-"),
          exercicioId: item.exercicioId,
          nome: exercicio ? exercicio.nome : "Exercício indisponível",
          grupoMuscularId: grupoTreino.grupoMuscularId,
          grupoMuscular: grupo ? grupo.nome : "",
          seriesPlanejadas: item.seriesPlanejadas,
          repeticoesPlanejadas: item.repeticoesPlanejadas,
          series: Array.from({ length: item.seriesPlanejadas }, () => ({ id: gerarIdExecucaoTreino("serie-"), carga: "", repeticoes: "" }))
        };
      });
    })
  };
}

function salvarRascunhoExecucaoTreino() {
  if (!execucaoTreinoAtual || rascunhoExecucaoInvalido || !treinoEstaDisponivel()) return false;
  if (!validarRascunhoExecucaoTreino(execucaoTreinoAtual)) {
    erroRascunhoExecucaoTreino = "O rascunho da execução ficou inconsistente e foi mantido sem alteração. O módulo Treino foi bloqueado para proteger os dados.";
    bloquearModuloTreino(erroRascunhoExecucaoTreino);
    return false;
  }
  let anterior = localStorage.getItem(chaveRascunhoExecucaoTreino);
  let novo = JSON.stringify(execucaoTreinoAtual);
  try {
    localStorage.setItem(chaveRascunhoExecucaoTreino, novo);
    if (localStorage.getItem(chaveRascunhoExecucaoTreino) !== novo) throw new Error("A gravação do rascunho não pôde ser verificada.");
    erroRascunhoExecucaoTreino = "";
    mostrarAvisoRascunhoExecucao();
    return true;
  } catch (erro) {
    let rollbackOk = false;
    try {
      if (anterior === null) localStorage.removeItem(chaveRascunhoExecucaoTreino);
      else localStorage.setItem(chaveRascunhoExecucaoTreino, anterior);
      rollbackOk = localStorage.getItem(chaveRascunhoExecucaoTreino) === anterior;
    } catch (erroRollback) {
      rollbackOk = localStorage.getItem(chaveRascunhoExecucaoTreino) === anterior;
    }
    erroRascunhoExecucaoTreino = rollbackOk
      ? "Não foi possível salvar o rascunho neste momento. Os dados desta tela permanecem preenchidos; mantenha o aplicativo aberto até liberar espaço e tentar novamente."
      : "A gravação e a restauração do rascunho falharam. O módulo Treino foi bloqueado para proteger os dados.";
    mostrarAvisoRascunhoExecucao();
    if (!rollbackOk) bloquearModuloTreino(erroRascunhoExecucaoTreino);
    console.error("Falha ao persistir rascunho da execução.", erro);
    return false;
  }
}

function mostrarAvisoRascunhoExecucao() {
  let aviso = document.getElementById("avisoRascunhoExecucao");
  if (!aviso) return;
  aviso.hidden = !erroRascunhoExecucaoTreino;
  aviso.textContent = erroRascunhoExecucaoTreino;
}

function inicializarExecucaoTreino() {
  let seletorGrupo = document.getElementById("grupoExercicioExecucao");
  if (seletorGrupo) {
    seletorGrupo.replaceChildren(new Option("Selecione um grupo muscular", ""));
    gruposTreinoCatalogo.filter(grupo => grupo.ativo !== false).forEach(grupo => seletorGrupo.add(new Option(grupo.nome, grupo.id)));
  }
  let lista = document.getElementById("listaExecucaoTreino");
  if (lista) {
    ["input", "change"].forEach(tipo => lista.addEventListener(tipo, atualizarCampoExecucaoTreino));
  }
  let campoNomeExtra = document.getElementById("nomeExercicioExecucao");
  let seletorGrupoExtra = document.getElementById("grupoExercicioExecucao");
  if (campoNomeExtra) {
    campoNomeExtra.addEventListener("input", () => {
      if (!execucaoTreinoAtual) return;
      let anterior = execucaoTreinoAtual.novoExercicioNome || "";
      execucaoTreinoAtual.novoExercicioNome = campoNomeExtra.value;
      if (!salvarRascunhoExecucaoTreino()) {
        execucaoTreinoAtual.novoExercicioNome = anterior;
        campoNomeExtra.value = anterior;
      }
    });
  }
  if (seletorGrupoExtra) {
    seletorGrupoExtra.addEventListener("change", () => {
      if (!execucaoTreinoAtual) return;
      let anterior = execucaoTreinoAtual.novoGrupoId || "";
      execucaoTreinoAtual.novoGrupoId = seletorGrupoExtra.value;
      if (!salvarRascunhoExecucaoTreino()) {
        execucaoTreinoAtual.novoGrupoId = anterior;
        seletorGrupoExtra.value = anterior;
      }
    });
  }

  let bruto = localStorage.getItem(chaveRascunhoExecucaoTreino);
  if (bruto === null) return;
  try {
    let rascunho = JSON.parse(bruto);
    if (!validarRascunhoExecucaoTreino(rascunho)) throw new Error("Formato inválido.");
    if (historicoTreino.some(registro => registro.sessaoExecucaoId === rascunho.sessaoId)) {
      localStorage.removeItem(chaveRascunhoExecucaoTreino);
      return;
    }
    if (rascunho.novoExercicioNome === undefined) rascunho.novoExercicioNome = "";
    if (rascunho.novoGrupoId === undefined) rascunho.novoGrupoId = "";
    execucaoTreinoAtual = rascunho;
  } catch (erro) {
    brutoRascunhoExecucaoInvalido = bruto;
    rascunhoExecucaoInvalido = true;
    console.error("Rascunho de execução inválido; os dados foram preservados.", erro);
    erroRascunhoExecucaoTreino = "O rascunho existente não pôde ser validado e foi preservado. O histórico não foi alterado.";
    mostrarAvisoRascunhoExecucao();
    mostrarAvisoExecucaoPendente();
  }
}

function iniciarExecucaoTreino(treinoId) {
  if (!treinoEstaDisponivel() || !programacaoSemanalDisponivel) return false;
  if (rascunhoExecucaoInvalido) {
    alert("Há um rascunho inválido preservado. Baixe uma cópia e resolva esse rascunho antes de iniciar outro treino.");
    return false;
  }
  if (!programacaoSemanalTreino || !validarProgramacaoSemanal(programacaoSemanalTreino)) {
    alert("A programação não está disponível ou contém referências inválidas. Nenhuma execução foi iniciada.");
    return false;
  }
  if (execucaoTreinoAtual) {
    if (execucaoTreinoAtual.treinoProgramadoId === treinoId) {
      if (!confirm(`Existe uma execução de ${execucaoTreinoAtual.nomeTreino} em andamento. Deseja retomá-la?`)) return false;
      renderizarExecucaoTreino();
      mostrarTela("execucaoTreino");
      return true;
    }
    alert(`Existe uma execução de ${execucaoTreinoAtual.nomeTreino} em andamento. Retome-a ou cancele-a antes de iniciar outro treino.`);
    return false;
  }
  let treino = programacaoSemanalTreino.treinos.find(item => item.id === treinoId);
  if (!treino) {
    alert("Este treino não existe mais na programação. Nenhuma execução foi iniciada.");
    return false;
  }
  let rascunho = criarRascunhoExecucaoTreino(treino);
  if (!validarRascunhoExecucaoTreino(rascunho)) {
    alert("Não foi possível preparar a execução porque há exercícios inválidos no treino programado.");
    return false;
  }
  execucaoTreinoAtual = rascunho;
  if (!salvarRascunhoExecucaoTreino()) {
    execucaoTreinoAtual = null;
    return false;
  }
  renderizarExecucaoTreino();
  mostrarAvisoExecucaoPendente();
  mostrarTela("execucaoTreino");
  return true;
}

function renderizarExecucaoTreino() {
  if (!execucaoTreinoAtual) return;
  document.getElementById("tituloExecucaoTreino").textContent = execucaoTreinoAtual.nomeTreino;
  document.getElementById("origemExecucaoTreino").textContent = `Programação: ${execucaoTreinoAtual.nomeProgramacaoSemanal} · Iniciado em ${new Date(execucaoTreinoAtual.iniciadaEm).toLocaleString("pt-BR")}`;
  let lista = document.getElementById("listaExecucaoTreino");
  document.getElementById("nomeExercicioExecucao").value = execucaoTreinoAtual.novoExercicioNome || "";
  document.getElementById("grupoExercicioExecucao").value = execucaoTreinoAtual.novoGrupoId || "";
  lista.replaceChildren();
  execucaoTreinoAtual.exercicios.forEach((exercicio, indiceExercicio) => {
    let cartao = document.createElement("article");
    cartao.className = "card exercicio-execucao";
    cartao.dataset.execucaoId = exercicio.execucaoId;
    let cabecalho = document.createElement("div");
    cabecalho.className = "cabecalho-exercicio-execucao";
    let titulo = document.createElement("h3");
    titulo.textContent = exercicio.nome;
    cabecalho.appendChild(titulo);
    let grupo = document.createElement("p");
    grupo.className = "grupo-exercicio-execucao";
    grupo.textContent = exercicio.grupoMuscular || "Sem grupo";
    cabecalho.appendChild(grupo);
    let removerExercicio = document.createElement("button");
    removerExercicio.type = "button";
    removerExercicio.className = "botao-remover-exercicio-execucao";
    removerExercicio.textContent = "Remover exercício";
    removerExercicio.setAttribute("aria-label", `Remover ${exercicio.nome} desta execução`);
    removerExercicio.addEventListener("click", () => removerExercicioExecucao(indiceExercicio));
    cabecalho.appendChild(removerExercicio);
    cartao.appendChild(cabecalho);
    if (exercicio.seriesPlanejadas) {
      let planejado = document.createElement("p");
      planejado.className = "planejado-execucao";
      planejado.textContent = `Planejado: ${exercicio.seriesPlanejadas} séries × ${exercicio.repeticoesPlanejadas} repetições. Registre abaixo o que realmente fez.`;
      cartao.appendChild(planejado);
    }
    let listaSeries = document.createElement("div");
    listaSeries.className = "lista-series-execucao";
    exercicio.series.forEach((serie, indiceSerie) => {
      let linha = document.createElement("div");
      linha.className = "linha-serie-execucao";
      let nomeSerie = document.createElement("strong");
      nomeSerie.textContent = `Série ${indiceSerie + 1}`;
      linha.appendChild(nomeSerie);
      let cargaLabel = document.createElement("label");
      cargaLabel.textContent = "Carga (kg)";
      let cargaInput = document.createElement("input");
      cargaInput.type = "number";
      cargaInput.min = "0";
      cargaInput.step = "0.5";
      cargaInput.inputMode = "decimal";
      cargaInput.placeholder = "Sem carga";
      cargaInput.value = serie.carga;
      cargaInput.dataset.execucaoCampo = "carga";
      cargaInput.dataset.execucaoId = exercicio.execucaoId;
      cargaInput.dataset.serieId = serie.id;
      cargaLabel.appendChild(cargaInput);
      linha.appendChild(cargaLabel);
      let repsLabel = document.createElement("label");
      repsLabel.textContent = "Repetições";
      let repsInput = document.createElement("input");
      repsInput.type = "number";
      repsInput.min = "1";
      repsInput.step = "1";
      repsInput.inputMode = "numeric";
      repsInput.placeholder = "Realizadas";
      repsInput.value = serie.repeticoes;
      repsInput.dataset.execucaoCampo = "repeticoes";
      repsInput.dataset.execucaoId = exercicio.execucaoId;
      repsInput.dataset.serieId = serie.id;
      repsLabel.appendChild(repsInput);
      linha.appendChild(repsLabel);
      let removerSerie = document.createElement("button");
      removerSerie.type = "button";
      removerSerie.className = "botao-remover-serie";
      removerSerie.textContent = "Remover série";
      removerSerie.setAttribute("aria-label", `Remover série ${indiceSerie + 1} de ${exercicio.nome}`);
      removerSerie.addEventListener("click", () => removerSerieExecucao(indiceExercicio, serie.id));
      linha.appendChild(removerSerie);
      listaSeries.appendChild(linha);
    });
    cartao.appendChild(listaSeries);
    let adicionarSerie = document.createElement("button");
    adicionarSerie.type = "button";
    adicionarSerie.className = "botao-secundario botao-adicionar-serie";
    adicionarSerie.textContent = "＋ Adicionar série";
    adicionarSerie.addEventListener("click", () => adicionarSerieExecucao(indiceExercicio));
    cartao.appendChild(adicionarSerie);
    lista.appendChild(cartao);
  });
  mostrarAvisoRascunhoExecucao();
}

function atualizarCampoExecucaoTreino(evento) {
  let campo = evento.target;
  if (!campo || !campo.dataset || !campo.dataset.execucaoCampo || !execucaoTreinoAtual) return;
  let exercicio = execucaoTreinoAtual.exercicios.find(item => item.execucaoId === campo.dataset.execucaoId);
  let serie = exercicio && exercicio.series.find(item => item.id === campo.dataset.serieId);
  if (!serie) return;
  let valorAnterior = serie[campo.dataset.execucaoCampo];
  serie[campo.dataset.execucaoCampo] = campo.value;
  if (!salvarRascunhoExecucaoTreino()) {
    serie[campo.dataset.execucaoCampo] = valorAnterior;
    campo.value = valorAnterior;
  }
}

function aplicarAlteracaoRascunhoExecucao(alteracao) {
  if (!execucaoTreinoAtual || rascunhoExecucaoInvalido || !treinoEstaDisponivel()) return false;
  let anterior = JSON.parse(JSON.stringify(execucaoTreinoAtual));
  alteracao(execucaoTreinoAtual);
  if (salvarRascunhoExecucaoTreino()) return true;
  execucaoTreinoAtual = anterior;
  renderizarExecucaoTreino();
  return false;
}

function adicionarSerieExecucao(indiceExercicio) {
  if (!execucaoTreinoAtual || !execucaoTreinoAtual.exercicios[indiceExercicio]) return;
  if (aplicarAlteracaoRascunhoExecucao(rascunho => rascunho.exercicios[indiceExercicio].series.push({ id: gerarIdExecucaoTreino("serie-"), carga: "", repeticoes: "" }))) renderizarExecucaoTreino();
}

function removerSerieExecucao(indiceExercicio, serieId) {
  if (!execucaoTreinoAtual || !execucaoTreinoAtual.exercicios[indiceExercicio]) return;
  if (aplicarAlteracaoRascunhoExecucao(rascunho => { rascunho.exercicios[indiceExercicio].series = rascunho.exercicios[indiceExercicio].series.filter(serie => serie.id !== serieId); })) renderizarExecucaoTreino();
}

function removerExercicioExecucao(indiceExercicio) {
  if (!execucaoTreinoAtual) return;
  if (aplicarAlteracaoRascunhoExecucao(rascunho => { rascunho.exercicios.splice(indiceExercicio, 1); })) renderizarExecucaoTreino();
}

function adicionarExercicioExecucao() {
  if (!execucaoTreinoAtual || !treinoEstaDisponivel()) return;
  let campoNome = document.getElementById("nomeExercicioExecucao");
  let seletorGrupo = document.getElementById("grupoExercicioExecucao");
  let nome = campoNome.value.trim();
  if (!nome) { alert("Informe o nome do exercício."); campoNome.focus(); return; }
  if (execucaoTreinoAtual.exercicios.some(item => normalizarNomeTreino(item.nome) === normalizarNomeTreino(nome))) {
    alert("Este exercício já está nesta execução.");
    return;
  }
  let existente = buscarExercicioBiblioteca(nome);
  let grupo = existente ? gruposTreinoCatalogo.find(item => item.id === existente.grupoMuscularId) : gruposTreinoCatalogo.find(item => item.id === seletorGrupo.value);
  let novoExercicio = {
    execucaoId: gerarIdExecucaoTreino("item-"),
    exercicioId: existente ? existente.id : null,
    nome: existente ? existente.nome : nome,
    grupoMuscularId: grupo ? grupo.id : null,
    grupoMuscular: grupo ? grupo.nome : "Sem grupo",
    seriesPlanejadas: 0,
    repeticoesPlanejadas: 0,
    series: [{ id: gerarIdExecucaoTreino("serie-"), carga: "", repeticoes: "" }]
  };
  if (!aplicarAlteracaoRascunhoExecucao(rascunho => {
    rascunho.exercicios.push(novoExercicio);
    rascunho.novoExercicioNome = "";
    rascunho.novoGrupoId = "";
  })) return;
  campoNome.value = "";
  seletorGrupo.value = "";
  renderizarExecucaoTreino();
}

function obterSeriesExecutadas(registro) {
  if (Array.isArray(registro.series)) {
    return registro.series.filter(serie => serie && Number.isFinite(Number(serie.repeticoes))).map((serie, indice) => ({
      ordem: Number.isSafeInteger(serie.ordem) ? serie.ordem : indice + 1,
      carga: serie.carga === null || serie.carga === undefined || serie.carga === "" ? null : Number(serie.carga),
      repeticoes: Number(serie.repeticoes)
    }));
  }
  return [registro.serie1, registro.serie2, registro.serie3]
    .map((repeticoes, indice) => ({ ordem: indice + 1, carga: registro.carga === undefined || registro.carga === null ? null : Number(registro.carga), repeticoes: Number(repeticoes) }))
    .filter(serie => Number.isFinite(serie.repeticoes));
}

function criarRegistrosExecucaoTreino(rascunho, dataFinalizacao) {
  let data = new Date(rascunho.iniciadaEm).toLocaleDateString("pt-BR");
  let finalizadaEm = dataFinalizacao || new Date().toISOString();
  let resultado = [];
  for (let exercicio of rascunho.exercicios) {
    let series = [];
    for (let serie of exercicio.series) {
      let repsVazias = serie.repeticoes.trim() === "";
      let cargaVazia = serie.carga.trim() === "";
      if (repsVazias && cargaVazia) continue;
      if (repsVazias) return null;
      let repeticoes = Number(serie.repeticoes);
      let carga = cargaVazia ? null : Number(serie.carga);
      if (!Number.isSafeInteger(repeticoes) || repeticoes < 1 || (carga !== null && (!Number.isFinite(carga) || carga < 0))) return null;
      series.push({ carga: carga, repeticoes: repeticoes });
    }
    if (!series.length) continue;
    let registro = {
      data: data,
      exercicio: exercicio.nome,
      exercicioId: exercicio.exercicioId,
      grupoMuscularId: exercicio.grupoMuscularId,
      carga: series[0].carga,
      serie1: series[0] ? series[0].repeticoes : 0,
      serie2: series[1] ? series[1].repeticoes : 0,
      serie3: series[2] ? series[2].repeticoes : 0,
      series: series.map((serie, indice) => ({ ordem: indice + 1, carga: serie.carga, repeticoes: serie.repeticoes })),
      sessaoExecucaoId: rascunho.sessaoId,
      iniciadaEm: rascunho.iniciadaEm,
      finalizadaEm: finalizadaEm,
      treinoProgramadoId: rascunho.treinoProgramadoId || null,
      programacaoSemanalId: rascunho.programacaoSemanalId || null,
      nomeTreinoProgramado: rascunho.nomeTreino || "Treino livre",
      nomeProgramacaoSemanal: rascunho.nomeProgramacaoSemanal || null,
      origem: rascunho.treinoProgramadoId ? "programada" : "livre"
    };
    resultado.push(registro);
  }
  return resultado;
}

function salvarCheckpointHistoricoExecucao(valorAnterior) {
  let checkpoint = {
    versao: 1,
    criadoEm: new Date().toISOString(),
    valorAnterior: valorAnterior,
    checksum: ""
  };
  checkpoint.checksum = calcularChecksumBackupTreino(JSON.stringify({ versao: checkpoint.versao, criadoEm: checkpoint.criadoEm, valorAnterior: checkpoint.valorAnterior }));
  let serializado = JSON.stringify(checkpoint);
  localStorage.setItem(chaveCheckpointHistoricoExecucao, serializado);
  if (localStorage.getItem(chaveCheckpointHistoricoExecucao) !== serializado) throw new Error("O checkpoint de segurança do histórico não pôde ser verificado.");
}

function validarCheckpointHistoricoExecucao(raw) {
  if (!raw) return false;
  try {
    let checkpoint = JSON.parse(raw);
    if (!checkpoint || checkpoint.versao !== 1 || typeof checkpoint.criadoEm !== "string" || !(checkpoint.valorAnterior === null || typeof checkpoint.valorAnterior === "string")) return false;
    if (checkpoint.valorAnterior !== null) {
      let anterior = JSON.parse(checkpoint.valorAnterior);
      if (!Array.isArray(anterior) || !anterior.every(registro => registro && typeof registro === "object" && !Array.isArray(registro))) return false;
    }
    let dados = { versao: checkpoint.versao, criadoEm: checkpoint.criadoEm, valorAnterior: checkpoint.valorAnterior };
    return checkpoint.checksum === calcularChecksumBackupTreino(JSON.stringify(dados));
  } catch (erro) { return false; }
}

function restaurarCheckpointHistoricoExecucao() {
  let rawCheckpoint = localStorage.getItem(chaveCheckpointHistoricoExecucao);
  if (!validarCheckpointHistoricoExecucao(rawCheckpoint)) {
    alert("O checkpoint do histórico está ausente ou inválido. Os dados atuais não foram alterados.");
    return false;
  }
  let checkpoint = JSON.parse(rawCheckpoint);
  let registrosAtuais = contarItensStorageSeguro("historicoTreino");
  let registrosCheckpoint = checkpoint.valorAnterior === null ? 0 : JSON.parse(checkpoint.valorAnterior).length;
  if (!confirm(`A recuperação substituirá somente historicoTreino (${registrosAtuais} registros) pela cópia de ${new Date(checkpoint.criadoEm).toLocaleString("pt-BR")} (${registrosCheckpoint} registros). Os registros adicionados depois dessa cópia poderão ser perdidos. Biblioteca, metas, programação e backups não serão alterados. Deseja continuar?`)) return false;
  let atual = localStorage.getItem("historicoTreino");
  try {
    if (checkpoint.valorAnterior === null) localStorage.removeItem("historicoTreino");
    else localStorage.setItem("historicoTreino", checkpoint.valorAnterior);
    if (localStorage.getItem("historicoTreino") !== checkpoint.valorAnterior) throw new Error("O histórico restaurado não pôde ser verificado.");
    window.location.reload();
    return true;
  } catch (erro) {
    try {
      if (atual === null) localStorage.removeItem("historicoTreino");
      else localStorage.setItem("historicoTreino", atual);
    } catch (erroRollback) {}
    bloquearModuloTreino("A recuperação isolada do histórico falhou. O checkpoint e os demais backups foram preservados; o módulo Treino permanece bloqueado.");
    console.error("Falha ao recuperar checkpoint do histórico.", erro);
    return false;
  }
}

function finalizarExecucaoTreino() {
  if (!execucaoTreinoAtual || !treinoEstaDisponivel()) return false;
  if (!validarRascunhoExecucaoTreino(execucaoTreinoAtual)) { alert("A execução não passou pela validação. Os dados foram mantidos no rascunho."); return false; }
  let registros = criarRegistrosExecucaoTreino(execucaoTreinoAtual);
  if (registros === null) { alert("Há uma série com repetições ou carga inválidas. Corrija os campos ou remova essa série; o rascunho foi mantido."); return false; }
  if (!registros.length) { alert("Registre ao menos uma série com repetições válidas ou cancele a execução."); return false; }
  if (registros.length < execucaoTreinoAtual.exercicios.length && !confirm("Exercícios sem nenhuma série preenchida serão ignorados no histórico. Deseja finalizar assim?")) return false;
  let anterior = localStorage.getItem("historicoTreino");
  let historicoAnterior;
  try {
    historicoAnterior = anterior === null ? [] : JSON.parse(anterior);
    if (!Array.isArray(historicoAnterior)) throw new Error("O histórico não é uma lista válida.");
    if (historicoAnterior.some(registro => registro.sessaoExecucaoId === execucaoTreinoAtual.sessaoId)) {
      alert("Esta execução já aparece no histórico. O rascunho duplicado foi preservado para conferência e não será salvo novamente.");
      return false;
    }
  } catch (erro) {
    alert("O histórico atual não pôde ser validado. Nenhum registro foi alterado e o rascunho foi preservado.");
    console.error("Histórico inválido ao concluir execução.", erro);
    return false;
  }
  let valorNovo = JSON.stringify(historicoAnterior.concat(registros));
  try {
    salvarCheckpointHistoricoExecucao(anterior);
  } catch (erroCheckpoint) {
    alert("Não foi possível criar e verificar um checkpoint independente do histórico. A execução não foi salva; libere espaço no armazenamento e tente novamente. Os backups existentes foram mantidos.");
    console.error("Falha ao preparar checkpoint do histórico.", erroCheckpoint);
    return false;
  }

  try {
    localStorage.setItem("historicoTreino", valorNovo);
    if (localStorage.getItem("historicoTreino") !== valorNovo) throw new Error("A gravação do histórico não pôde ser verificada.");
  } catch (erroGravacao) {
    let rollbackOk = false;
    try {
      if (anterior === null) localStorage.removeItem("historicoTreino");
      else localStorage.setItem("historicoTreino", anterior);
      rollbackOk = localStorage.getItem("historicoTreino") === anterior;
    } catch (erroRollback) {
      rollbackOk = localStorage.getItem("historicoTreino") === anterior;
    }
    if (rollbackOk) {
      historicoTreino = historicoAnterior;
      alert("A sessão não foi salva. O histórico anterior foi restaurado e o rascunho permanece disponível.");
    } else {
      bloquearModuloTreino("A gravação do histórico e o rollback falharam. O módulo Treino foi bloqueado. O checkpoint independente e os backups existentes foram preservados para recuperação.");
      alert(mensagemBloqueioTreino);
    }
    console.error("Falha ao salvar execução; rollback " + (rollbackOk ? "concluído." : "incompleto."), erroGravacao);
    return false;
  }

  historicoTreino = historicoAnterior.concat(registros);
  let avisoFinal = "Treino salvo no histórico.";
  try {
    localStorage.removeItem(chaveRascunhoExecucaoTreino);
    if (localStorage.getItem(chaveRascunhoExecucaoTreino) !== null) avisoFinal += " O rascunho continua armazenado; ele será reconhecido como concluído na próxima abertura.";
  } catch (erroLimpeza) {
    avisoFinal += " O rascunho permanece salvo e será reconhecido como concluído na próxima abertura.";
  }
  execucaoTreinoAtual = null;
  erroRascunhoExecucaoTreino = "";
  mostrarHistoricoTreino();
  mostrarProgramacaoSemanal();
  atualizarResumoTreinos();
  atualizarEvolucao();
  alert(avisoFinal);
  mostrarTela("meusTreinos");
  return true;
}

function cancelarExecucaoTreino() {
  if (!execucaoTreinoAtual) return false;
  let preenchido = Boolean(execucaoTreinoAtual.novoExercicioNome || execucaoTreinoAtual.novoGrupoId) || execucaoTreinoAtual.exercicios.some(exercicio => exercicio.series.some(serie => serie.carga !== "" || serie.repeticoes !== ""));
  if (preenchido && !confirm("Cancelar a execução? Os dados do rascunho serão descartados e nenhum histórico será criado.")) return false;
  let brutoAnterior = localStorage.getItem(chaveRascunhoExecucaoTreino);
  if (brutoAnterior === null) {
    alert("O rascunho não foi encontrado no armazenamento. A execução permanece aberta para evitar perda de dados.");
    return false;
  }
  try {
    localStorage.removeItem(chaveRascunhoExecucaoTreino);
    if (localStorage.getItem(chaveRascunhoExecucaoTreino) !== null) throw new Error("O rascunho ainda existe.");
  } catch (erro) {
    let restaurado = false;
    try {
      localStorage.setItem(chaveRascunhoExecucaoTreino, brutoAnterior);
      restaurado = localStorage.getItem(chaveRascunhoExecucaoTreino) === brutoAnterior;
    } catch (erroRollback) {
      try { restaurado = localStorage.getItem(chaveRascunhoExecucaoTreino) === brutoAnterior; } catch (erroLeitura) { restaurado = false; }
    }
    if (!restaurado) bloquearModuloTreino("O cancelamento não pôde confirmar a remoção nem restaurar o rascunho. O módulo Treino foi bloqueado para proteger os dados.");
    alert(restaurado ? "Não foi possível remover o rascunho. A cópia anterior foi restaurada e nenhum histórico foi criado." : mensagemBloqueioTreino);
    return false;
  }
  execucaoTreinoAtual = null;
  erroRascunhoExecucaoTreino = "";
  mostrarProgramacaoSemanal();
  mostrarTela("meusTreinos");
  return true;
}

function abrirEditorProgramacaoSemanal() {
  if (!treinoEstaDisponivel() || !programacaoSemanalDisponivel) return;
  editorProgramacaoSemanalAtivo = true;
  editorProgramacaoSemanalSujo = false;
  idRascunhoProgramacaoSemanal = programacaoSemanalTreino ? programacaoSemanalTreino.id : gerarIdProgramacaoSemanal("semana-");
  document.getElementById("resumoProgramacaoSemanal").style.display = "none";
  document.getElementById("editorProgramacaoSemanal").hidden = false;
  document.getElementById("editorProgramacaoSemanal").style.display = "block";
  document.getElementById("nomeProgramacaoSemanal").value = programacaoSemanalTreino ? programacaoSemanalTreino.nome : "Minha semana";
  let lista = document.getElementById("treinosProgramacaoEditor");
  lista.replaceChildren();
  (programacaoSemanalTreino ? programacaoSemanalTreino.treinos : []).forEach((treino, indice) => lista.appendChild(criarEditorTreinoProgramado(treino, indice)));
  renderizarDiasEditorProgramacao(null, programacaoSemanalTreino ? programacaoSemanalTreino.treinos : []);
  if (programacaoSemanalTreino) {
    document.getElementById("nomeProgramacaoSemanal").dataset.nomeSalvo = programacaoSemanalTreino.nome;
  } else {
    document.getElementById("nomeProgramacaoSemanal").dataset.nomeSalvo = "";
  }
}

function capturarEstadosDiasEditor() {
  let estados = {};
  let container = document.getElementById("diasProgramacaoEditor");
  if (!container) return estados;
  container.querySelectorAll("[data-dia-config]").forEach(cartao => {
    let diaId = cartao.dataset.diaConfig;
    let opcao = cartao.querySelector("[data-estado-dia]:checked");
    estados[diaId] = {
      estado: opcao ? opcao.value : "sem-treino",
      treinos: [...cartao.querySelectorAll("[data-treino-dia-id]:checked")].map(input => input.dataset.treinoDiaId)
    };
  });
  return estados;
}

function renderizarDiasEditorProgramacao(estadosExistentes, treinosModelo) {
  let container = document.getElementById("diasProgramacaoEditor");
  if (!container) return;
  let treinos = treinosModelo || [...document.querySelectorAll("#treinosProgramacaoEditor > .sessao-programacao-editor")].map(sessao => ({
    id: sessao.dataset.sessaoId,
    nome: sessao.querySelector("[data-treino-nome]").value.trim() || "Treino sem nome",
    diasSemana: []
  }));
  let estados = estadosExistentes || {};
  container.replaceChildren();
  diasSemanaProgramacao.forEach(dia => {
    let estadoSalvo = estados[dia.id];
    let modo = estadoSalvo ? estadoSalvo.estado : (programacaoSemanalTreino && programacaoSemanalTreino.diasDescanso.includes(dia.id)
      ? "descanso"
      : treinos.some(treino => (treino.diasSemana || []).includes(dia.id)) ? "treino" : "sem-treino");
    let idsSelecionados = estadoSalvo ? estadoSalvo.treinos : treinos.filter(treino => (treino.diasSemana || []).includes(dia.id)).map(treino => treino.id);
    let cartao = document.createElement("section");
    cartao.className = "card dia-config-programacao";
    cartao.dataset.diaConfig = dia.id;
    let titulo = document.createElement("h5");
    titulo.textContent = dia.nome;
    cartao.appendChild(titulo);

    let opcoes = document.createElement("div");
    opcoes.className = "opcoes-estado-dia";
    [
      { valor: "descanso", nome: "Descanso" },
      { valor: "treino", nome: "Selecionar treino" },
      { valor: "sem-treino", nome: "Sem treino planejado" }
    ].forEach((opcao, indice) => {
      let label = document.createElement("label");
      label.className = "opcao-estado-dia";
      let radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `estado-dia-${dia.id}`;
      radio.value = opcao.valor;
      radio.dataset.estadoDia = "true";
      radio.checked = modo === opcao.valor;
      radio.addEventListener("change", () => {
        if (radio.value !== "treino") cartao.querySelectorAll("[data-treino-dia-id]").forEach(input => { input.checked = false; });
        listaTreinos.hidden = radio.value !== "treino";
        marcarEditorProgramacaoSujo();
      });
      label.append(radio, document.createTextNode(opcao.nome));
      opcoes.appendChild(label);
    });
    cartao.appendChild(opcoes);

    let listaTreinos = document.createElement("div");
    listaTreinos.className = "treinos-do-dia-editor";
    listaTreinos.hidden = modo !== "treino";
    if (!treinos.length) {
      let vazio = document.createElement("p");
      vazio.textContent = "Adicione um treino abaixo para associá-lo a este dia.";
      listaTreinos.appendChild(vazio);
    } else {
      treinos.forEach(treino => {
        let label = document.createElement("label");
        label.className = "opcao-treino-do-dia";
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.dataset.treinoDiaId = treino.id;
        checkbox.checked = idsSelecionados.includes(treino.id);
        let nome = document.createElement("span");
        nome.textContent = treino.nome || "Treino sem nome";
        label.append(checkbox, nome);
        listaTreinos.appendChild(label);
      });
    }
    cartao.appendChild(listaTreinos);
    container.appendChild(cartao);
  });
}

function atualizarNomesTreinosNosDias() {
  let nomes = new Map([...document.querySelectorAll("#treinosProgramacaoEditor > .sessao-programacao-editor")].map(sessao => [sessao.dataset.sessaoId, sessao.querySelector("[data-treino-nome]").value.trim() || "Treino sem nome"]));
  document.querySelectorAll("[data-treino-dia-id]").forEach(checkbox => {
    let nome = checkbox.parentElement.querySelector("span");
    if (nome) nome.textContent = nomes.get(checkbox.dataset.treinoDiaId) || "Treino removido";
  });
}

function criarEditorTreinoProgramado(treino, indice) {
  let cartao = document.createElement("article");
  cartao.className = "card sessao-programacao-editor";
  cartao.dataset.sessaoId = treino.id || gerarIdProgramacaoSemanal("treino-");

  let cabecalho = document.createElement("div");
  cabecalho.className = "cabecalho-editor-treino";
  let titulo = document.createElement("h4");
  titulo.textContent = treino.nome || `Treino ${indice + 1}`;
  cabecalho.appendChild(titulo);
  adicionarBotaoOrdem(cabecalho, -1, "Mover treino para cima", cartao);
  adicionarBotaoOrdem(cabecalho, 1, "Mover treino para baixo", cartao);
  let excluirTreino = criarBotaoEditor("Excluir treino", "remover-treino-programado");
  excluirTreino.addEventListener("click", () => {
    if (!confirm("Remover este treino da programação? Isso não altera exercícios, metas nem históricos realizados.")) return;
    let estadosDia = capturarEstadosDiasEditor();
    let idRemovido = cartao.dataset.sessaoId;
    cartao.remove();
    Object.values(estadosDia).forEach(estado => {
      estado.treinos = estado.treinos.filter(id => id !== idRemovido);
      if (estado.estado === "treino" && !estado.treinos.length) estado.estado = "sem-treino";
    });
    renderizarDiasEditorProgramacao(estadosDia);
    marcarEditorProgramacaoSujo();
  });
  cabecalho.appendChild(excluirTreino);
  cartao.appendChild(cabecalho);

  let rotuloNome = document.createElement("label");
  rotuloNome.textContent = "Nome do treino";
  let campoNome = document.createElement("input");
  campoNome.type = "text";
  campoNome.maxLength = 60;
  campoNome.required = true;
  campoNome.placeholder = "Ex: Treino A";
  campoNome.dataset.treinoNome = "true";
  campoNome.value = treino.nome || `Treino ${indice + 1}`;
  campoNome.addEventListener("input", atualizarNomesTreinosNosDias);
  rotuloNome.appendChild(campoNome);
  cartao.appendChild(rotuloNome);

  let grupos = document.createElement("div");
  grupos.className = "grupos-editor-treino";
  (treino.grupos || []).forEach((grupo, grupoIndice) => grupos.appendChild(criarEditorGrupoProgramado(grupo, grupoIndice)));
  cartao.appendChild(grupos);

  let areaAdicionarGrupo = document.createElement("div");
  areaAdicionarGrupo.className = "adicionar-grupo-programado";
  let seletorGrupo = document.createElement("select");
  seletorGrupo.setAttribute("aria-label", "Grupo muscular para adicionar");
  seletorGrupo.dataset.seletorNovoGrupo = "true";
  areaAdicionarGrupo.appendChild(seletorGrupo);
  let botaoGrupo = criarBotaoEditor("＋ Adicionar grupo", "adicionar-grupo-programado");
  botaoGrupo.addEventListener("click", () => {
    let idGrupo = seletorGrupo.value;
    if (!idGrupo) return;
    let grupo = gruposTreinoCatalogo.find(item => item.id === idGrupo && item.ativo !== false);
    if (!grupo || [...grupos.children].some(secao => secao.dataset.grupoMuscularId === idGrupo)) return;
    grupos.appendChild(criarEditorGrupoProgramado({ grupoMuscularId: idGrupo, exercicios: [] }, grupos.children.length));
    atualizarSeletoresGruposProgramados(cartao);
    marcarEditorProgramacaoSujo();
  });
  areaAdicionarGrupo.appendChild(botaoGrupo);
  cartao.appendChild(areaAdicionarGrupo);
  atualizarSeletoresGruposProgramados(cartao);
  return cartao;
}

function criarEditorGrupoProgramado(grupoProgramado, indice) {
  let grupoMuscular = gruposTreinoCatalogo.find(item => item.id === grupoProgramado.grupoMuscularId);
  let cartao = document.createElement("section");
  cartao.className = "grupo-editor-programado";
  cartao.dataset.grupoMuscularId = grupoProgramado.grupoMuscularId;
  let cabecalho = document.createElement("div");
  cabecalho.className = "cabecalho-grupo-programado";
  let titulo = document.createElement("h5");
  titulo.textContent = grupoMuscular ? grupoMuscular.nome : "Grupo indisponível";
  cabecalho.appendChild(titulo);
  adicionarBotaoOrdem(cabecalho, -1, "Mover grupo para cima", cartao);
  adicionarBotaoOrdem(cabecalho, 1, "Mover grupo para baixo", cartao);
  let remover = criarBotaoEditor("Remover grupo", "remover-grupo-programado");
  remover.addEventListener("click", () => {
    if (!confirm("Remover este grupo e os exercícios dele deste treino?")) return;
    cartao.remove();
    let sessao = cartao.closest(".sessao-programacao-editor");
    if (sessao) atualizarSeletoresGruposProgramados(sessao);
    marcarEditorProgramacaoSujo();
  });
  cabecalho.appendChild(remover);
  cartao.appendChild(cabecalho);

  let listaExercicios = document.createElement("div");
  listaExercicios.className = "exercicios-editor-programado";
  let exerciciosPlanejados = Array.isArray(grupoProgramado.exercicios) ? grupoProgramado.exercicios : [];
  if (!exerciciosPlanejados.length) exerciciosPlanejados = [{}];
  exerciciosPlanejados.forEach((exercicio, exercicioIndice) => listaExercicios.appendChild(criarLinhaExercicioProgramado(grupoProgramado.grupoMuscularId, exercicio, exercicioIndice)));
  cartao.appendChild(listaExercicios);

  let avisoSemExercicios = document.createElement("div");
  avisoSemExercicios.className = "aviso-sem-exercicios-programados";
  avisoSemExercicios.hidden = true;
  let mensagemSemExercicios = document.createElement("p");
  mensagemSemExercicios.textContent = "Ainda não há exercícios ativos cadastrados neste grupo. Cadastre um para poder selecioná-lo no treino.";
  avisoSemExercicios.appendChild(mensagemSemExercicios);
  let botaoMostrarCadastro = criarBotaoEditor("＋ Cadastrar exercício na biblioteca", "abrir-cadastro-exercicio-programado");
  botaoMostrarCadastro.addEventListener("click", () => {
    formularioCadastro.hidden = !formularioCadastro.hidden;
    if (!formularioCadastro.hidden) campoCadastro.focus();
  });
  avisoSemExercicios.appendChild(botaoMostrarCadastro);
  cartao.appendChild(avisoSemExercicios);

  let formularioCadastro = document.createElement("div");
  formularioCadastro.className = "formulario-exercicio-programado";
  formularioCadastro.hidden = true;
  let campoCadastro = document.createElement("input");
  campoCadastro.type = "text";
  campoCadastro.maxLength = 100;
  campoCadastro.placeholder = "Nome do exercício";
  campoCadastro.setAttribute("aria-label", `Nome do exercício para ${grupoMuscular ? grupoMuscular.nome : "este grupo"}`);
  formularioCadastro.appendChild(campoCadastro);
  let botaoSalvarCadastro = criarBotaoEditor("Salvar na biblioteca", "salvar-exercicio-biblioteca-programado");
  botaoSalvarCadastro.addEventListener("click", () => cadastrarExercicioDaProgramacao(grupoProgramado.grupoMuscularId, campoCadastro, cartao));
  formularioCadastro.appendChild(botaoSalvarCadastro);
  cartao.appendChild(formularioCadastro);

  let adicionar = criarBotaoEditor("＋ Adicionar exercício", "adicionar-exercicio-programado");
  adicionar.addEventListener("click", () => {
    if (!bibliotecaExercicios.some(exercicio => exercicio.grupoMuscularId === grupoProgramado.grupoMuscularId && exercicio.ativo !== false)) return;
    listaExercicios.appendChild(criarLinhaExercicioProgramado(grupoProgramado.grupoMuscularId, {}, listaExercicios.children.length));
    atualizarOpcoesExerciciosGrupo(cartao);
    marcarEditorProgramacaoSujo();
  });
  cartao.appendChild(adicionar);
  atualizarOpcoesExerciciosGrupo(cartao);
  return cartao;
}

function criarLinhaExercicioProgramado(grupoId, dados, indice) {
  let linha = document.createElement("div");
  linha.className = "linha-exercicio-programado";
  let seletor = document.createElement("select");
  seletor.required = true;
  seletor.dataset.exercicioProgramado = "true";
  seletor.setAttribute("aria-label", "Exercício planejado");
  let opcaoInicial = new Option("Selecione um exercício", "");
  seletor.add(opcaoInicial);
  let exerciciosAtivos = bibliotecaExercicios.filter(exercicio => exercicio.grupoMuscularId === grupoId && exercicio.ativo !== false);
  exerciciosAtivos.forEach(exercicio => seletor.add(new Option(exercicio.nome, exercicio.id)));
  if (dados.exercicioId && !exerciciosAtivos.some(exercicio => exercicio.id === dados.exercicioId)) {
    let existente = bibliotecaExercicios.find(exercicio => exercicio.id === dados.exercicioId);
    let nome = existente ? `${existente.nome} (inativo)` : "Exercício indisponível";
    seletor.add(new Option(nome, dados.exercicioId));
  }
  seletor.value = dados.exercicioId || "";
  seletor.addEventListener("change", () => {
    let grupoEditor = linha.closest(".grupo-editor-programado");
    let duplicado = grupoEditor && [...grupoEditor.querySelectorAll("[data-exercicio-programado]")]
      .some(outro => outro !== seletor && outro.value && outro.value === seletor.value);
    if (duplicado) {
      seletor.value = "";
      alert("Esse exercício já foi adicionado a este grupo do treino.");
    } else {
      marcarEditorProgramacaoSujo();
    }
    atualizarOpcoesExerciciosGrupo(grupoEditor);
  });
  linha.appendChild(seletor);

  let series = document.createElement("input");
  series.type = "number";
  series.min = "1";
  series.step = "1";
  series.required = true;
  series.value = dados.seriesPlanejadas || 3;
  series.dataset.seriesPlanejadas = "true";
  series.setAttribute("aria-label", "Séries planejadas");
  linha.appendChild(series);

  let repeticoes = document.createElement("input");
  repeticoes.type = "number";
  repeticoes.min = "1";
  repeticoes.step = "1";
  repeticoes.required = true;
  repeticoes.value = dados.repeticoesPlanejadas || 10;
  repeticoes.dataset.repeticoesPlanejadas = "true";
  repeticoes.setAttribute("aria-label", "Repetições planejadas");
  linha.appendChild(repeticoes);

  let acoes = document.createElement("div");
  acoes.className = "acoes-linha-exercicio";
  adicionarBotaoOrdem(acoes, -1, "Mover exercício para cima", linha);
  adicionarBotaoOrdem(acoes, 1, "Mover exercício para baixo", linha);
  let remover = criarBotaoEditor("Remover", "remover-exercicio-programado");
  remover.addEventListener("click", () => {
    let grupoEditor = linha.closest(".grupo-editor-programado");
    linha.remove();
    atualizarOpcoesExerciciosGrupo(grupoEditor);
    marcarEditorProgramacaoSujo();
  });
  acoes.appendChild(remover);
  linha.appendChild(acoes);
  return linha;
}

function atualizarOpcoesExerciciosGrupo(grupoEditor) {
  if (!grupoEditor) return;
  let linhas = [...grupoEditor.querySelectorAll(":scope > .exercicios-editor-programado > .linha-exercicio-programado")];
  let exerciciosAtivos = bibliotecaExercicios.filter(exercicio => exercicio.grupoMuscularId === grupoEditor.dataset.grupoMuscularId && exercicio.ativo !== false);
  let aviso = grupoEditor.querySelector(".aviso-sem-exercicios-programados");
  let formulario = grupoEditor.querySelector(".formulario-exercicio-programado");
  let adicionar = grupoEditor.querySelector(".adicionar-exercicio-programado");
  if (aviso) aviso.hidden = exerciciosAtivos.length > 0;
  if (adicionar) {
    adicionar.disabled = exerciciosAtivos.length === 0;
    adicionar.title = exerciciosAtivos.length === 0 ? "Cadastre um exercício neste grupo para adicionar outras linhas." : "Adicionar outro exercício";
  }

  linhas.forEach(linha => {
    let seletor = linha.querySelector("[data-exercicio-programado]");
    if (!seletor) return;
    let selecionado = seletor.value;
    seletor.replaceChildren(new Option("Selecione um exercício", ""));
    exerciciosAtivos.forEach(exercicio => seletor.add(new Option(exercicio.nome, exercicio.id)));
    if (selecionado && !exerciciosAtivos.some(exercicio => exercicio.id === selecionado)) {
      let existente = bibliotecaExercicios.find(exercicio => exercicio.id === selecionado);
      seletor.add(new Option(existente ? `${existente.nome} (inativo)` : "Exercício indisponível", selecionado));
    }
    seletor.value = selecionado;
    let selecionadosEmOutrasLinhas = new Set(linhas
      .filter(outraLinha => outraLinha !== linha)
      .map(outraLinha => outraLinha.querySelector("[data-exercicio-programado]")?.value)
      .filter(Boolean));
    [...seletor.options].forEach(opcao => {
      if (opcao.value) opcao.disabled = selecionadosEmOutrasLinhas.has(opcao.value);
    });
  });

  if (!exerciciosAtivos.length && formulario) formulario.hidden = true;
}

function cadastrarExercicioDaProgramacao(grupoId, campo, grupoEditor) {
  if (!treinoEstaDisponivel() || !grupoEditor || !campo) return false;
  let grupo = gruposTreinoCatalogo.find(item => item.id === grupoId && item.ativo !== false);
  let nome = campo.value.trim();
  if (!grupo) { alert("O grupo muscular selecionado não está disponível."); return false; }
  if (!nome) { alert("Informe o nome do exercício."); campo.focus(); return false; }

  let bibliotecaNova = JSON.parse(JSON.stringify(bibliotecaExercicios));
  let existente = bibliotecaNova.find(exercicio => normalizarNomeTreino(exercicio.nome) === normalizarNomeTreino(nome));
  if (existente && existente.grupoMuscularId && existente.grupoMuscularId !== grupoId) {
    alert(`Esse exercício já está cadastrado em ${obterGrupoMuscularPorId(existente.grupoMuscularId)}. Ele não foi duplicado.`);
    return false;
  }
  if (existente && !existente.grupoMuscularId) {
    alert("Esse exercício já existe e aguarda classificação. Classifique-o na tela Metas para preservar seus vínculos; ele não foi duplicado.");
    return false;
  }
  if (existente && existente.ativo !== false) {
    alert("Esse exercício já está ativo neste grupo.");
    return false;
  }

  if (existente) {
    existente.ativo = true;
  } else {
    existente = {
      id: gerarIdExercicioTreino(),
      nome: nome,
      grupoMuscular: grupo.nome,
      grupoMuscularId: grupo.id,
      ativo: true,
      classificacaoPendente: false
    };
    bibliotecaNova.push(existente);
  }

  if (!gravarBibliotecaComRollback(bibliotecaNova)) return false;
  bibliotecaExercicios = bibliotecaNova;
  atualizarOpcoesExerciciosGrupo(grupoEditor);
  let linhaVazia = [...grupoEditor.querySelectorAll("[data-exercicio-programado]")].find(seletor => !seletor.value);
  if (linhaVazia) linhaVazia.value = existente.id;
  atualizarOpcoesExerciciosGrupo(grupoEditor);
  let formulario = campo.closest(".formulario-exercicio-programado");
  if (formulario) formulario.hidden = true;
  campo.value = "";
  marcarEditorProgramacaoSujo();
  alert(`Exercício adicionado à biblioteca do grupo ${grupo.nome} e selecionado para este treino.`);
  return true;
}

function criarBotaoEditor(texto, classe) {
  let botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao-secundario botao-editor-mini " + classe;
  botao.textContent = texto;
  return botao;
}

function adicionarBotaoOrdem(container, deslocamento, texto, item) {
  let botao = criarBotaoEditor(deslocamento < 0 ? "↑" : "↓", "botao-ordenar");
  botao.setAttribute("aria-label", texto);
  botao.addEventListener("click", () => {
    let irmaos = item.parentElement ? [...item.parentElement.children] : [];
    let indice = irmaos.indexOf(item);
    let destino = irmaos[indice + deslocamento];
    if (!destino) return;
    if (deslocamento < 0) item.parentElement.insertBefore(item, destino);
    else item.parentElement.insertBefore(destino, item);
    if (item.classList.contains("sessao-programacao-editor")) renderizarDiasEditorProgramacao(capturarEstadosDiasEditor());
    marcarEditorProgramacaoSujo();
  });
  container.appendChild(botao);
}

function atualizarSeletoresGruposProgramados(sessao) {
  if (!sessao) return;
  let selecionados = new Set([...sessao.querySelectorAll(".grupo-editor-programado")].map(grupo => grupo.dataset.grupoMuscularId));
  let seletor = sessao.querySelector("[data-seletor-novo-grupo]");
  if (!seletor) return;
  let valorAnterior = seletor.value;
  seletor.replaceChildren(new Option("Selecione um grupo", ""));
  gruposTreinoCatalogo.filter(grupo => grupo.ativo !== false && !selecionados.has(grupo.id)).forEach(grupo => seletor.add(new Option(grupo.nome, grupo.id)));
  seletor.value = valorAnterior;
}

function adicionarTreinoNoEditorProgramacao() {
  if (!editorProgramacaoSemanalAtivo) return;
  let estadosDia = capturarEstadosDiasEditor();
  let lista = document.getElementById("treinosProgramacaoEditor");
  let indice = lista.children.length;
  lista.appendChild(criarEditorTreinoProgramado({
    id: gerarIdProgramacaoSemanal("treino-"),
    nome: `Treino ${indice + 1}`,
    diasSemana: [],
    grupos: []
  }, indice));
  renderizarDiasEditorProgramacao(estadosDia);
  marcarEditorProgramacaoSujo();
}

function capturarProgramacaoEditor() {
  let nome = document.getElementById("nomeProgramacaoSemanal").value.trim();
  let estadosDia = capturarEstadosDiasEditor();
  let descansos = diasSemanaProgramacao.filter(dia => estadosDia[dia.id] && estadosDia[dia.id].estado === "descanso").map(dia => dia.id);
  let treinos = [...document.querySelectorAll("#treinosProgramacaoEditor > .sessao-programacao-editor")].map(sessao => {
    let grupos = [...sessao.querySelectorAll(":scope > .grupos-editor-treino > .grupo-editor-programado")].map(grupo => ({
      grupoMuscularId: grupo.dataset.grupoMuscularId,
      exercicios: [...grupo.querySelectorAll(":scope > .exercicios-editor-programado > .linha-exercicio-programado")].map(linha => ({
        exercicioId: linha.querySelector("[data-exercicio-programado]").value,
        seriesPlanejadas: Number(linha.querySelector("[data-series-planejadas]").value),
        repeticoesPlanejadas: Number(linha.querySelector("[data-repeticoes-planejadas]").value)
      }))
    }));
    return {
      id: sessao.dataset.sessaoId,
      nome: sessao.querySelector("[data-treino-nome]").value.trim(),
      diasSemana: diasSemanaProgramacao.filter(dia => estadosDia[dia.id] && estadosDia[dia.id].estado === "treino" && estadosDia[dia.id].treinos.includes(sessao.dataset.sessaoId)).map(dia => dia.id),
      grupos: grupos
    };
  });

  return {
    versao: versaoProgramacaoSemanalTreino,
    id: idRascunhoProgramacaoSemanal,
    nome: nome,
    treinos: treinos,
    diasDescanso: descansos,
    atualizadaEm: new Date().toISOString()
  };
}

function salvarProgramacaoSemanalPeloEditor() {
  if (!editorProgramacaoSemanalAtivo || !programacaoSemanalDisponivel || !treinoEstaDisponivel()) return;
  let estadosDia = capturarEstadosDiasEditor();
  let diaSemTreinoSelecionado = diasSemanaProgramacao.find(dia => estadosDia[dia.id] && estadosDia[dia.id].estado === "treino" && !estadosDia[dia.id].treinos.length);
  if (diaSemTreinoSelecionado) {
    alert(`${diaSemTreinoSelecionado.nome} está como “Selecionar treino”, mas nenhum treino foi marcado. Escolha ao menos um ou selecione outra opção.`);
    return;
  }
  let novaProgramacao = capturarProgramacaoEditor();
  if (!novaProgramacao.nome) { alert("Informe um nome para a programação semanal."); return; }
  if (!validarProgramacaoSemanal(novaProgramacao)) {
    alert("Confira cada treino: informe um nome, marque ao menos um dia, adicione grupos com exercícios válidos e configure séries e repetições. Dias de descanso não podem ter treinos associados.");
    return;
  }
  if (!salvarProgramacaoSemanalComBackup(novaProgramacao)) return;
  programacaoSemanalTreino = novaProgramacao;
  editorProgramacaoSemanalAtivo = false;
  editorProgramacaoSemanalSujo = false;
  document.getElementById("editorProgramacaoSemanal").hidden = true;
  document.getElementById("editorProgramacaoSemanal").style.display = "none";
  document.getElementById("resumoProgramacaoSemanal").hidden = false;
  document.getElementById("resumoProgramacaoSemanal").style.display = "block";
  mostrarProgramacaoSemanal();
  alert("Programação semanal salva. Nenhum treino foi registrado no histórico.");
}

function salvarProgramacaoSemanalComBackup(programacao) {
  let brutoAnterior = localStorage.getItem(chaveProgramacaoSemanalTreino);
  let backupsExistentes = listarBackupsProgramacaoSemanal();
  let dadosBackup = {
    versao: 1,
    ordem: backupsExistentes.length ? backupsExistentes[0].backup.ordem + 1 : 1,
    criadoEm: new Date().toISOString(),
    valorAnterior: brutoAnterior
  };
  dadosBackup.checksum = calcularChecksumBackupProgramacao(dadosBackup);
  let chaveBackup = prefixoBackupProgramacaoSemanalTreino + dadosBackup.criadoEm.replace(/[:.]/g, "-") + "_" + gerarIdProgramacaoSemanal("");
  let brutoBackup = JSON.stringify(dadosBackup);
  let valorNovo = JSON.stringify(programacao);

  try {
    if (localStorage.getItem(chaveBackup) !== null) throw new Error("A chave do backup já existe; nenhum backup foi substituído.");
    localStorage.setItem(chaveBackup, brutoBackup);
    if (localStorage.getItem(chaveBackup) !== brutoBackup || !validarBackupProgramacaoSemanal(JSON.parse(brutoBackup))) throw new Error("Não foi possível validar o backup da programação.");
  } catch (erroBackup) {
    alert("A programação não foi salva porque não foi possível criar e validar uma nova cópia de segurança. Os dados atuais foram preservados.");
    console.error("Falha ao criar backup independente da programação semanal.", erroBackup);
    return false;
  }

  try {
    localStorage.setItem(chaveProgramacaoSemanalTreino, valorNovo);
    if (localStorage.getItem(chaveProgramacaoSemanalTreino) !== valorNovo) throw new Error("A gravação da programação não pôde ser verificada.");
    return true;
  } catch (erroGravacao) {
    let rollbackOk = false;
    try {
      if (brutoAnterior === null) localStorage.removeItem(chaveProgramacaoSemanalTreino);
      else localStorage.setItem(chaveProgramacaoSemanalTreino, brutoAnterior);
      rollbackOk = localStorage.getItem(chaveProgramacaoSemanalTreino) === brutoAnterior;
    } catch (erroRollback) {
      rollbackOk = localStorage.getItem(chaveProgramacaoSemanalTreino) === brutoAnterior;
    }
    if (!rollbackOk) {
      bloquearProgramacaoSemanal("A gravação e o rollback falharam. A programação foi bloqueada; use uma das cópias independentes preservadas para recuperação.");
    } else {
      alert("Não foi possível salvar a programação. O conteúdo anterior foi restaurado e a cópia de segurança foi mantida.");
    }
    console.error("Falha ao gravar programação semanal; rollback " + (rollbackOk ? "concluído." : "incompleto."), erroGravacao);
    return false;
  }
}

function restaurarBackupProgramacaoSemanal() {
  let backups = listarBackupsProgramacaoSemanal();
  if (!backups.length) {
    bloquearProgramacaoSemanal("Nenhuma cópia válida da programação foi encontrada. Os demais dados do Treino não foram alterados.");
    alert(mensagemErroProgramacaoSemanal);
    return false;
  }
  let escolhido = backups[0].backup;
  let dadosRestaurar = escolhido.valorAnterior === null ? null : JSON.parse(escolhido.valorAnterior);
  let atual = localStorage.getItem(chaveProgramacaoSemanalTreino);
  let contagemAtual = programacaoSemanalTreino ? programacaoSemanalTreino.treinos.length : 0;
  let contagemBackup = dadosRestaurar ? dadosRestaurar.treinos.length : 0;
  if (!confirm(`A recuperação substituirá somente a programação semanal atual (treinos: ${contagemAtual}) pelo backup de ${new Date(escolhido.criadoEm).toLocaleString("pt-BR")} (treinos: ${contagemBackup}). Alterações posteriores nessa programação poderão ser perdidas. Exercícios, metas, histórico e os backups serão mantidos. Deseja continuar?`)) return false;

  try {
    if (escolhido.valorAnterior === null) localStorage.removeItem(chaveProgramacaoSemanalTreino);
    else localStorage.setItem(chaveProgramacaoSemanalTreino, escolhido.valorAnterior);
    if (localStorage.getItem(chaveProgramacaoSemanalTreino) !== escolhido.valorAnterior) throw new Error("Não foi possível verificar a programação restaurada.");
    programacaoSemanalTreino = dadosRestaurar;
    programacaoSemanalDisponivel = true;
    mensagemErroProgramacaoSemanal = "";
    mostrarProgramacaoSemanal();
    alert("A programação semanal foi restaurada. As cópias de segurança foram preservadas.");
    return true;
  } catch (erro) {
    let rollbackOk = false;
    try {
      if (atual === null) localStorage.removeItem(chaveProgramacaoSemanalTreino);
      else localStorage.setItem(chaveProgramacaoSemanalTreino, atual);
      rollbackOk = localStorage.getItem(chaveProgramacaoSemanalTreino) === atual;
    } catch (erroRollback) {
      rollbackOk = localStorage.getItem(chaveProgramacaoSemanalTreino) === atual;
    }
    bloquearProgramacaoSemanal(rollbackOk
      ? "A recuperação não foi concluída. A programação que estava no navegador foi mantida e os backups continuam preservados."
      : "A recuperação e o rollback falharam. A programação foi bloqueada; os backups foram preservados para uma nova tentativa.");
    console.error("Falha ao recuperar programação semanal.", erro);
    return false;
  }
}

function fecharEditorProgramacaoSemanal() {
  if (!editorProgramacaoSemanalAtivo) return;
  if (editorProgramacaoSemanalSujo && !confirm("Descartar as alterações não salvas da programação?")) return;
  editorProgramacaoSemanalAtivo = false;
  editorProgramacaoSemanalSujo = false;
  document.getElementById("editorProgramacaoSemanal").hidden = true;
  document.getElementById("editorProgramacaoSemanal").style.display = "none";
  document.getElementById("resumoProgramacaoSemanal").hidden = false;
  document.getElementById("resumoProgramacaoSemanal").style.display = "block";
  mostrarProgramacaoSemanal();
}

function confirmarSaidaEditorProgramacao(nomeTelaDestino) {
  if (!editorProgramacaoSemanalAtivo) return true;
  if (editorProgramacaoSemanalSujo && !confirm("Há alterações da programação que ainda não foram salvas. Deseja descartá-las e sair?")) return false;
  editorProgramacaoSemanalAtivo = false;
  editorProgramacaoSemanalSujo = false;
  let editor = document.getElementById("editorProgramacaoSemanal");
  let resumo = document.getElementById("resumoProgramacaoSemanal");
  if (editor) { editor.hidden = true; editor.style.display = "none"; }
  if (resumo) { resumo.hidden = false; resumo.style.display = "block"; }
  if (nomeTelaDestino === "meusTreinos") mostrarProgramacaoSemanal();
  return true;
}

function inicializarGruposTreino() {
  if (!treinoEstaDisponivel()) return;
  let select = document.getElementById("grupoMuscularMeta");
  if (select) {
    select.innerHTML = "";
    [...gruposMusculares, grupoSemClassificacao].forEach(grupo => select.add(new Option(grupo, grupo)));
  }
  mostrarGruposMusculares();
  mostrarExerciciosHistoricosSemMeta();
}

function mostrarGruposMusculares() {
  if (!treinoEstaDisponivel()) return;
  let menu = document.getElementById("gruposMusculares");
  if (!menu) return;
  menu.innerHTML = "";
  let grupos = gruposTreinoCatalogo.filter(grupo => grupo.ativo !== false);
  let nomes = [...new Set([...bibliotecaExercicios.map(e => e.nome), ...metasTreino.map(m => m.exercicio), ...historicoTreino.map(r => r.exercicio)])];
  if (nomes.some(nome => !obterGrupoIdExercicio(nome))) grupos.push({ id: grupoSemClassificacaoId, nome: grupoSemClassificacao, ativo: true });
  grupos.forEach(grupo => {
    let botao = document.createElement("button");
    botao.className = "menu-card grupo-muscular-card";
    botao.setAttribute("aria-label", grupo.nome);
    botao.innerHTML = `${iconesGruposMusculares[grupo.nome] || `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="21"/><path d="M23 34c2-7 5-10 9-10s7 3 9 10M25 42h14"/></svg>`}<strong>${grupo.nome}</strong>`;
    botao.onclick = () => abrirGrupoTreino(grupo);
    menu.appendChild(botao);
  });
}

function temRascunhoTreino() {
  return ["cargaTreino", "serie1", "serie2", "serie3", "novoExercicioTreino"]
    .some(id => {
      let campo = document.getElementById(id);
      return campo && String(campo.value || "").trim() !== "";
    }) || Boolean(document.getElementById("exercicio") && document.getElementById("exercicio").value);
}

function limparRascunhoTreino() {
  ["exercicio", "cargaTreino", "serie1", "serie2", "serie3", "novoExercicioTreino"]
    .forEach(id => { let campo = document.getElementById(id); if (campo) campo.value = ""; });
}

function abrirGrupoTreino(grupoSelecionado, nomeGrupo) {
  if (!treinoEstaDisponivel()) return;
  let grupo = typeof grupoSelecionado === "object"
    ? grupoSelecionado
    : gruposTreinoCatalogo.find(item => item.id === grupoSelecionado || item.nome === grupoSelecionado);
  if (!grupo && (grupoSelecionado === grupoSemClassificacao || grupoSelecionado === grupoSemClassificacaoId)) {
    grupo = { id: grupoSemClassificacaoId, nome: grupoSemClassificacao };
  }
  if (!grupo) return;
  if (grupoTreinoSelecionado && grupoTreinoSelecionado !== grupo.id && temRascunhoTreino()) {
    if (!confirm("Há dados preenchidos no registro atual. Deseja descartá-los e trocar de grupo muscular?")) {
      mostrarTela("treinoGrupo");
      return;
    }
    limparRascunhoTreino();
  }
  grupoTreinoSelecionado = grupo.id;
  document.getElementById("tituloGrupoTreino").innerText = `🏋️ ${nomeGrupo || grupo.nome}`;
  atualizarListaExercicios();
  mostrarHistoricoTreino();
  mostrarTela("treinoGrupo");
}

function mostrarExerciciosHistoricosSemMeta() {
  if (!treinoEstaDisponivel()) return;
  let lista = document.getElementById("listaExerciciosHistoricos");
  if (!lista) return;
  let somenteHistorico = [...new Set(historicoTreino.map(r => r.exercicio))]
    .filter((nome, indice, nomes) => !metasTreino.some(m => m.exercicio.toLowerCase() === nome.toLowerCase()) && nomes.findIndex(outro => outro.toLowerCase() === nome.toLowerCase()) === indice);
  lista.innerHTML = "";
  if (!somenteHistorico.length) { lista.innerText = "Nenhum exercício sem meta."; return; }
  somenteHistorico.forEach(nome => {
    let linha = document.createElement("div");
    linha.className = "exercicio-sem-meta";
    let titulo = document.createElement("strong"); titulo.innerText = nome;
    let select = document.createElement("select");
    [...gruposMusculares, grupoSemClassificacao].forEach(grupo => select.add(new Option(grupo, grupo)));
    select.value = gruposExerciciosHistoricos[nome] || grupoSemClassificacao;
    select.onchange = () => {
      gruposExerciciosHistoricos[nome] = select.value;
      criarOuAtualizarExercicioBiblioteca(nome, select.value);
      localStorage.setItem("bibliotecaExercicios", JSON.stringify(bibliotecaExercicios));
      salvarGruposExerciciosHistoricos();
      mostrarGruposMusculares();
      atualizarListaExercicios();
      mostrarHistoricoTreino();
    };
    linha.append(titulo, select); lista.appendChild(linha);
  });
}


// ==========================================
// SALVAR META
// ==========================================

function validarMetasEBiblioteca(metas, biblioteca) {
  if (!Array.isArray(metas) || !Array.isArray(biblioteca)) return false;
  let ids = new Set();
  let nomes = new Set();
  for (let exercicio of biblioteca) {
    if (!exercicio || typeof exercicio.id !== "string" || !exercicio.id || typeof exercicio.nome !== "string" || !exercicio.nome.trim() || typeof exercicio.ativo !== "boolean") return false;
    let nomeNormalizado = normalizarNomeTreino(exercicio.nome);
    if (ids.has(exercicio.id) || nomes.has(nomeNormalizado)) return false;
    ids.add(exercicio.id);
    nomes.add(nomeNormalizado);
  }
  for (let meta of metas) {
    if (!meta || typeof meta.exercicio !== "string" || !meta.exercicioId) return false;
    let exercicio = biblioteca.find(item => item.id === meta.exercicioId);
    if (!exercicio || normalizarNomeTreino(exercicio.nome) !== normalizarNomeTreino(meta.exercicio)) return false;
  }
  return true;
}

function gravarMetasEBibliotecaComRollback(metasNovas, bibliotecaNova) {
  if (!validarMetasEBiblioteca(metasNovas, bibliotecaNova)) {
    bloquearModuloTreino("A meta não foi salva porque a relação entre metas e biblioteca falhou na validação. O módulo Treino foi bloqueado para proteger os dados.");
    alert(mensagemBloqueioTreino);
    return false;
  }

  let anteriores = {
    metasTreino: localStorage.getItem("metasTreino"),
    bibliotecaExercicios: localStorage.getItem("bibliotecaExercicios")
  };
  let novos = {
    bibliotecaExercicios: JSON.stringify(bibliotecaNova),
    metasTreino: JSON.stringify(metasNovas)
  };

  try {
    gravarStorageVerificado("bibliotecaExercicios", novos.bibliotecaExercicios);
    gravarStorageVerificado("metasTreino", novos.metasTreino);
    return true;
  } catch (erro) {
    let rollbackOk = true;
    ["metasTreino", "bibliotecaExercicios"].forEach(chave => {
      try {
        if (!restaurarValorStorage(chave, anteriores[chave])) rollbackOk = false;
      } catch (erroRollback) {
        if (localStorage.getItem(chave) !== anteriores[chave]) rollbackOk = false;
      }
    });

    if (!rollbackOk) {
      bloquearModuloTreino("Uma gravação falhou e o rollback não conseguiu restaurar os valores anteriores. O módulo Treino foi bloqueado; use o backup original. Alterações feitas depois do backup poderão ser perdidas na recuperação.");
      alert(mensagemBloqueioTreino);
    } else {
      alert("A meta não foi salva porque uma gravação falhou. Os valores anteriores das metas e da biblioteca foram restaurados; tente novamente.");
    }
    console.error("Falha ao gravar metas/biblioteca; rollback " + (rollbackOk ? "concluído." : "incompleto."), erro);
    return false;
  }
}

function gravarBibliotecaComRollback(bibliotecaNova) {
  if (!validarMetasEBiblioteca(metasTreino, bibliotecaNova)) {
    bloquearModuloTreino("O exercício não foi salvo porque a biblioteca não passou na validação de integridade. O módulo Treino foi bloqueado para proteger os dados.");
    alert(mensagemBloqueioTreino);
    return false;
  }

  let valorAnterior = localStorage.getItem("bibliotecaExercicios");
  let valorNovo = JSON.stringify(bibliotecaNova);
  try {
    gravarStorageVerificado("bibliotecaExercicios", valorNovo);
    return true;
  } catch (erro) {
    let rollbackOk = false;
    try {
      rollbackOk = restaurarValorStorage("bibliotecaExercicios", valorAnterior);
    } catch (erroRollback) {
      rollbackOk = localStorage.getItem("bibliotecaExercicios") === valorAnterior;
    }

    if (!rollbackOk) {
      bloquearModuloTreino("A gravação do exercício falhou e o rollback não conseguiu restaurar a biblioteca. O Treino foi bloqueado; o backup original foi preservado para recuperação.");
      alert(mensagemBloqueioTreino);
    } else {
      alert("O exercício não foi salvo porque a biblioteca não pôde ser gravada. O valor anterior foi restaurado; tente novamente.");
    }
    console.error("Falha ao gravar biblioteca de exercícios; rollback " + (rollbackOk ? "concluído." : "incompleto."), erro);
    return false;
  }
}

function adicionarExercicioBiblioteca() {
  if (!treinoEstaDisponivel()) return;

  let campoNome = document.getElementById("novoExercicioTreino");
  let nome = campoNome ? campoNome.value.trim() : "";
  if (!nome) {
    alert("Digite o nome do exercício.");
    return;
  }

  let grupo = gruposTreinoCatalogo.find(item => item.id === grupoTreinoSelecionado && item.ativo !== false);
  if (!grupo) {
    alert("Selecione um grupo muscular válido antes de adicionar o exercício.");
    return;
  }

  let bibliotecaNova = JSON.parse(JSON.stringify(bibliotecaExercicios));
  let existente = bibliotecaNova.find(item => normalizarNomeTreino(item.nome) === normalizarNomeTreino(nome));
  if (existente && !existente.grupoMuscularId) {
    alert("Esse exercício já existe e está aguardando classificação. Classifique-o na tela Metas para manter a meta e o histórico vinculados; ele não foi duplicado.");
    return;
  }
  if (existente && existente.grupoMuscularId && existente.grupoMuscularId !== grupo.id) {
    alert("Esse exercício já está cadastrado no grupo " + obterGrupoMuscularPorId(existente.grupoMuscularId) + ". Ele não foi duplicado.");
    return;
  }

  if (existente && existente.grupoMuscularId === grupo.id && existente.ativo !== false) {
    let selectExistente = document.getElementById("exercicio");
    atualizarListaExercicios();
    if (selectExistente) selectExistente.value = existente.nome;
    alert("Esse exercício já está cadastrado neste grupo.");
    return;
  }

  if (!existente) {
    existente = {
      id: gerarIdExercicioTreino(),
      nome: nome,
      grupoMuscular: grupo.nome,
      grupoMuscularId: grupo.id,
      ativo: true,
      classificacaoPendente: false
    };
    bibliotecaNova.push(existente);
  } else {
    existente.ativo = true;
  }

  if (!gravarBibliotecaComRollback(bibliotecaNova)) return;
  bibliotecaExercicios = bibliotecaNova;
  if (campoNome) campoNome.value = "";
  mostrarGruposMusculares();
  atualizarListaExercicios();
  let select = document.getElementById("exercicio");
  if (select) select.value = existente.nome;
  alert("Exercício adicionado à biblioteca do grupo " + grupo.nome + ".");
}

function salvarMetaTreino() {

  if (!treinoEstaDisponivel()) return;

  let exercicio =
    document
      .getElementById("nomeExercicio")
      .value
      .trim();


  let tipo =
    document.getElementById(
      "tipoMeta"
    ).value;


  let valor =
    document.getElementById(
      "valorMeta"
    ).value;

  let grupoMuscular = document.getElementById("grupoMuscularMeta").value;


  if (exercicio === "") {

    alert(
      "Digite o nome do exercício!"
    );

    return;
  }


  if (valor === "") {

    alert(
      "Digite o valor da meta!"
    );

    return;
  }

  if (!grupoMuscular) { alert("Selecione o grupo muscular!"); return; }

  let grupoSelecionado = resolverGrupoTreino(grupoMuscular);
  let metasNovas = JSON.parse(JSON.stringify(metasTreino));
  let bibliotecaNova = JSON.parse(JSON.stringify(bibliotecaExercicios));
  let exercicioBiblioteca = bibliotecaNova.find(item => normalizarNomeTreino(item.nome) === normalizarNomeTreino(exercicio));

  if (!exercicioBiblioteca) {
    let novoId = gerarIdExercicioTreino();
    while (bibliotecaNova.some(item => item.id === novoId)) novoId = gerarIdExercicioTreino();
    exercicioBiblioteca = {
      id: novoId,
      nome: exercicio,
      grupoMuscular: grupoSelecionado ? grupoSelecionado.nome : null,
      grupoMuscularId: grupoSelecionado ? grupoSelecionado.id : null,
      ativo: true,
      classificacaoPendente: !grupoSelecionado
    };
    bibliotecaNova.push(exercicioBiblioteca);
  } else {
    exercicioBiblioteca.nome = exercicio;
    exercicioBiblioteca.grupoMuscular = grupoSelecionado ? grupoSelecionado.nome : null;
    exercicioBiblioteca.grupoMuscularId = grupoSelecionado ? grupoSelecionado.id : null;
    exercicioBiblioteca.classificacaoPendente = !grupoSelecionado;
  }

  let metaExistente = metasNovas.find(item => normalizarNomeTreino(item.exercicio) === normalizarNomeTreino(exercicio));
  if (metaExistente) {
    metaExistente.exercicio = exercicio;
    metaExistente.tipo = tipo;
    metaExistente.meta = Number(valor);
    metaExistente.grupoMuscular = grupoSelecionado ? grupoSelecionado.nome : grupoSemClassificacao;
    metaExistente.exercicioId = exercicioBiblioteca.id;
    metaExistente.grupoMuscularId = grupoSelecionado ? grupoSelecionado.id : null;
    metaExistente.classificacaoPendente = !grupoSelecionado;
  } else {
    metasNovas.push({
      exercicio: exercicio,
      tipo: tipo,
      meta: Number(valor),
      grupoMuscular: grupoSelecionado ? grupoSelecionado.nome : grupoSemClassificacao,
      exercicioId: exercicioBiblioteca.id,
      grupoMuscularId: grupoSelecionado ? grupoSelecionado.id : null,
      classificacaoPendente: !grupoSelecionado
    });
  }

  if (!gravarMetasEBibliotecaComRollback(metasNovas, bibliotecaNova)) return;
  metasTreino = metasNovas;
  bibliotecaExercicios = bibliotecaNova;


  mostrarMetas();

  atualizarListaExercicios();
  mostrarGruposMusculares();
  mostrarExerciciosHistoricosSemMeta();

  atualizarEvolucao();


  document.getElementById(
    "nomeExercicio"
  ).value = "";


  document.getElementById(
    "valorMeta"
  ).value = "";
  window.metaEmEdicao = null;


  alert(
    "Meta salva para " +
    exercicio +
    "!"
  );

}

// ==========================================
// MOSTRAR METAS
// ==========================================

function mostrarMetas() {

  if (!treinoEstaDisponivel()) return;

  let lista =
    document.getElementById(
      "listaMetas"
    );


  if (!lista) return;


  if (metasTreino.length === 0) {

    lista.innerText =
      "Nenhuma meta cadastrada.";

    return;
  }


  lista.innerHTML = "";


  metasTreino.forEach(
    function(meta, indice) {

      let item =
        document.createElement(
          "div"
        );


      item.className =
        "card";


      let unidade =
        meta.tipo === "peso"
          ? "kg"
          : "repetições";


      item.innerHTML = `

        <strong>
          🎯 ${meta.exercicio}
        </strong>
        <p>Grupo muscular: ${meta.grupoMuscular || grupoSemClassificacao}</p>

        <p>
          Meta:
          ${meta.meta}
          ${unidade}
        </p>

<div class="acoes-meta">

  <button
    class="btn-editar-meta"
    onclick="editarMeta(${indice})">

    ✏️ Editar

  </button>


  <button
    class="btn-excluir-meta"
    onclick="excluirMeta(${indice})">

    🗑️ Excluir

  </button>

</div>

      `;


      lista.appendChild(item);

    }
  );

}


// ==========================================
// EDITAR META
// ==========================================

function editarMeta(indice) {

  if (!treinoEstaDisponivel()) return;

  let meta =
    metasTreino[indice];


  if (!meta) return;


  document.getElementById(
    "nomeExercicio"
  ).value =
    meta.exercicio;


  document.getElementById(
    "tipoMeta"
  ).value =
    meta.tipo;


  document.getElementById(
    "valorMeta"
  ).value =
    meta.meta;

  document.getElementById("grupoMuscularMeta").value = meta.grupoMuscularId ? obterGrupoMuscularPorId(meta.grupoMuscularId) : (meta.grupoMuscular || grupoSemClassificacao);


  window.metaEmEdicao =
    indice;


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// ==========================================
// EXCLUIR META
// ==========================================

function excluirMeta(indice) {

  if (!treinoEstaDisponivel()) return;

  let meta =
    metasTreino[indice];


  if (!meta) return;


  let confirmar =
    confirm(
      "Deseja realmente excluir a meta de " +
      meta.exercicio +
      "?"
    );


  if (!confirmar) return;


  metasTreino.splice(
    indice,
    1
  );


  localStorage.setItem(
    "metasTreino",
    JSON.stringify(
      metasTreino
    )
  );


  mostrarMetas();

  atualizarListaExercicios();
  mostrarGruposMusculares();
  mostrarExerciciosHistoricosSemMeta();

  atualizarEvolucao();


  alert(
    "Meta excluída!"
  );

}


// ==========================================
// ATUALIZAR LISTA DE EXERCÍCIOS
// ==========================================

function atualizarListaExercicios() {

  if (!treinoEstaDisponivel()) return;

  let select =
    document.getElementById(
      "exercicio"
    );


  if (!select) return;


  let exercicioAnterior = select.value;
  let nomes = [];

  bibliotecaExercicios.forEach(exercicio => {
    if (exercicio.ativo !== false && exercicioPertenceAoGrupoSelecionado(exercicio.nome) && !nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(exercicio.nome))) {
      nomes.push(exercicio.nome);
    }
  });


  // Exercícios das metas
  metasTreino.forEach(
    function(meta) {

      if (
        !nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(meta.exercicio)) && exercicioPertenceAoGrupoSelecionado(meta.exercicio)
      ) {

        nomes.push(
          meta.exercicio
        );

      }

    }
  );


  // Exercícios já registrados
  historicoTreino.filter(registro => exercicioPertenceAoGrupoSelecionado(registro.exercicio, registro.grupoMuscularId)).forEach(
    function(registro) {

      if (
        !nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(registro.exercicio)) && exercicioPertenceAoGrupoSelecionado(registro.exercicio, registro.grupoMuscularId)
      ) {

        nomes.push(
          registro.exercicio
        );

      }

    }
  );


  select.innerHTML = "";

  let opcaoInicial = document.createElement("option");
  opcaoInicial.textContent = nomes.length ? "Selecione um exercício" : "Nenhum exercício neste grupo";
  opcaoInicial.value = "";
  select.appendChild(opcaoInicial);

  if (nomes.length === 0) return;


  nomes.forEach(
    function(nome) {

      let option =
        document.createElement(
          "option"
        );


      option.value =
        nome;


      option.textContent =
        nome;


      select.appendChild(
        option
      );

    }
  );

  if (nomes.some(nome => normalizarNomeTreino(nome) === normalizarNomeTreino(exercicioAnterior))) {
    select.value = exercicioAnterior;
  }

}


// ==========================================
// EVOLUÇÃO
// ==========================================

let graficoPeso = null;


function atualizarEvolucao() {

  let resumoPeso =
    document.getElementById(
      "resumoPeso"
    );


  if (!resumoPeso) return;


  // ========================================
  // PESO
  // ========================================

  if (
    historicoPeso.length === 0
  ) {

    resumoPeso.innerHTML =
      "Ainda não há dados de peso.";

  }

  else {

    let primeiroPeso =
      Number(
        historicoPeso[0].peso
      );


    let ultimoPeso =
      Number(
        historicoPeso[
          historicoPeso.length - 1
        ].peso
      );


    let diferenca =
      ultimoPeso -
      primeiroPeso;


    let mensagem = "";


    if (diferenca < 0) {

      mensagem =
        "🟢 Você está perdendo peso! Continue assim! 💪";

    }

    else if (diferenca > 0) {

      mensagem =
        "🟡 Seu peso aumentou " +
        Math.abs(diferenca).toFixed(1) +
        " kg.";

    }

    else {

      mensagem =
        "⚖️ Seu peso permanece igual.";

    }


    resumoPeso.innerHTML = `

      <p>
        <strong>
          Primeiro registro:
        </strong>

        ${primeiroPeso.toFixed(1)}
        kg

      </p>


      <p>
        <strong>
          Peso atual:
        </strong>

        ${ultimoPeso.toFixed(1)}
        kg

      </p>


      <p>
        ${mensagem}
      </p>

    `;


    criarGraficoPeso();

  }


  // ========================================
  // TREINOS
  // ========================================

  atualizarResumoTreinos();


  // ========================================
  // SONO
  // ========================================

  atualizarResumoSono();
// ==========================================
// RESUMO DO CARDIO
// ==========================================

function atualizarResumoCardio() {

  let resumoCardio =
    document.getElementById(
      "resumoCardio"
    );


  if (!resumoCardio) return;


  if (
    historicoCardio.length === 0
  ) {

    resumoCardio.innerText =
      "Ainda não há dados de cardio.";

    return;

  }


  // ========================================
  // CALCULAR TOTAIS
  // ========================================

  let distanciaTotal = 0;

  let tempoTotal = 0;

  let caloriasTotal = 0;

  let maiorDistancia = 0;

  let ultimoCardio =
    historicoCardio[
      historicoCardio.length - 1
    ];


  historicoCardio.forEach(
    function(registro) {

      let distancia =
        Number(
          registro.distancia
        ) || 0;

      let tempo =
        Number(
          registro.tempo
        ) || 0;

      let calorias =
        Number(
          registro.calorias
        ) || 0;


      distanciaTotal +=
        distancia;

      tempoTotal +=
        tempo;

      caloriasTotal +=
        calorias;


      if (
        distancia >
        maiorDistancia
      ) {

        maiorDistancia =
          distancia;

      }

    }
  );


  // ========================================
  // CONVERTER TEMPO
  // ========================================

  let horas =
    Math.floor(
      tempoTotal / 60
    );


  let minutos =
    tempoTotal % 60;
// ========================================
// MÉDIA DE TEMPO POR KM
// ========================================

let mediaPorKm = 0;

if (distanciaTotal > 0) {

  mediaPorKm =
    tempoTotal /
    distanciaTotal;

}


let minutosPorKm =
  Math.floor(mediaPorKm);


let segundosPorKm =
  Math.round(
    (mediaPorKm - minutosPorKm) * 60
  );


if (segundosPorKm === 60) {

  minutosPorKm++;

  segundosPorKm = 0;

}


let ritmoFormatado =
  minutosPorKm +
  " min " +
  String(segundosPorKm).padStart(2, "0") +
  " s/km";

  let tempoFormatado;


  if (horas > 0) {

    tempoFormatado =
      horas +
      "h " +
      minutos +
      "min";

  }

  else {

    tempoFormatado =
      minutos +
      " min";

  }


  // ========================================
  // MOSTRAR RESUMO
  // ========================================

  resumoCardio.innerHTML = `

    <p>

      📏 <strong>
        Distância total:
      </strong>

      ${distanciaTotal.toFixed(1)}
      km

    </p>


    <p>

      ⏱️ <strong>
        Tempo total:
      </strong>

      ${tempoFormatado}

    </p>

<p>

  🏃 <strong>
    Média de tempo por km:
  </strong>

  ${ritmoFormatado}

</p>
    <p>

      🔥 <strong>
        Calorias estimadas:
      </strong>

      ${caloriasTotal}
      kcal

    </p>


    <p>

      🏆 <strong>
        Maior distância:
      </strong>

      ${maiorDistancia.toFixed(1)}
      km

    </p>


    <p>

      📌 <strong>
        Último cardio:
      </strong>

      ${ultimoCardio.tipo}
      —
      ${Number(
        ultimoCardio.distancia
      ).toFixed(1)}
      km

    </p>

  `;

}
// ========================================
// CARDIO
// ========================================

atualizarResumoCardio();
}


// ==========================================
// GRÁFICO DE PESO
// ==========================================

function criarGraficoPeso() {

  let canvas =
    document.getElementById(
      "graficoPeso"
    );


  if (!canvas) return;


  if (
    typeof Chart === "undefined"
  ) {

    return;

  }


  if (graficoPeso) {

    graficoPeso.destroy();

    graficoPeso = null;

  }


  let datas = [];

  let pesos = [];


  historicoPeso.forEach(
    function(registro) {

      datas.push(
        registro.data
      );


      pesos.push(
        Number(registro.peso)
      );

    }
  );


  graficoPeso =
    new Chart(
      canvas.getContext("2d"),
      {

        type: "line",

        data: {

          labels: datas,

          datasets: [

            {

              label:
                "Peso (kg)",

              data:
                pesos,

              tension:
                0.3,

              fill:
                false,

              borderWidth:
                3,

              pointRadius:
                5

            }

          ]

        },


        options: {

          responsive:
            true,

          maintainAspectRatio:
            false,

          scales: {

            y: {

              beginAtZero:
                false

            }

          }

        }

      }
    );

}


// ==========================================
// RESUMO DOS TREINOS
// ==========================================

function atualizarResumoTreinos() {

  if (!treinoEstaDisponivel()) {
    let resumoBloqueado = document.getElementById("resumoTreino");
    if (resumoBloqueado) resumoBloqueado.innerText = mensagemBloqueioTreino;
    return;
  }

  let resumoTreino =
    document.getElementById(
      "resumoTreino"
    );


  if (!resumoTreino) return;


  if (
    metasTreino.length === 0 &&
    historicoTreino.length === 0
  ) {

    resumoTreino.innerText =
      "Nenhuma meta ou treino cadastrado.";

    return;

  }


  let exercicios = {};


  // ========================================
  // PEGAR METAS
  // ========================================

  metasTreino.forEach(
    function(meta) {

      exercicios[
        meta.exercicio
      ] = {

        meta:
          Number(meta.meta),

        tipo:
          meta.tipo ||
          "repeticoes",

        melhor:
          null,

        ultimo:
          null

      };

    }
  );


  // ========================================
  // PEGAR TREINOS
  // ========================================

  historicoTreino.forEach(
    function(registro) {

      let nome =
        registro.exercicio;


      if (
        !exercicios[nome]
      ) {

        exercicios[nome] = {

          meta:
            null,

          tipo:
            "repeticoes",

          melhor:
            null,

          ultimo:
            null

        };

      }


      // ======================================
      // META DE PESO
      // ======================================

      if (
        exercicios[nome].tipo ===
        "peso"
      ) {
        let cargasRegistro = Array.isArray(registro.series)
          ? registro.series.map(serie => Number(serie.carga)).filter(carga => Number.isFinite(carga) && carga > 0)
          : (registro.carga !== undefined && registro.carga !== null && Number(registro.carga) > 0 ? [Number(registro.carga)] : []);
        if (cargasRegistro.length) {
          let melhorCarga = Math.max(...cargasRegistro);
          if (exercicios[nome].melhor === null || melhorCarga > exercicios[nome].melhor) exercicios[nome].melhor = melhorCarga;
          exercicios[nome].ultimo = cargasRegistro[cargasRegistro.length - 1];
        }

      }


      // ======================================
      // META DE REPETIÇÕES
      // ======================================

      else {
        let seriesRegistro = obterSeriesExecutadas(registro);
        let maiorSerie = seriesRegistro.length ? Math.max(...seriesRegistro.map(serie => serie.repeticoes)) : 0;


        if (
          exercicios[nome]
            .melhor === null ||
          maiorSerie >
            exercicios[nome]
              .melhor
        ) {

          exercicios[nome]
            .melhor =
            maiorSerie;

        }


        exercicios[nome]
          .ultimo =
          maiorSerie;

      }

    }
  );


  // ========================================
  // MONTAR CARTÕES
  // ========================================

  let texto = "";


  for (
    let nome in exercicios
  ) {

    let dados =
      exercicios[nome];


    let unidade =
      dados.tipo === "peso"
        ? "kg"
        : "reps";


    let mensagem = "";

    let progresso = 0;


    // Sem registro
    if (
      dados.melhor === null
    ) {

      mensagem =
        "🔵 Ainda não há registros. Vamos começar!";

    }


    // Sem meta
    else if (
      dados.meta === null
    ) {

      mensagem =
        "🎯 Cadastre uma meta para acompanhar sua evolução.";

    }


    // Com meta
    else {

      progresso =
        (
          dados.melhor /
          dados.meta
        ) * 100;


      if (
        progresso > 100
      ) {

        progresso = 100;

      }


      if (
        dados.melhor >=
        dados.meta
      ) {

        mensagem =
          "🟢 META ATINGIDA! 🎉";

      }

      else {

        let falta =
          dados.meta -
          dados.melhor;


        if (
          dados.tipo ===
          "peso"
        ) {

          mensagem =
            "🟡 Faltam " +
            falta.toFixed(1) +
            " kg para sua meta.";

        }

        else {

          mensagem =
            "🟡 Faltam " +
            falta +
            " repetições.";

        }

      }

    }


    texto += `

      <div class="treino-evolucao">

     <h3
  onclick="mostrarDetalhesTreino('${nome}')"
  style="cursor:pointer;">

  🏋️ ${nome} 👆

</h3>

        <div class="treino-numeros">

          <div>

            <span>
              🎯 META
            </span>

            <strong>

              ${
                dados.meta !== null
                  ? dados.meta +
                    " " +
                    unidade
                  : "—"
              }

            </strong>

          </div>


          <div>

            <span>
              🏆 MELHOR
            </span>

            <strong>

              ${
                dados.melhor !== null
                  ? dados.melhor +
                    " " +
                    unidade
                  : "—"
              }

            </strong>

          </div>


          <div>

            <span>
              📌 ÚLTIMO
            </span>

            <strong>

              ${
                dados.ultimo !== null
                  ? dados.ultimo +
                    " " +
                    unidade
                  : "—"
              }

            </strong>

          </div>

        </div>


        ${
          dados.meta !== null &&
          dados.melhor !== null

          ? `

            <div
              class="progresso-container">

              <div
                class="progresso-barra"
                style="width:${progresso}%">
              </div>

            </div>


            <p
              class="progresso-texto">

              ${progresso.toFixed(0)}%
              da meta

            </p>

          `

          : ""

        }


        <p>
          ${mensagem}
        </p>


      </div>

    `;

  }


  resumoTreino.innerHTML =
    texto;

}


// ==========================================
// RESUMO DO SONO
// ==========================================

function atualizarResumoSono() {

  let resumoSono =
    document.getElementById(
      "resumoSono"
    );


  if (!resumoSono) return;


  if (
    historicoSono.length === 0
  ) {

    resumoSono.innerText =
      "Ainda não há dados de sono.";

    return;

  }


  let totalMinutos = 0;


  historicoSono.forEach(
    function(registro) {

      totalMinutos +=
        Number(
          registro.minutos
        );

    }
  );


  let media =
    totalMinutos /
    historicoSono.length;


  let horasMedia =
    Math.floor(
      media / 60
    );


  let minutosMedia =
    Math.round(
      media % 60
    );


  resumoSono.innerHTML = `

    <p>
      <strong>
        Noites registradas:
      </strong>

      ${historicoSono.length}

    </p>


    <p>
      😴 Média de sono:
    </p>


    <p>

      <strong>
        ${horasMedia}h
        ${minutosMedia}min
      </strong>

    </p>

  `;

}


// ==========================================
// NAVEGAÇÃO
// ==========================================

function mostrarTela(nomeTela) {

  if (!confirmarSaidaEditorProgramacao(nomeTela)) return false;
  if (nomeTela === "execucaoTreino" && !execucaoTreinoAtual) return false;

  let telas =
    document.querySelectorAll(
      ".tela"
    );


  let menuInferior =
    document.querySelector(
      ".bottom-nav"
    );


  telas.forEach(
    function(tela) {

      tela.style.display =
        "none";

    }
  );


  let telaEscolhida =
    document.getElementById(
      nomeTela
    );


  if (telaEscolhida) {

    telaEscolhida.style.display =
      "block";

  }


  if (menuInferior) {

    menuInferior.style.display =
      nomeTela === "primeiroAcesso"
        ? "none"
        : "flex";

  }


  if (
    nomeTela === "evolucao"
  ) {

    atualizarEvolucao();

  }

  if (nomeTela === "meusTreinos") {
    mostrarProgramacaoSemanal();
  }

}


// ==========================================
// VOLTAR PARA INÍCIO
// ==========================================
// ==========================================
// VOLTAR PARA INÍCIO
// ==========================================

function voltarInicio() {

  mostrarTela("inicio");

}

// ==========================================
// DETALHES DO EXERCÍCIO
// ==========================================

function mostrarDetalhesTreino(nomeExercicio) {

  if (!treinoEstaDisponivel()) return;

  let registros =
    historicoTreino.filter(function(registro) {

      return registro.exercicio === nomeExercicio;

    });


  let detalhes =
    document.getElementById("detalhesTreino");


  if (!detalhes) return;


  if (registros.length === 0) {

    detalhes.innerHTML = `

      <div class="card">

        <h3>
          📈 ${nomeExercicio}
        </h3>

        <p>
          Ainda não existem registros
          para este exercício.
        </p>

      </div>

    `;

    return;

  }


  // ========================================
  // CALCULAR RESULTADOS
  // ========================================

  let primeiroResultado = null;

  let melhorResultado = 0;

  let resultadoAnterior = null;


  registros.forEach(function(registro) {
    let seriesRegistro = obterSeriesExecutadas(registro);
    let maiorSerie = seriesRegistro.length ? Math.max(...seriesRegistro.map(serie => serie.repeticoes)) : 0;


    if (primeiroResultado === null) {

      primeiroResultado =
        maiorSerie;

    }


    if (maiorSerie > melhorResultado) {

      melhorResultado =
        maiorSerie;

    }

  });


  let evolucao =
    melhorResultado -
    primeiroResultado;


  // ========================================
  // MONTAR HISTÓRICO
  // ========================================

  let linhas = "";


  registros.forEach(function(registro) {
    let seriesRegistro = obterSeriesExecutadas(registro);
    let maiorSerie = seriesRegistro.length ? Math.max(...seriesRegistro.map(serie => serie.repeticoes)) : 0;


    let carga =
      registro.carga !== undefined &&
      Number(registro.carga) > 0

        ? Number(registro.carga) + " kg"

        : "—";


    // ----------------------------------------
    // COMPARAÇÃO COM O TREINO ANTERIOR
    // ----------------------------------------

    let evolucaoTreino = "—";


    if (resultadoAnterior !== null) {

      let diferenca =
        maiorSerie -
        resultadoAnterior;


      if (diferenca > 0) {

        evolucaoTreino =
          "⬆️ +" +
          diferenca;

      }

      else if (diferenca < 0) {

        evolucaoTreino =
          "⬇️ " +
          diferenca;

      }

      else {

        evolucaoTreino =
          "➡️ 0";

      }

    }


    // ----------------------------------------
    // VERIFICAR RECORDE
    // ----------------------------------------

    let recorde = "";


    if (
      maiorSerie === melhorResultado &&
      registros.indexOf(registro) !== 0
    ) {

      recorde =
        " 🏆";

    }


    let nomeSessao = registro.nomeTreinoProgramado || "";
    let celulasSeries = Array.from({ length: Math.max(3, ...registros.map(item => obterSeriesExecutadas(item).length)) }, (_, indice) => {
      let serie = seriesRegistro[indice];
      if (!serie) return "<td>—</td>";
      let conteudo = Array.isArray(registro.series)
        ? `${serie.carga === null ? "" : `${serie.carga} kg · `}${serie.repeticoes}`
        : String(serie.repeticoes);
      return `<td>${conteudo}</td>`;
    }).join("");

    linhas += `
      <tr>
        <td>${registro.data || "—"}${nomeSessao ? `<br><small>${nomeSessao}</small>` : ""}</td>
        <td>${carga}</td>
        ${celulasSeries}
        <td><strong>${maiorSerie}</strong>${recorde}</td>
        <td>${evolucaoTreino}</td>
      </tr>
    `;


    resultadoAnterior =
      maiorSerie;

  });


  // ========================================
  // MOSTRAR NA TELA
  // ========================================

  detalhes.innerHTML = `

    <div class="card">

      <h3>
        📈 Histórico — ${nomeExercicio}
      </h3>


      <div style="overflow-x:auto;">

        <table>

          <tr>
            <th>Data / sessão</th>
            <th>Carga</th>
            ${Array.from({ length: Math.max(3, ...registros.map(registro => obterSeriesExecutadas(registro).length)) }, (_, indice) => `<th>S${indice + 1}</th>`).join("")}
            <th>Melhor</th>
            <th>Evolução</th>
          </tr>

          ${linhas}

        </table>

      </div>


      <div class="card">

        <p>

          📊 <strong>
            Primeiro resultado:
          </strong>

          ${primeiroResultado} reps

        </p>


        <p>

          🏆 <strong>
            Melhor resultado:
          </strong>

          ${melhorResultado} reps

        </p>


        <p>

          ${
            evolucao > 0

              ? "🟢 Evolução total: +" +
                evolucao +
                " repetições desde o primeiro registro!"

              : evolucao === 0

                ? "⚖️ Seu resultado está igual ao primeiro registro."

                : "🟡 Seu melhor resultado está " +
                  Math.abs(evolucao) +
                  " repetições abaixo do primeiro registro."

          }

        </p>

      </div>


      <button
        onclick="fecharDetalhesTreino()">

        ← Fechar histórico

      </button>

    </div>

  `;


  // Rolar até o histórico

  detalhes.scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}


// ==========================================
// FECHAR DETALHES DO EXERCÍCIO
// ==========================================

function fecharDetalhesTreino() {

  let detalhes =
    document.getElementById(
      "detalhesTreino"
    );


  if (!detalhes) return;


  detalhes.innerHTML = "";

}


// ==========================================
// ALIMENTAÇÃO
// ==========================================

let metaCaloriasDiaria =
  2000;


let refeicaoAtualAlimentacao =
  null;


let alimentosExtrasAlimentacao =
  [];


let caloriasRefeicaoAtual =
  0;


let sugestaoAtualAtiva =
  false;


let historicoAlimentacao =
  JSON.parse(
    localStorage.getItem("historicoAlimentacao")
  ) || {};


let historicoExtrasAlimentacao =
  JSON.parse(
    localStorage.getItem("historicoExtrasAlimentacao")
  ) || {};


let tiposRefeicaoAlimentacao = {

  cafeManha: {
    nome: "Café da manhã",
    icone: "☕"
  },

  almoco: {
    nome: "Almoço",
    icone: "🍛"
  },

  cafeTarde: {
    nome: "Café da tarde",
    icone: "☕"
  },

  jantar: {
    nome: "Jantar",
    icone: "🍽️"
  },

  ceia: {
    nome: "Ceia",
    icone: "🌙"
  }

};


let sugestoesAlimentacao = {

  cafeManha: [
    { nome: "Pão integral", quantidade: 2, unidade: "fatia" },
    { nome: "Ovo", quantidade: 2, unidade: "unidade" },
    { nome: "Banana", quantidade: 1, unidade: "unidade" },
    { nome: "Leite", quantidade: 200, unidade: "ml" }
  ],

  almoco: [
    { nome: "Arroz", quantidade: 100, unidade: "g" },
    { nome: "Feijão", quantidade: 100, unidade: "g" },
    { nome: "Frango grelhado", quantidade: 120, unidade: "g" },
    { nome: "Salada", quantidade: 80, unidade: "g" },
    { nome: "Batata cozida", quantidade: 100, unidade: "g" }
  ],

  cafeTarde: [
    { nome: "Iogurte natural", quantidade: 170, unidade: "g" },
    { nome: "Aveia", quantidade: 2, unidade: "colher" },
    { nome: "Maçã", quantidade: 1, unidade: "unidade" }
  ],

  jantar: [
    { nome: "Arroz", quantidade: 80, unidade: "g" },
    { nome: "Peixe grelhado", quantidade: 120, unidade: "g" },
    { nome: "Legumes cozidos", quantidade: 120, unidade: "g" },
    { nome: "Salada", quantidade: 80, unidade: "g" }
  ],

  ceia: [
    { nome: "Leite", quantidade: 200, unidade: "ml" },
    { nome: "Castanhas", quantidade: 20, unidade: "g" },
    { nome: "Banana", quantidade: 1, unidade: "unidade" }
  ]

};


let baseCaloriasAlimentos = {

  arroz: { g: 1.3, colher: 39 },
  feijao: { g: 0.77, concha: 115 },
  "frango grelhado": { g: 1.65 },
  salada: { g: 0.2 },
  "batata cozida": { g: 0.86 },
  "pao integral": { fatia: 70, g: 2.5 },
  ovo: { unidade: 78, g: 1.55 },
  banana: { unidade: 90, g: 0.89 },
  leite: { ml: 0.61, copo: 122 },
  "iogurte natural": { g: 0.63, copo: 110 },
  aveia: { colher: 55, g: 3.8 },
  maca: { unidade: 80, g: 0.52 },
  "peixe grelhado": { g: 1.3 },
  "legumes cozidos": { g: 0.45 },
  castanhas: { g: 6.0 },
  "carne bovina": { g: 2.5 },
  chocolate: { g: 5.4, unidade: 120 },
  cafe: { ml: 0.02, copo: 5 },
  biscoito: { g: 4.5, unidade: 45 },
  refrigerante: { ml: 0.42, copo: 84 }

};


let caloriasPadraoPorUnidade = {

  g: 1.2,
  ml: 0.6,
  unidade: 80,
  fatia: 70,
  colher: 35,
  concha: 90,
  copo: 120

};


function normalizarNomeAlimento(nome) {

  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

}


function escaparTexto(texto) {

  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}


function obterDataHojeAlimentacao() {

  return new Date().toLocaleDateString(
    "pt-BR"
  );

}


function formatarQuantidadeAlimento(alimento) {

  let unidade =
    alimento.unidade;


  if (
    unidade === "unidade" &&
    Number(alimento.quantidade) !== 1
  ) {

    unidade =
      "unidades";

  }


  return alimento.quantidade +
    " " +
    unidade;

}


function calcularCaloriasAlimento(alimento) {

  let nomeNormalizado =
    normalizarNomeAlimento(
      alimento.nome
    );


  let quantidade =
    Number(
      alimento.quantidade
    ) || 0;


  if (quantidade <= 0) {

    return 0;

  }


  let alimentoBase =
    baseCaloriasAlimentos[
      nomeNormalizado
    ];


  if (
    alimentoBase &&
    alimentoBase[alimento.unidade] !== undefined
  ) {

    return Math.round(
      quantidade *
      alimentoBase[alimento.unidade]
    );

  }


  let valorPadrao =
    caloriasPadraoPorUnidade[
      alimento.unidade
    ] || 80;


  return Math.round(
    quantidade *
    valorPadrao
  );

}


function obterAlimentosMarcadosSugestao() {

  let marcados =
    document.querySelectorAll(
      ".alimento-sugestao:checked"
    );


  let sugestao =
    sugestoesAlimentacao[
      refeicaoAtualAlimentacao
    ] || [];


  let alimentos = [];


  marcados.forEach(
    function(item) {

      let indice =
        Number(
          item.dataset.indice
        );


      if (sugestao[indice]) {

        alimentos.push(
          sugestao[indice]
        );

      }

    }
  );


  return alimentos;

}


function abrirSugestaoAlimentacao(tipoRefeicao) {

  iniciarRegistroAlimentacao(
    tipoRefeicao,
    true
  );

}


function abrirRegistroAlimentacao(tipoRefeicao) {

  iniciarRegistroAlimentacao(
    tipoRefeicao,
    false
  );

}


function iniciarRegistroAlimentacao(
  tipoRefeicao,
  usarSugestao
) {

  let dadosRefeicao =
    tiposRefeicaoAlimentacao[
      tipoRefeicao
    ];


  if (!dadosRefeicao) return;


  refeicaoAtualAlimentacao =
    tipoRefeicao;

  sugestaoAtualAtiva =
    usarSugestao;

  alimentosExtrasAlimentacao =
    [];

  caloriasRefeicaoAtual =
    0;


  let tituloRegistro =
    document.getElementById(
      "tituloRegistroAlimentacao"
    );

  let tituloSugestao =
    document.getElementById(
      "tituloSugestaoAlimentacao"
    );

  let listaSugestao =
    document.getElementById(
      "listaSugestaoAlimentacao"
    );

  let calorias =
    document.getElementById(
      "caloriasRefeicao"
    );


  if (tituloRegistro) {

    tituloRegistro.innerText =
      dadosRefeicao.icone +
      " " +
      dadosRefeicao.nome;

  }


  if (tituloSugestao) {

    tituloSugestao.innerText =
      usarSugestao
        ? "Sugestão alimentar"
        : "Alimentos consumidos";

  }


  if (listaSugestao) {

    if (usarSugestao) {

      let sugestao =
        sugestoesAlimentacao[
          tipoRefeicao
        ] || [];


      listaSugestao.innerHTML =
        sugestao
          .map(function(alimento, indice) {

            return `

              <div class="alimento-opcao">

                <input
                  type="checkbox"
                  class="alimento-sugestao"
                  id="alimentoSugestao${indice}"
                  data-indice="${indice}"
                  onchange="calcularCaloriasRefeicao()">

                <label for="alimentoSugestao${indice}">
                  ${escaparTexto(alimento.nome)}
                  —
                  ${escaparTexto(formatarQuantidadeAlimento(alimento))}
                </label>

              </div>

            `;

          })
          .join("");

    }

    else {

      listaSugestao.innerHTML =
        "<p>Adicione abaixo os alimentos que você consumiu nesta refeição.</p>";

    }

  }


  if (calorias) {

    calorias.innerText =
      "🔥 Calorias estimadas da refeição: —";

  }


  atualizarListaAlimentosExtras();

  mostrarTela(
    "alimentacaoRegistrar"
  );

}


function adicionarAlimentoExtra() {

  let campoNome =
    document.getElementById(
      "alimentoExtraNome"
    );

  let campoQuantidade =
    document.getElementById(
      "alimentoExtraQuantidade"
    );

  let campoUnidade =
    document.getElementById(
      "alimentoExtraUnidade"
    );


  if (
    !campoNome ||
    !campoQuantidade ||
    !campoUnidade
  ) {

    return;

  }


  let nome =
    campoNome.value.trim();

  let quantidade =
    Number(
      campoQuantidade.value
    );

  let unidade =
    campoUnidade.value;


  if (nome === "") {

    alert(
      "Informe o nome do alimento!"
    );

    return;

  }


  if (
    !quantidade ||
    quantidade <= 0
  ) {

    alert(
      "Informe a quantidade consumida!"
    );

    return;

  }


  alimentosExtrasAlimentacao.push({

    nome: nome,
    quantidade: quantidade,
    unidade: unidade

  });


  campoNome.value = "";
  campoQuantidade.value = "";
  campoUnidade.value = "g";

  atualizarListaAlimentosExtras();
  calcularCaloriasRefeicao();

}


function atualizarListaAlimentosExtras() {

  let lista =
    document.getElementById(
      "listaAlimentosExtras"
    );


  if (!lista) return;


  if (
    alimentosExtrasAlimentacao.length === 0
  ) {

    lista.innerHTML = "";

    return;

  }


  lista.innerHTML =
    alimentosExtrasAlimentacao
      .map(function(alimento) {

        return `

          <div class="alimento-extra-item">

            <span>
              ${escaparTexto(alimento.nome)}
              —
              ${escaparTexto(formatarQuantidadeAlimento(alimento))}
            </span>

            <strong>
              ${calcularCaloriasAlimento(alimento)}
              kcal
            </strong>

          </div>

        `;

      })
      .join("");

}


function calcularCaloriasRefeicao() {

  let alimentos =
    obterAlimentosMarcadosSugestao()
      .concat(
        alimentosExtrasAlimentacao
      );


  let total =
    alimentos.reduce(
      function(soma, alimento) {

        return soma +
          calcularCaloriasAlimento(
            alimento
          );

      },
      0
    );


  caloriasRefeicaoAtual =
    total;


  let calorias =
    document.getElementById(
      "caloriasRefeicao"
    );


  if (calorias) {

    calorias.innerText =
      "🔥 Calorias estimadas da refeição: " +
      total +
      " kcal";

  }


  return {
    alimentos: alimentos,
    calorias: total
  };

}


function salvarRefeicao() {

  if (!refeicaoAtualAlimentacao) {

    alert(
      "Escolha uma refeição primeiro!"
    );

    return;

  }


  let resultado =
    calcularCaloriasRefeicao();


  if (
    resultado.alimentos.length === 0
  ) {

    alert(
      "Marque ou adicione pelo menos um alimento!"
    );

    return;

  }


  let data =
    obterDataHojeAlimentacao();


  if (!historicoAlimentacao[data]) {

    historicoAlimentacao[data] = [];

  }


  let dadosRefeicao =
    tiposRefeicaoAlimentacao[
      refeicaoAtualAlimentacao
    ];


  historicoAlimentacao[data].push({

    data: data,
    tipo: refeicaoAtualAlimentacao,
    nome: dadosRefeicao.nome,
    alimentos: resultado.alimentos,
    calorias: resultado.calorias,
    origem: sugestaoAtualAtiva
      ? "sugestao"
      : "manual"

  });


  localStorage.setItem(
    "historicoAlimentacao",
    JSON.stringify(
      historicoAlimentacao
    )
  );


  alert(
    "Refeição salva com sucesso!"
  );


  abrirCaloriasDoDia();

}


function abrirCaloriasDoDia() {

  atualizarResumoCaloriasDia();

  mostrarTela(
    "alimentacaoCaloriasDia"
  );

}


function abrirRegistroExtra() {

  let campoNome =
    document.getElementById(
      "extraNome"
    );

  let campoQuantidade =
    document.getElementById(
      "extraQuantidade"
    );

  let campoUnidade =
    document.getElementById(
      "extraUnidade"
    );

  let calorias =
    document.getElementById(
      "caloriasExtra"
    );


  if (campoNome) {

    campoNome.value = "";

  }


  if (campoQuantidade) {

    campoQuantidade.value = "";

  }


  if (campoUnidade) {

    campoUnidade.value = "g";

  }


  if (calorias) {

    calorias.innerText =
      "🔥 Calorias estimadas: —";

  }


  mostrarTela(
    "alimentacaoExtra"
  );

}


function obterDadosExtraAlimentacao() {

  let campoNome =
    document.getElementById(
      "extraNome"
    );

  let campoQuantidade =
    document.getElementById(
      "extraQuantidade"
    );

  let campoUnidade =
    document.getElementById(
      "extraUnidade"
    );


  if (
    !campoNome ||
    !campoQuantidade ||
    !campoUnidade
  ) {

    return null;

  }


  return {

    nome: campoNome.value.trim(),
    quantidade: Number(
      campoQuantidade.value
    ),
    unidade: campoUnidade.value

  };

}


function calcularCaloriasExtra() {

  let extra =
    obterDadosExtraAlimentacao();

  let calorias =
    document.getElementById(
      "caloriasExtra"
    );


  if (!extra) return 0;


  if (
    extra.nome === "" ||
    !extra.quantidade ||
    extra.quantidade <= 0
  ) {

    if (calorias) {

      calorias.innerText =
        "🔥 Calorias estimadas: —";

    }

    return 0;

  }


  let total =
    calcularCaloriasAlimento(
      extra
    );


  if (calorias) {

    calorias.innerText =
      "🔥 Calorias estimadas: " +
      total +
      " kcal";

  }


  return total;

}


function salvarExtraAlimentacao() {

  let extra =
    obterDadosExtraAlimentacao();


  if (!extra) return;


  if (extra.nome === "") {

    alert(
      "Informe o alimento consumido!"
    );

    return;

  }


  if (
    !extra.quantidade ||
    extra.quantidade <= 0
  ) {

    alert(
      "Informe a quantidade consumida!"
    );

    return;

  }


  let calorias =
    calcularCaloriasExtra();

  let data =
    obterDataHojeAlimentacao();


  if (!historicoExtrasAlimentacao[data]) {

    historicoExtrasAlimentacao[data] = [];

  }


  historicoExtrasAlimentacao[data].push({

    data: data,
    tipo: "extra",
    nome: extra.nome,
    quantidade: extra.quantidade,
    unidade: extra.unidade,
    calorias: calorias

  });


  localStorage.setItem(
    "historicoExtrasAlimentacao",
    JSON.stringify(
      historicoExtrasAlimentacao
    )
  );


  alert(
    "Extra registrado com sucesso!"
  );


  abrirCaloriasDoDia();

}


function atualizarResumoCaloriasDia() {

  let resumo =
    document.getElementById(
      "resumoCaloriasDia"
    );

  let barra =
    document.getElementById(
      "barraCaloriasDia"
    );

  let textoProgresso =
    document.getElementById(
      "textoProgressoCalorias"
    );


  if (!resumo) return;


  let data =
    obterDataHojeAlimentacao();

  let registrosDoDia =
    historicoAlimentacao[data] || [];

  let extrasDoDia =
    historicoExtrasAlimentacao[data] || [];

  let totalRefeicoes = 0;

  let totalExtras = 0;

  let totalConsumido = 0;

  let linhas = "";

  let linhasExtras = "";


  Object.keys(
    tiposRefeicaoAlimentacao
  ).forEach(function(tipo) {

    let dadosRefeicao =
      tiposRefeicaoAlimentacao[
        tipo
      ];

    let totalRefeicao = 0;


    registrosDoDia.forEach(
      function(registro) {

        if (registro.tipo === tipo) {

          totalRefeicao +=
            Number(
              registro.calorias
            ) || 0;

        }

      }
    );


    totalRefeicoes +=
      totalRefeicao;


    linhas += `

      <p>
        ${dadosRefeicao.icone}
        <strong>
          ${dadosRefeicao.nome}
        </strong>
        —
        ${
          totalRefeicao > 0
            ? totalRefeicao + " kcal"
            : "não registrado"
        }
      </p>

    `;

  });


  extrasDoDia.forEach(
    function(extra) {

      let caloriasExtra =
        Number(
          extra.calorias
        ) || 0;


      totalExtras +=
        caloriasExtra;


      linhasExtras += `

        <p>
          🍫 <strong>Extra:</strong>
          ${escaparTexto(extra.nome)}
          —
          ${caloriasExtra}
          kcal
        </p>

      `;

    }
  );


  if (linhasExtras === "") {

    linhasExtras = `

      <p>
        🍫 <strong>Extras</strong>
        —
        não registrado
      </p>

    `;

  }


  totalConsumido =
    totalRefeicoes +
    totalExtras;


  let restante =
    metaCaloriasDiaria -
    totalConsumido;

  let progresso =
    (
      totalConsumido /
      metaCaloriasDiaria
    ) * 100;


  if (progresso > 100) {

    progresso = 100;

  }


  resumo.innerHTML = `

    <p>
      📅 <strong>Hoje</strong>
    </p>

    ${linhas}

    ${linhasExtras}

    <hr>

    <p>
      🍽️ <strong>Calorias das refeições:</strong>
      ${totalRefeicoes.toLocaleString("pt-BR")}
      kcal
    </p>

    <p>
      🍫 <strong>Calorias dos extras:</strong>
      ${totalExtras.toLocaleString("pt-BR")}
      kcal
    </p>

    <p>
      🔥 <strong>Total consumido:</strong>
      ${totalConsumido.toLocaleString("pt-BR")}
      kcal
    </p>

    <p>
      🎯 <strong>Meta diária:</strong>
      ${metaCaloriasDiaria.toLocaleString("pt-BR")}
      kcal
    </p>

    <p>
      🔥 <strong>Restante:</strong>
      ${Math.max(restante, 0).toLocaleString("pt-BR")}
      kcal
    </p>

  `;


  if (barra) {

    barra.style.width =
      progresso + "%";

  }


  if (textoProgresso) {

    textoProgresso.innerText =
      progresso.toFixed(0) +
      "% da meta diária";

  }

}
// ==========================================
// CÁLCULO AUTOMÁTICO DE CALORIAS DO CARDIO
// ==========================================

// Histórico de cardio
let historicoCardio =
  JSON.parse(
    localStorage.getItem("historicoCardio")
  ) || [];


// ==========================================
// CALCULAR CALORIAS DO CARDIO
// ==========================================

function calcularCaloriasCardio() {

  let tipoElemento =
    document.getElementById("tipoCardio");

  let tempoElemento =
    document.getElementById("tempoCardio");

  let distanciaElemento =
    document.getElementById("distanciaCardio");

  let resultado =
    document.getElementById(
      "caloriasEstimadasCardio"
    );


  if (
    !tipoElemento ||
    !tempoElemento ||
    !distanciaElemento ||
    !resultado
  ) {

    return;

  }


  let tipo =
    tipoElemento.value;

  let tempo =
    Number(
      tempoElemento.value
    );

  let distancia =
    Number(
      distanciaElemento.value
    );


  if (!tempo || tempo <= 0) {

    resultado.innerText =
      "🔥 Calorias estimadas: —";

    return;

  }


  // ========================================
  // PEGAR O PESO MAIS RECENTE
  // ========================================

  let pesoAtual = 0;


  if (historicoPeso.length > 0) {

    pesoAtual =
      Number(
        historicoPeso[
          historicoPeso.length - 1
        ].peso
      );

  }


  if (!pesoAtual || pesoAtual <= 0) {

    resultado.innerText =
      "⚠️ Cadastre seu peso primeiro.";

    return;

  }


  // ========================================
  // DEFINIR MET
  // ========================================

  let met = 3.5;


  if (
    tipo === "Caminhada" &&
    distancia > 0
  ) {

    // Velocidade em km/h
    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 3) {

      met = 2.5;

    }

    else if (velocidade < 4) {

      met = 3.0;

    }

    else if (velocidade < 5) {

      met = 3.5;

    }

    else if (velocidade < 6.5) {

      met = 4.3;

    }

    else {

      met = 5.0;

    }

  }

  else if (
    tipo === "Corrida" &&
    distancia > 0
  ) {

    // Corrida: a velocidade influencia
    // diretamente a estimativa.

    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 8) {

      met = 7.0;

    }

    else if (velocidade < 10) {

      met = 8.3;

    }

    else if (velocidade < 12) {

      met = 9.8;

    }

    else if (velocidade < 14) {

      met = 11.0;

    }

    else {

      met = 12.5;

    }

  }

  else if (
    tipo === "Bicicleta" &&
    distancia > 0
  ) {

    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 16) {

      met = 4.0;

    }

    else if (velocidade < 20) {

      met = 6.0;

    }

    else if (velocidade < 25) {

      met = 8.0;

    }

    else {

      met = 10.0;

    }

  }

  else if (tipo === "Elíptico") {

    met = 5.0;

  }

  else {

    met = 4.0;

  }


  // ========================================
  // CALCULAR
  // ========================================

  let calorias =
    (
      met *
      3.5 *
      pesoAtual /
      200
    ) *
    tempo;


  calorias =
    Math.round(calorias);


  resultado.innerText =
    "🔥 Calorias estimadas: " +
    calorias +
    " kcal";

}


// ==========================================
// REGISTRAR CARDIO
// ==========================================

function registrarCardio() {

  let tipoElemento =
    document.getElementById("tipoCardio");

  let tempoElemento =
    document.getElementById("tempoCardio");

  let distanciaElemento =
    document.getElementById("distanciaCardio");


  if (
    !tipoElemento ||
    !tempoElemento ||
    !distanciaElemento
  ) {

    return;

  }


  let tipo =
    tipoElemento.value;

  let tempo =
    Number(
      tempoElemento.value
    );

  let distancia =
    Number(
      distanciaElemento.value
    );


  if (!tempo || tempo <= 0) {

    alert(
      "Informe o tempo do cardio!"
    );

    return;

  }


  if (!distancia || distancia <= 0) {

    alert(
      "Informe a distância!"
    );

    return;

  }


  // Calcula novamente antes de salvar
  calcularCaloriasCardio();


  let pesoAtual = 0;


  if (historicoPeso.length > 0) {

    pesoAtual =
      Number(
        historicoPeso[
          historicoPeso.length - 1
        ].peso
      );

  }


  if (!pesoAtual || pesoAtual <= 0) {

    alert(
      "Cadastre seu peso primeiro!"
    );

    return;

  }


  // ========================================
  // CALCULAR CALORIAS PARA SALVAR
  // ========================================

  let met = 3.5;


  if (
    tipo === "Caminhada"
  ) {

    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 3) {

      met = 2.5;

    }

    else if (velocidade < 4) {

      met = 3.0;

    }

    else if (velocidade < 5) {

      met = 3.5;

    }

    else if (velocidade < 6.5) {

      met = 4.3;

    }

    else {

      met = 5.0;

    }

  }

  else if (
    tipo === "Corrida"
  ) {

    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 8) {

      met = 7.0;

    }

    else if (velocidade < 10) {

      met = 8.3;

    }

    else if (velocidade < 12) {

      met = 9.8;

    }

    else if (velocidade < 14) {

      met = 11.0;

    }

    else {

      met = 12.5;

    }

  }

  else if (
    tipo === "Bicicleta"
  ) {

    let velocidade =
      distancia /
      (tempo / 60);


    if (velocidade < 16) {

      met = 4.0;

    }

    else if (velocidade < 20) {

      met = 6.0;

    }

    else if (velocidade < 25) {

      met = 8.0;

    }

    else {

      met = 10.0;

    }

  }

  else if (
    tipo === "Elíptico"
  ) {

    met = 5.0;

  }

  else {

    met = 4.0;

  }


  let calorias =
    (
      met *
      3.5 *
      pesoAtual /
      200
    ) *
    tempo;


  calorias =
    Math.round(calorias);


  // ========================================
  // SALVAR
  // ========================================

  let data =
    new Date().toLocaleDateString(
      "pt-BR"
    );


  historicoCardio.push({

    data: data,

    tipo: tipo,

    tempo: tempo,

    distancia: distancia,

    calorias: calorias

  });


  localStorage.setItem(
    "historicoCardio",
    JSON.stringify(
      historicoCardio
    )
  );


  mostrarHistoricoCardio();


  // ========================================
  // LIMPAR CAMPOS
  // ========================================

  tempoElemento.value = "";

  distanciaElemento.value = "";


  let resultado =
    document.getElementById(
      "caloriasEstimadasCardio"
    );


  if (resultado) {

    resultado.innerText =
      "🔥 Calorias estimadas: —";

  }


  alert(
    "Cardio salvo com sucesso! 🚶"
  );

}


// ==========================================
// MOSTRAR HISTÓRICO DE CARDIO
// ==========================================

function mostrarHistoricoCardio() {

  let tabela =
    document.getElementById(
      "historicoCardio"
    );


  if (!tabela) return;


  tabela.innerHTML = `

    <tr>

      <th>Data</th>

      <th>Atividade</th>

      <th>Tempo</th>

      <th>Distância</th>

      <th>Calorias</th>

    </tr>

  `;


  historicoCardio.forEach(
    function(registro) {

      let linha =
        tabela.insertRow(-1);


      linha.insertCell(0).innerText =
        registro.data;


      linha.insertCell(1).innerText =
        registro.tipo;


      linha.insertCell(2).innerText =
        registro.tempo +
        " min";


      linha.insertCell(3).innerText =
        Number(
          registro.distancia
        ).toFixed(1) +
        " km";


      linha.insertCell(4).innerText =
        registro.calorias +
        " kcal";

    }
  );

}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

document.addEventListener(
  "DOMContentLoaded",
  function() {

    let migracaoTreinoConcluida = migrarEstruturaDadosTreino();
    if (!migracaoTreinoConcluida) {
      bloquearModuloTreino("A migração do Treino não foi concluída. O módulo está bloqueado por um problema de integridade; use a recuperação pelo backup.");
    }

    atualizarSaudacaoUsuario();

    atualizarPesoAtual();

    mostrarHistorico();

    mostrarHistoricoTreino();

    mostrarHistoricoSono();

    mostrarMetas();

    inicializarGruposTreino();

    inicializarProgramacaoSemanal();

    inicializarExecucaoTreino();

    mostrarProgramacaoSemanal();

    atualizarListaExercicios();

    atualizarEvolucao();
mostrarHistoricoCardio();
atualizarResumoCaloriasDia();

if (usuarioNome.trim() === "") {

  mostrarTela("primeiroAcesso");

}

else {

  mostrarTela("inicio");

}

    // Começar na tela inicial

    

  }
);
