// ============================================================================
//  STATE.JS
//  Dados simulados do sistema SENTINEL
//  Estrutura baseada em comportamento real de missão espacial
// ============================================================================


// ============================================================================
// HISTÓRICO DE LEITURAS
// ============================================================================
// Fluxo:
// NOMINAL → AQUECIMENTO → ALERTA → ECONOMIA → FALHA → CRÍTICO → RECUPERAÇÃO
// ============================================================================

const history = [

    // ───────────────── NORMAL ─────────────────
    {
        temperature: 34,
        energy: 98,
        communication: 1,
        status: 'NOMINAL',
        timestamp: Date.now() - 900000
    },

    {
        temperature: 38,
        energy: 95,
        communication: 1,
        status: 'NOMINAL',
        timestamp: Date.now() - 780000
    },

    {
        temperature: 44,
        energy: 91,
        communication: 1,
        status: 'NOMINAL',
        timestamp: Date.now() - 660000
    },

    {
        temperature: 57,
        energy: 86,
        communication: 1,
        status: 'NOMINAL',
        timestamp: Date.now() - 540000
    },



    // ───────────────── ALERTA DE TEMPERATURA ─────────────────
    {
        temperature: 81,
        energy: 78,
        communication: 1,
        status: 'ALERTA',
        timestamp: Date.now() - 420000
    },

    {
        temperature: 89,
        energy: 71,
        communication: 1,
        status: 'ALERTA',
        timestamp: Date.now() - 360000
    },



    // ───────────────── ECONOMIA DE ENERGIA ─────────────────
    {
        temperature: 86,
        energy: 39,
        communication: 1,
        status: 'ECONOMIA DE ENERGIA',
        timestamp: Date.now() - 300000
    },

    {
        temperature: 79,
        energy: 28,
        communication: 1,
        status: 'ECONOMIA DE ENERGIA',
        timestamp: Date.now() - 240000
    },



    // ───────────────── FALHA DE COMUNICAÇÃO ─────────────────
    {
        temperature: 91,
        energy: 24,
        communication: 0,
        status: 'FALHA DE COMUNICAÇÃO',
        timestamp: Date.now() - 180000
    },



    // ───────────────── SITUAÇÃO CRÍTICA ─────────────────
    {
        temperature: 108,
        energy: 16,
        communication: 0,
        status: 'CRÍTICO',
        timestamp: Date.now() - 120000
    },



    // ───────────────── RECUPERAÇÃO ─────────────────
    {
        temperature: 72,
        energy: 24,
        communication: 1,
        status: 'ALERTA',
        timestamp: Date.now() - 90000
    },

    {
        temperature: 58,
        energy: 37,
        communication: 1,
        status: 'RECUPERAÇÃO',
        timestamp: Date.now() - 60000
    },

    {
        temperature: 46,
        energy: 51,
        communication: 1,
        status: 'RECUPERAÇÃO',
        timestamp: Date.now() - 30000
    },



    // ───────────────── SISTEMA ESTABILIZADO ─────────────────
    {
        temperature: 39,
        energy: 67,
        communication: 1,
        status: 'NOMINAL',
        timestamp: Date.now() - 10000
    },
    
];


// ============================================================================
// LOGS DO SISTEMA
// ============================================================================
// Simulação de eventos reais do sistema operacional da nave
// ============================================================================

const logs = [

    {
        type: 'info',
        message: 'Sistema SENTINEL iniciado com sucesso.',
        timestamp: Date.now() - 900000
    },

    {
        type: 'info',
        message: 'Sensores primários calibrados.',
        timestamp: Date.now() - 840000
    },

    {
        type: 'info',
        message: 'Telemetria orbital sincronizada.',
        timestamp: Date.now() - 780000
    },



    // ALERTA
    {
        type: 'warn',
        message: 'Aumento gradual de temperatura detectado.',
        timestamp: Date.now() - 420000
    },

    {
        type: 'warn',
        message: 'Temperatura acima do limite operacional.',
        timestamp: Date.now() - 360000
    },



    // ECONOMIA
    {
        type: 'economy',
        message: 'Modo economia de energia ativado.',
        timestamp: Date.now() - 300000
    },

    {
        type: 'economy',
        message: 'Sistemas secundários desativados.',
        timestamp: Date.now() - 260000
    },



    // FALHA
    {
        type: 'warn',
        message: 'Oscilação no sinal de comunicação.',
        timestamp: Date.now() - 210000
    },

    {
        type: 'danger',
        message: 'Comunicação com a nave perdida.',
        timestamp: Date.now() - 180000
    },



    // CRÍTICO
    {
        type: 'danger',
        message: 'SUPERAQUECIMENTO CRÍTICO DETECTADO.',
        timestamp: Date.now() - 120000
    },

    {
        type: 'danger',
        message: 'RISCO DE FALHA ESTRUTURAL DA CÁPSULA.',
        timestamp: Date.now() - 110000
    },



    // RECUPERAÇÃO
    {
        type: 'info',
        message: 'Reconexão parcial com a nave estabelecida.',
        timestamp: Date.now() - 90000
    },

    {
        type: 'info',
        message: 'Painéis solares realinhados.',
        timestamp: Date.now() - 70000
    },

    {
        type: 'info',
        message: 'Recarga emergencial iniciada.',
        timestamp: Date.now() - 60000
    },



    // NORMALIZAÇÃO
    {
        type: 'info',
        message: 'Temperatura estabilizada.',
        timestamp: Date.now() - 30000
    },

    {
        type: 'info',
        message: 'Sistema operando dentro dos parâmetros normais.',
        timestamp: Date.now() - 10000
    }

];



// ============================================================================
// LEITURA ATUAL
// ============================================================================

const currentReading = history[history.length - 1];
