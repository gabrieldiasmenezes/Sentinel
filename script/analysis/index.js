// ============================================================
//  analysis/index.js
//  Ponto de entrada do módulo de análise.
//  Responsabilidade: orquestrar a sequência do relatório.
//  Não contém lógica de negócio nem de renderização direta.
// ============================================================

import { clearOutput } from './ui.js';
import { renderHeader, renderTemperature, renderEnergy, renderCommunication, renderFinalReport } from './report.js';

export async function runAnalysis() {
    // Valida se há leituras disponíveis
    if (!history || history.length === 0) {
        document.getElementById('analysis-output').innerHTML =
            '<span style="color:var(--warn)">⚠ Nenhuma leitura encontrada. Insira dados primeiro.</span>';
        return;
    }


    clearOutput();

    await renderHeader(currentReading);
    await renderTemperature(currentReading);
    await renderEnergy(currentReading);
    await renderCommunication(currentReading);
    await renderFinalReport(currentReading);
}

window.runAnalysis = runAnalysis;