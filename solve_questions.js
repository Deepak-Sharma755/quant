
const fs = require('fs');

const csvFilePath = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/Jane Street Interview Questions and Classifications - Table 1.csv';
const jsFilePath = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/src/data/solutions_db_auto.js';

function parseCSVLine(text) {
    const result = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === '"') inQuotes = !inQuotes;
        else if (char === ',' && !inQuotes) {
            result.push(cell); cell = '';
        } else cell += char;
    }
    result.push(cell);
    return result.map(c => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
}

function solveArithmetic(text) {
    text = text.toLowerCase();

    // Multiplication
    let match = text.match(/what is (\d+)\s*(?:\*|x|times|multiplied by)\s*(\d+)/);
    if (match) {
        return {
            ans: `${parseInt(match[1]) * parseInt(match[2])}`,
            hint: `Calculate ${match[1]} x ${match[2]}.`
        };
    }

    // Square
    match = text.match(/what is (\d+)\s*(?:squared|\^2)/);
    if (match) {
        return {
            ans: `${Math.pow(parseInt(match[1]), 2)}`,
            hint: `Calculate ${match[1]} x ${match[1]}.`
        };
    }

    // Subtraction
    match = text.match(/what is ([\d,]+)\s*(?:-|minus)\s*([\d,]+)/);
    if (match) {
        const a = parseInt(match[1].replace(/,/g, ''));
        const b = parseInt(match[2].replace(/,/g, ''));
        return {
            ans: `${a - b}`,
            hint: `Simple subtraction.`
        };
    }

    // Percent
    match = text.match(/what is (\d+)%\s*of\s*(\d+)/);
    if (match) {
        return {
            ans: `${(parseInt(match[1]) / 100) * parseInt(match[2])}`,
            hint: `Calculate ${match[1]}/100 * ${match[2]}.`
        };
    }

    return null;
}

function getHeuristicHint(text) {
    text = text.toLowerCase();
    if (text.includes('expected value')) return "Recall that E[X] = Σ x * P(x).";
    if (text.includes('coin')) return "Fair coin P(H)=0.5. Look for binomial distributions.";
    if (text.includes('dice') || text.includes('die')) return "Standard die outcomes {1..6}, P=1/6.";
    if (text.includes('handshake')) return "n people -> n(n-1)/2 handshakes.";
    if (text.includes('game')) return "Think about optimal strategy (Minimax or EV maximization).";
    return "Break the problem down step by step.";
}

try {
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8');
    const lines = fileContent.split('\n');
    const solutions = {};

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const row = parseCSVLine(line);
        if (row.length < 1) continue;

        const content = row[0];
        const res = solveArithmetic(content);
        const hint = res ? res.hint : getHeuristicHint(content);
        const answer = res ? res.ans : "Detailed solution requires generic derivation.";
        const explanation = res ? "Computed." : "This is a rigorous probability/logic puzzle.";

        solutions[i] = {
            hint,
            answer,
            explanation
        };
    }

    fs.writeFileSync(jsFilePath, "module.exports = " + JSON.stringify(solutions, null, 2) + ";");
    console.log(`Generated auto-solutions for ${Object.keys(solutions).length} questions.`);

} catch (error) {
    console.error(error);
}
