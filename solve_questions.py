
import csv
import re
import json
import math

csv_file_path = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/Jane Street Interview Questions and Classifications - Table 1.csv'
js_file_path = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/src/data/solutions_db_auto.js'

def solve_arithmetic(text):
    text = text.lower()
    
    # Multiplication: "37 * 43", "37 times 43"
    match = re.search(r'what is (\d+)\s*(?:\*|x|times|multiplied by)\s*(\d+)', text)
    if match:
        a, b = int(match.group(1)), int(match.group(2))
        return f"{a * b}", f"Calculate {a} x {b}. Trick: ({a} is close to X...)"

    # Square: "38 squared", "38^2"
    match = re.search(r'what is (\d+)\s*(?:squared|\^2)', text)
    if match:
        a = int(match.group(1))
        return f"{a**2}", f"Calculate {a} x {a}."

    # Subtraction
    match = re.search(r'what is ([\d,]+)\s*(?:-|minus)\s*([\d,]+)', text)
    if match:
        a = int(match.group(1).replace(',', ''))
        b = int(match.group(2).replace(',', ''))
        return f"{a - b}", "Simple subtraction."
        
    # Percentage: "15% of 115"
    match = re.search(r'what is (\d+)%\s*of\s*(\d+)', text)
    if match:
        p, n = int(match.group(1)), int(match.group(2))
        return f"{n * p / 100}", f"Calculate {p}/100 * {n}."

    return None, None

def get_heuristic_hint(text):
    text = text.lower()
    if 'expected value' in text:
        return "Recall that Expected Value E[X] = Σ x * P(x). Linearity of expectation often applies."
    if 'coin' in text and 'flip' in text:
        return "For fair coins, P(H) = 0.5. Sequence outcomes often involve powers of 2."
    if 'dice' in text or 'roll' in text:
        return "A standard die has outcomes {1,2,3,4,5,6} each with probability 1/6."
    if 'handshakes' in text:
        return "For n people, total handshakes = n(n-1)/2."
    if 'bayes' in text or 'given that' in text:
        return "Use Bayes' Theorem: P(A|B) = P(B|A)P(A) / P(B)."
    return "Break the problem down into smaller, solvable steps."

solutions = {}

try:
    with open(csv_file_path, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        next(reader) 
        
        for i, row in enumerate(reader, 1):
            if not row: continue
            content = row[0]
            
            # Try to solve arithmetically
            ans, calc_hint = solve_arithmetic(content)
            
            hint = calc_hint if calc_hint else get_heuristic_hint(content)
            answer = ans if ans else "Solution requires derivation."
            explanation = "Automated solution generated." if ans else "This problem requires logical or probabilistic derivation."
            
            solutions[i] = {
                "hint": hint,
                "answer": answer,
                "explanation": explanation
            }
            
    # Write to JS
    js_content = "module.exports = " + json.dumps(solutions, indent=2) + ";"
    with open(js_file_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
        
    print(f"Generated auto-solutions for {len(solutions)} questions.")

except Exception as e:
    print(e)
