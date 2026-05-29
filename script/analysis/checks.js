// ============================================================
//  analysis/checks.js
//  Lógica de verificação de cada sensor.
//  Responsabilidade: avaliar valores e retornar { message, class }
//  Sem nenhuma dependência de DOM — puro JS de negócio.
// ============================================================

// ── Resultado padrão de uma verificação ──
function result(message, cssClass, detail = null) {
    return { message, cssClass, detail };
}

// ── temperature ──────────────────────────────────────────────
export function checkTemperature(value) {
    if (value > 100) {
        return result(
            `  ✖ EXTREME HEAT DETECTED    → ${value}°C`,
            'line-danger',
            '  ✖ HULL INTEGRITY AT RISK — IMMEDIATE ACTION REQUIRED'
        );
    }
    if (value >= 80) {
        return result(
            `  ⚠ OVERHEATING WARNING      → ${value}°C`,
            'line-warn',
            '  ⚠ COOLING SYSTEMS ADVISED'
        );
    }
    if (value < 0) {
        return result(
            `  ✖ FREEZING CONDITIONS       → ${value}°C`,
            'line-danger',
            '  ✖ THERMAL SHIELD FAILURE POSSIBLE'
        );
    }
    return result(
        `  ✔ TEMPERATURE NOMINAL       → ${value}°C`,
        'line-ok'
    );
}

// ── energy ──────────────────────────────────────────────────
export function checkEnergy(value) {
    if (value < 20) {
        return result(
            `  ✖ CRITICAL POWER FAILURE   → ${value}%`,
            'line-danger',
            '  ✖ EMERGENCY POWER MODE ACTIVATED'
        );
    }
    if (value <= 40) {
        return result(
            `  ⚠ LOW POWER WARNING        → ${value}%`,
            'line-warn',
            '  ⚠ REDUCING NON-ESSENTIAL SYSTEMS'
        );
    }
    return result(
        `  ✔ POWER LEVEL STABLE       → ${value}%`,
        'line-ok'
    );
}

// ── Comunicação ──────────────────────────────────────────────
export function checkCommunication(value) {
    if (value === 0) {
        return result(
            '  ✖ SIGNAL LOST — NO CARRIER',
            'line-danger',
            '  ✖ ATTEMPTING RECONNECT... FAILED'
        );
    }
    return result(
        '  ✔ COMM LINK STABLE — SIGNAL STRONG',
        'line-ok'
    );
}

// ── Status geral da missão (usado pelo report) ────────────────
export function getMissionStatus(reading) {
    const isCritical =
        reading.temperature > 100 ||
        reading.temperature < 0  ||
        reading.energy     < 20 ||
        reading.communication === 0;

    const isWarning =
        reading.temperature >= 80 ||
        reading.energy     <= 40;

    if (isCritical) return { label: 'CRITICAL ✖', cssClass: 'line-danger' };
    if (isWarning)  return { label: 'WARNING  ⚠', cssClass: 'line-warn'   };
    return           { label: 'NOMINAL  ✔', cssClass: 'line-ok'    };
}