// ============================================================
//  analysis/report.js
//  Renderização de cada seção do relatório de análise.
//  Responsabilidade: compor os blocos visuais usando ui.js + checks.js
// ============================================================

import { typeLine, progressBar, spacer, separator } from './ui.js';
import { checkTemperature, checkEnergy, checkCommunication, getMissionStatus } from './checks.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Cabeçalho do relatório ────────────────────────────────────
export async function renderHeader(reading) {
    await typeLine('SENTINEL-1 // DEEP SCAN PROTOCOL v4.7', 'line-info', 600);
    await wait(300);
    await typeLine(`LEITURA #${reading.id} — ${reading.horario}`, 'line-info', 400);
    spacer();
    await progressBar('BOOT SEQUENCE    ', 900, 'line-info');
    await progressBar('SYNC TELEMETRY   ', 700, 'line-info');
    await progressBar('DECRYPT SENSORS  ', 600, 'line-info');
    spacer();
    await separator();
    spacer();
}

// ── Bloco de temperatura ──────────────────────────────────────
export async function renderTemperature(reading) {
    await typeLine('[ MOD-01 ] THERMAL SCAN UNIT', 'line-info', 500);
    await wait(200);
    await progressBar('READING THERMAL  ', 800, 'line-info');
    await wait(200);

    const { message, cssClass, detail } = checkTemperature(reading.temperature);
    await typeLine(message, cssClass, 500);
    if (detail) await typeLine(detail, cssClass, 400);

    spacer();
    await separator();
    spacer();
}

// ── Bloco de energia ─────────────────────────────────────────
export async function renderEnergy(reading) {
    await typeLine('[ MOD-02 ] ENERGY CORE ANALYSIS', 'line-info', 500);
    await wait(200);
    await progressBar('SCANNING POWER   ', 800, 'line-info');
    await wait(200);

    const { message, cssClass, detail } = checkEnergy(reading.energy);
    await typeLine(message, cssClass, 500);
    if (detail) await typeLine(detail, cssClass, 400);

    spacer();
    await separator();
    spacer();
}

// ── Bloco de comunicação ─────────────────────────────────────
export async function renderCommunication(reading) {
    await typeLine('[ MOD-03 ] COMM LINK DIAGNOSTICS', 'line-info', 500);
    await wait(200);
    await progressBar('PINGING BASECAMP ', 1000, 'line-info');
    await wait(200);

    const { message, cssClass, detail } = checkCommunication(reading.communication);
    await typeLine(message, cssClass, 500);
    if (detail) await typeLine(detail, cssClass, 400);

    spacer();
    await separator();
    spacer();
}

// ── Relatório final com status geral ─────────────────────────
export async function renderFinalReport(reading) {
    await typeLine('[ SYS ] COMPILING MISSION REPORT...', 'line-info', 500);
    await progressBar('PROCESSING DATA  ', 1200, 'line-info');
    await wait(400);

    const { label, cssClass } = getMissionStatus(reading);

    spacer();
    await typeLine('╔══════════════════════════════════════════╗', cssClass, 0);
    await typeLine(`   FINAL MISSION STATUS: ${label}`,            cssClass, 600);
    await typeLine('╚══════════════════════════════════════════╝', cssClass, 0);
    spacer();
    await typeLine('> SCAN COMPLETE. STANDING BY.', 'line-info', 300);
}