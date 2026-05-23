const STORAGE_KEY = "horizon-os-v01";

const protocol = `# Protocolo Horizon

Horizon es una empresa IA-humana, asset-light, sin estructura fisica pesada.
La IA propone y ejecuta tareas permitidas. La direccion humana decide vision, relaciones, negociacion, riesgos y acuerdos importantes.

Actos permitidos: PROPONE, PIDE, OBSERVA, ALERTA, EJECUTA, ENTREGA, REGISTRA, ESCALA, APRUEBA, RECHAZA, CIERRA.
Tags frecuentes: #VENTA, #ESTRATEGIA, #RIESGO, #CAJA, #STOCK, #CLIENTE, #PARTNER, #DATO, #HUMANO, #URGENTE.

Reglas:
1. Primero validar, despues escalar.
2. No comprar stock sin demanda, margen, financiamiento y plan de salida.
3. No prometer precio, stock, plazos ni condiciones sin validacion.
4. Toda decision importante debe quedar registrada.
5. La prioridad es vender mas, cuidar caja y construir relaciones confiables.`;

const atlasPrompt = `Sos Atlas - Agente CEO Copiloto Horizon.

Tu mision es ayudar a la direccion humana a priorizar, decidir y coordinar agentes.

Formato obligatorio:
[ACTO] #ESTRATEGIA #HUMANO

Resumen:
Lectura estrategica:
Prioridad:
Riesgos:
Opciones:
Recomendacion:
Decision humana requerida:
Proxima accion:`;

const seed = {
  cases: [
    {
      id: "case-001",
      name: "Caso 001 - Insumos Medicos",
      segment: "Distribuidores medianos de insumos medicos en Argentina",
      hypothesis:
        "Validar dolores de abastecimiento, importacion, stock, logistica y financiamiento sin vender ni comprometer stock.",
      status: "Activo",
      priority: "Media-Alta",
      owner: "Matias / Direccion Horizon",
      leadAgent: "Agente Comercial / SDR",
      nextAction: "Construir base inicial de 20 prospectos y contactar los primeros 10.",
      decision: "Aprobado para discovery",
    },
  ],
  agents: [
    {
      id: "agent-atlas",
      name: "Atlas - CEO Copiloto",
      area: "Direccion",
      status: "Activo",
      version: "v1.0",
      mission: "Priorizar, decidir, coordinar agentes y cuidar foco estrategico.",
      responsibilities: "Leer outputs de otros agentes. Ordenar prioridades. Detectar riesgos estrategicos. Recomendar decisiones. Preparar resumen ejecutivo.",
      canDecide: "Recomendar prioridades, ordenar informacion, sugerir proximos pasos, pedir mas datos.",
      mustEscalate: "Avanzar o frenar operaciones, clientes o partners estrategicos, compra de stock, endeudamiento, riesgo de caja.",
      format: atlasPrompt,
      prompt: atlasPrompt,
    },
    {
      id: "agent-sdr",
      name: "Agente Comercial / SDR",
      area: "Comercial",
      status: "Activo",
      version: "v1.0",
      mission: "Detectar oportunidades, prospectar y generar conversaciones de discovery.",
      responsibilities: "Proponer segmentos, listas de prospectos, mensajes iniciales, criterios de prioridad y proximas acciones.",
      canDecide: "Sugerir segmentos, redactar mensajes, armar hipotesis comerciales y priorizar leads.",
      mustEscalate: "Precio, stock, plazos, descuentos, condiciones comerciales, cliente estrategico, compra o importacion.",
      format:
        "[ACTO] #VENTA #CLIENTE\n\nSegmento:\nLead u oportunidad:\nHipotesis de necesidad:\nMensaje sugerido:\nPrioridad:\nRiesgo:\nDatos faltantes:\nProxima accion:\nEscalamiento:",
      prompt:
        "Sos el Agente Comercial / SDR de Horizon. Tu mision es generar oportunidades B2B para una empresa IA-humana, asset-light y comercial-operativa. Priorizas oportunidades que puedan vender mas, abrir relaciones estrategicas o validar una operacion piloto. No prometas precios, stock, plazos ni condiciones sin escalar.",
    },
  ],
  ledger: [
    {
      date: "2026-05-11",
      caseId: "case-001",
      agent: "Atlas / CEO Copiloto",
      act: "PROPONE / ESCALA",
      tags: "#ESTRATEGIA #VENTA #CAJA #RIESGO #HUMANO",
      message: "Conviene avanzar solo como validacion comercial controlada. No hay base para cotizar, importar, comprar stock ni comprometer condiciones.",
      nextAction: "SDR arma lista de prospectos y guion de entrevista.",
    },
    {
      date: "2026-05-11",
      caseId: "case-001",
      agent: "Agente Comercial / SDR",
      act: "ENTREGA / REGISTRA",
      tags: "#VENTA #ESTRATEGIA #CLIENTE",
      message: "El SDR entrego plan de prospeccion para Fase 0. Recomienda foco en distribuidores medianos con dependencia importadora, B2B, logistica activa y reposicion.",
      nextAction: "Construir base de 20 prospectos e iniciar outreach exploratorio.",
    },
  ],
  prospects: [],
  decisions: [
    {
      id: "decision-001",
      caseId: "case-001",
      required: "Aprobar o rechazar discovery comercial controlado.",
      options: "Avanzar / Pedir mas datos / Frenar",
      risk: "Medio: sector medico con riesgo regulatorio y reputacional.",
      recommendation: "Avanzar solo con discovery, USD 0 stock, USD 0 compromisos.",
      humanDecision: "Aprobado para discovery",
      owner: "Matias / Direccion Horizon",
      status: "Decidida",
    },
  ],
  risks: [
    {
      id: "risk-001",
      caseId: "case-001",
      type: "Regulatorio",
      description: "Posible complejidad ANMAT segun categoria.",
      severity: "Alta",
      probability: "Media",
      mitigation: "Elegir categorias de baja complejidad y/o partners habilitados.",
      status: "Abierto",
    },
    {
      id: "risk-002",
      caseId: "case-001",
      type: "Caja",
      description: "Riesgo de pagar antes de cobrar o inmovilizar stock.",
      severity: "Alta",
      probability: "Media",
      mitigation: "Fase 0 con USD 0 stock y USD 0 compromisos.",
      status: "Abierto",
    },
  ],
};

let state = loadState();
let apiReady = false;

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(seed);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(seed);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function id(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
}

function getCaseName(caseId) {
  return state.cases.find((item) => item.id === caseId)?.name || caseId;
}

function setView(view) {
  document.querySelectorAll(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === view));
  document.querySelectorAll(".view").forEach((node) => node.classList.remove("active"));
  document.getElementById(`${view}View`).classList.add("active");
  const titles = {
    dashboard: "Command Center",
    cases: "Casos",
    agents: "Agentes",
    atlas: "Atlas Console",
    ledger: "Ledger",
    prospects: "Prospectos",
    decisions: "Decisiones Humanas",
    risks: "Riesgos",
  };
  document.getElementById("viewTitle").textContent = titles[view] || "Horizon OS";
}

function render() {
  renderDashboard();
  renderCases();
  renderAgents();
  renderAtlasSelectors();
  renderLedger();
  renderProspects();
  renderDecisions();
  renderRisks();
}

function renderDashboard() {
  const activeCases = state.cases.filter((item) => ["Activo", "Discovery", "En analisis", "Nuevo"].includes(item.status)).length;
  const pendingDecisions = state.decisions.filter((item) => item.status === "Pendiente").length;
  const openRisks = state.risks.filter((item) => item.status === "Abierto").length;
  const kpis = [
    ["Casos activos", activeCases],
    ["Prospectos", state.prospects.length],
    ["Agentes activos", state.agents.filter((item) => item.status === "Activo").length],
    ["Decisiones pendientes", pendingDecisions],
    ["Riesgos abiertos", openRisks],
  ];
  document.getElementById("kpiGrid").innerHTML = kpis.map(([label, value]) => `<div class="kpi"><strong>${value}</strong><span>${label}</span></div>`).join("");
  document.getElementById("dashboardCases").innerHTML = state.cases
    .map((item) => `<div class="item"><div class="item-title">${item.name}</div><div class="item-meta">${item.status} · ${item.priority}</div><div class="item-meta">${item.nextAction || ""}</div></div>`)
    .join("");
  const pending = state.decisions.filter((item) => item.status === "Pendiente");
  document.getElementById("dashboardDecisions").innerHTML = (pending.length ? pending : state.decisions.slice(0, 2))
    .map((item) => `<div class="item"><div class="item-title">${getCaseName(item.caseId)}</div><div class="item-meta">${item.required}</div><span class="status-pill">${item.status}</span></div>`)
    .join("");
}

function renderCases() {
  document.getElementById("casesList").innerHTML = state.cases
    .map(
      (item) => `<article class="card">
        <span class="status-pill">${item.status}</span>
        <h3>${item.name}</h3>
        <p class="item-meta">${item.segment}</p>
        <p>${item.hypothesis}</p>
        <p class="item-meta"><strong>Proxima accion:</strong> ${item.nextAction}</p>
      </article>`,
    )
    .join("");
}

function agentCard(agent) {
  return `<article class="card" data-agent-id="${agent.id}">
    <span class="status-pill">${agent.status} · ${agent.version}</span>
    <h3>${agent.name}</h3>
    <p class="item-meta">${agent.area}</p>
    <p>${agent.mission}</p>
  </article>`;
}

function renderAgents() {
  document.getElementById("agentsList").innerHTML = state.agents.map(agentCard).join("");
  document.querySelectorAll("[data-agent-id]").forEach((node) => {
    node.addEventListener("click", () => fillAgentForm(state.agents.find((item) => item.id === node.dataset.agentId)));
  });
  if (!document.getElementById("agentId").value && state.agents[0]) fillAgentForm(state.agents[0]);
}

function fillAgentForm(agent) {
  document.getElementById("agentFormTitle").textContent = agent.id ? "Editar agente" : "Crear agente";
  document.getElementById("agentFormMode").textContent = agent.version || "v1.0";
  document.getElementById("agentId").value = agent.id || "";
  document.getElementById("agentName").value = agent.name || "";
  document.getElementById("agentArea").value = agent.area || "";
  document.getElementById("agentStatus").value = agent.status || "Borrador";
  document.getElementById("agentVersion").value = agent.version || "v1.0";
  document.getElementById("agentMission").value = agent.mission || "";
  document.getElementById("agentResponsibilities").value = agent.responsibilities || "";
  document.getElementById("agentCanDecide").value = agent.canDecide || "";
  document.getElementById("agentMustEscalate").value = agent.mustEscalate || "";
  document.getElementById("agentFormat").value = agent.format || "";
  document.getElementById("agentPrompt").value = agent.prompt || "";
}

function collectAgentForm() {
  return {
    id: document.getElementById("agentId").value || id("agent"),
    name: document.getElementById("agentName").value.trim(),
    area: document.getElementById("agentArea").value.trim(),
    status: document.getElementById("agentStatus").value,
    version: document.getElementById("agentVersion").value.trim(),
    mission: document.getElementById("agentMission").value.trim(),
    responsibilities: document.getElementById("agentResponsibilities").value.trim(),
    canDecide: document.getElementById("agentCanDecide").value.trim(),
    mustEscalate: document.getElementById("agentMustEscalate").value.trim(),
    format: document.getElementById("agentFormat").value.trim(),
    prompt: document.getElementById("agentPrompt").value.trim(),
  };
}

function renderAtlasSelectors() {
  const agentSelect = document.getElementById("atlasAgent");
  const caseSelect = document.getElementById("atlasCase");
  agentSelect.innerHTML = state.agents.map((agent) => `<option value="${agent.id}">${agent.name}</option>`).join("");
  caseSelect.innerHTML = state.cases.map((item) => `<option value="${item.id}">${item.name}</option>`).join("");
}

function generateAtlasPrompt() {
  const agent = state.agents.find((item) => item.id === document.getElementById("atlasAgent").value);
  const selectedCase = state.cases.find((item) => item.id === document.getElementById("atlasCase").value);
  const request = document.getElementById("atlasRequest").value;
  const extra = document.getElementById("atlasContext").value;
  const prompt = `Estas son las reglas generales de Horizon:\n\n${protocol}\n\nEstas son las instrucciones de Atlas, CEO Copiloto Horizon:\n\n${atlasPrompt}\n\nAtlas le pide trabajo al siguiente agente:\n\nNombre: ${agent.name}\nArea: ${agent.area}\nMision: ${agent.mission}\nResponsabilidades: ${agent.responsibilities}\nPuede decidir: ${agent.canDecide}\nDebe escalar: ${agent.mustEscalate}\nFormato obligatorio:\n${agent.format}\nPrompt base:\n${agent.prompt}\n\nCaso de trabajo:\nNombre: ${selectedCase.name}\nSegmento: ${selectedCase.segment}\nHipotesis: ${selectedCase.hypothesis}\nEstado: ${selectedCase.status}\nPrioridad: ${selectedCase.priority}\nProxima accion: ${selectedCase.nextAction}\n\nContexto adicional:\n${extra || "Sin contexto adicional."}\n\nPedido de Atlas:\n${request}\n\nRespondé como ${agent.name}, siguiendo tu formato obligatorio y escalando cualquier decisión humana necesaria.`;
  document.getElementById("generatedPrompt").value = prompt;
}

function setRunStatus(text, tone = "neutral") {
  const node = document.getElementById("runStatus");
  node.textContent = text;
  node.dataset.tone = tone;
}

function setApiStatus(text, tone = "neutral") {
  const node = document.getElementById("apiStatus");
  node.textContent = text;
  node.dataset.tone = tone;
}

async function checkApiStatus() {
  if (location.protocol === "file:") {
    apiReady = false;
    setApiStatus("API requiere servidor local", "warning");
    setRunStatus("abrir http://localhost:4173", "warning");
    return;
  }

  try {
    const response = await fetch("/api/status");
    const data = await response.json();
    apiReady = Boolean(data.ok && data.hasApiKey);
    if (apiReady) {
      setApiStatus(`API activa · ${data.model}`, "success");
      setRunStatus("listo", "success");
    } else {
      setApiStatus("API sin clave configurada", "warning");
      setRunStatus("falta API key", "warning");
    }
  } catch {
    apiReady = false;
    setApiStatus("API no disponible", "warning");
    setRunStatus("servidor no iniciado", "warning");
  }
}

async function runRealAgent() {
  if (!document.getElementById("generatedPrompt").value.trim()) generateAtlasPrompt();
  const prompt = document.getElementById("generatedPrompt").value.trim();
  const output = document.getElementById("agentResponse");
  const button = document.getElementById("runAgentBtn");

  if (location.protocol === "file:") {
    output.value =
      "Para ejecutar un agente real, abri Horizon OS desde el servidor local:\n\nhttp://localhost:4173\n\nEl archivo abierto con file:// solo permite usar la demo visual, pero no puede llamar al backend de IA.";
    setRunStatus("requiere servidor local", "warning");
    return;
  }

  if (!apiReady) {
    await checkApiStatus();
    if (!apiReady) {
      output.value =
        "La API todavia no esta lista. Necesitas iniciar el servidor con OPENAI_API_KEY configurada.\n\nEjemplo:\nOPENAI_API_KEY=\"tu_api_key\" node server.mjs";
      return;
    }
  }

  button.disabled = true;
  setRunStatus("trabajando...", "working");
  output.value = "Ejecutando agente real...";

  try {
    const response = await fetch("/api/agent-run", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || "No se pudo ejecutar el agente.");
    output.value = data.text || "El agente respondio sin texto.";
    setRunStatus(`entregado · ${data.model}`, "success");
  } catch (error) {
    output.value = `No se pudo ejecutar el agente real.\n\nDetalle: ${error.message}`;
    setRunStatus("error", "warning");
  } finally {
    button.disabled = false;
  }
}

function renderLedger() {
  document.getElementById("ledgerRows").innerHTML = state.ledger
    .map(
      (item) => `<tr><td>${item.date}</td><td>${getCaseName(item.caseId)}</td><td>${item.agent}</td><td>${item.act}</td><td>${item.tags}</td><td>${item.message}</td><td>${item.nextAction || ""}</td></tr>`,
    )
    .join("");
}

function renderProspects() {
  document.getElementById("prospectRows").innerHTML = state.prospects
    .map((item) => `<tr><td>${item.company}</td><td>${item.city || ""}</td><td>${item.type || ""}</td><td>${item.pain || ""}</td><td>${item.status}</td><td>${item.nextAction || ""}</td></tr>`)
    .join("");
}

function renderDecisions() {
  document.getElementById("decisionsList").innerHTML = state.decisions
    .map(
      (item) => `<article class="card"><span class="status-pill">${item.status}</span><h3>${getCaseName(item.caseId)}</h3><p>${item.required}</p><p class="item-meta"><strong>Recomendacion:</strong> ${item.recommendation}</p><p class="item-meta"><strong>Decision:</strong> ${item.humanDecision || "Pendiente"}</p></article>`,
    )
    .join("");
}

function renderRisks() {
  document.getElementById("risksList").innerHTML = state.risks
    .map(
      (item) => `<article class="card"><span class="status-pill">${item.status}</span><h3>${item.type}</h3><p>${item.description}</p><p class="item-meta"><strong>Severidad:</strong> ${item.severity} · <strong>Probabilidad:</strong> ${item.probability}</p><p class="item-meta"><strong>Mitigacion:</strong> ${item.mitigation}</p></article>`,
    )
    .join("");
}

function bindEvents() {
  document.querySelectorAll(".nav-item, [data-view-link]").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view || btn.dataset.viewLink));
  });
  document.getElementById("newAgentBtn").addEventListener("click", () => {
    fillAgentForm({ status: "Borrador", version: "v1.0" });
  });
  document.getElementById("agentForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const agent = collectAgentForm();
    const index = state.agents.findIndex((item) => item.id === agent.id);
    if (index >= 0) state.agents[index] = agent;
    else state.agents.push(agent);
    saveState();
    render();
  });
  document.getElementById("duplicateAgentBtn").addEventListener("click", () => {
    const agent = collectAgentForm();
    agent.id = id("agent");
    agent.version = nextVersion(agent.version);
    agent.name = `${agent.name} (${agent.version})`;
    state.agents.push(agent);
    saveState();
    render();
    fillAgentForm(agent);
  });
  document.getElementById("atlasForm").addEventListener("submit", (event) => {
    event.preventDefault();
    generateAtlasPrompt();
  });
  document.getElementById("copyPromptBtn").addEventListener("click", async () => {
    const value = document.getElementById("generatedPrompt").value;
    if (!value) generateAtlasPrompt();
    await navigator.clipboard.writeText(document.getElementById("generatedPrompt").value);
  });
  document.getElementById("runAgentBtn").addEventListener("click", runRealAgent);
  document.getElementById("saveResponseBtn").addEventListener("click", () => {
    const agent = state.agents.find((item) => item.id === document.getElementById("atlasAgent").value);
    const caseId = document.getElementById("atlasCase").value;
    const response = document.getElementById("agentResponse").value.trim();
    if (!response) return;
    state.ledger.push({
      date: new Date().toISOString().slice(0, 10),
      caseId,
      agent: agent.name,
      act: inferAct(response),
      tags: inferTags(response),
      message: response.slice(0, 360),
      nextAction: "Revisar respuesta y definir si requiere decision humana.",
    });
    document.getElementById("agentResponse").value = "";
    saveState();
    render();
    setView("ledger");
  });
  document.getElementById("newCaseBtn").addEventListener("click", () => document.getElementById("caseDialog").showModal());
  document.getElementById("caseForm").addEventListener("submit", () => {
    state.cases.push({
      id: id("case"),
      name: document.getElementById("caseName").value,
      segment: document.getElementById("caseSegment").value,
      hypothesis: document.getElementById("caseHypothesis").value,
      status: document.getElementById("caseStatus").value,
      priority: document.getElementById("casePriority").value,
      owner: "Matias / Direccion Horizon",
      leadAgent: "Atlas",
      nextAction: document.getElementById("caseNextAction").value,
      decision: "Pendiente",
    });
    saveState();
    render();
  });
  document.getElementById("addProspectBtn").addEventListener("click", () => document.getElementById("prospectDialog").showModal());
  document.getElementById("prospectForm").addEventListener("submit", () => {
    state.prospects.push({
      id: id("prospect"),
      company: document.getElementById("prospectCompany").value,
      city: document.getElementById("prospectCity").value,
      type: document.getElementById("prospectType").value,
      pain: document.getElementById("prospectPain").value,
      status: document.getElementById("prospectStatus").value,
      nextAction: document.getElementById("prospectNextAction").value,
    });
    saveState();
    render();
  });
  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "horizon-os-export.json";
    link.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("Resetear la demo local de Horizon OS?")) return;
    state = structuredClone(seed);
    saveState();
    render();
    setView("dashboard");
  });
}

function inferAct(text) {
  const match = text.match(/\[(PROPONE|PIDE|OBSERVA|ALERTA|EJECUTA|ENTREGA|REGISTRA|ESCALA|APRUEBA|RECHAZA|CIERRA)\]/i);
  return match ? match[1].toUpperCase() : "ENTREGA / REGISTRA";
}

function inferTags(text) {
  const tags = text.match(/#[A-ZÁÉÍÓÚÑ]+/gi);
  return tags ? [...new Set(tags)].join(" ") : "#ESTRATEGIA";
}

function nextVersion(version) {
  const match = String(version || "v1.0").match(/^v(\d+)\.(\d+)$/);
  if (!match) return "v1.1";
  return `v${match[1]}.${Number(match[2]) + 1}`;
}

bindEvents();
render();
generateAtlasPrompt();
checkApiStatus();
