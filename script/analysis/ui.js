// ============================================================
//  analysis/ui.js
//  Primitivas visuais do terminal de análise.
//  Responsabilidade: renderizar texto animado no #analysis-output
// ============================================================

const GLITCH_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?<>[]{}|/\\^~';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function getOutput() {
    return getElement('analysis-output');
}

// ── Adiciona um elemento <div> vazio ao output e retorna ele ──
function createLine(className = 'line-info') {
    const div = createElement('div');
    div.className = className;
    const output = getOutput();
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
    return div;
}

// ── Gera um char aleatório do alfabeto glitch ──
function randomChar() {
    return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
}

// ── Embaralha o texto substituindo letras por chars aleatórios ──
function scramble(text) {
    return text.split('')
        .map((ch) => (ch === ' ' ? ' ' : randomChar()))
        .join('');
}

// ── Digita uma linha com efeito glitch → reveal letra a letra ──
export async function typeLine(text, className = 'line-info', glitchMs = 400) {
    const div = createLine(className);

    const glitchEnd = Date.now() + glitchMs;
    while (Date.now() < glitchEnd) {
        div.textContent = scramble(text);
        await wait(40);
    }

    for (let i = 1; i <= text.length; i++) {
        const revealed  = text.slice(0, i);
        const remaining = text.slice(i).split('').map((ch) => (ch === ' ' ? ' ' : randomChar())).join('');
        div.textContent = revealed + remaining;
        await wait(18);
    }

    div.textContent = text;
}


export async function progressBar(label, durationMs, className = 'line-info') {
    const div   = createLine(className);
    const steps = 30;
    const stepMs = durationMs / steps;

    for (let i = 0; i <= steps; i++) {
        const filled  = '█'.repeat(i);
        const empty   = '░'.repeat(steps - i);
        const percent = String(Math.floor((i / steps) * 100)).padStart(3, ' ');
        div.textContent = `  ${label} [${filled}${empty}] ${percent}%`;
        await wait(stepMs);
    }
}


export function spacer() {
    const div = createLine();
    div.innerHTML = '&nbsp;';
}


export async function separator(className = 'line-info') {
    await typeLine('══════════════════════════════════════════', className, 0);
}


export function clearOutput() {
    getOutput().innerHTML = '';
}