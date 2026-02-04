
const fs = require('fs');

const csvFilePath = 'JaNe Street Interview Questions and Classifications - Table 1.csv';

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

try {
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8');
    const lines = fileContent.split('\n');
    // We want questions 201 to 230 (index 201 to 230, since line 0 is header, index 1 is Q1)
    // Actually index i in loop corresponds to Q_id i.

    const batch = [];
    for (let i = 621; i <= 669; i++) {
        if (i >= lines.length) break;
        const line = lines[i].trim();
        if (!line) continue;
        const row = parseCSVLine(line);
        if (row.length > 0) {
            batch.push({ id: i, content: row[0] });
        }
    }
    console.log(JSON.stringify(batch, null, 2));
} catch (e) { console.error(e); }
