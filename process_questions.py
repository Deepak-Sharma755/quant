
import csv
import random
import json

csv_file_path = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/Jane Street Interview Questions and Classifications - Table 1.csv'
ts_file_path = 'c:/Users/jaypa/ANTIGRAVITY/jane-quant/src/data/questions.ts'

def get_difficulty():
    return random.choice(['Easy', 'Medium', 'Hard'])

questions = []
try:
    with open(csv_file_path, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        next(reader) # Skip header
        for i, row in enumerate(reader):
            if len(row) < 2: continue
            
            content = row[0].strip()
            if not content: continue
            
            # Generate a title from the first few words
            words = content.split()
            title = ' '.join(words[:6]) + '...' if len(words) > 6 else content
            title = title.replace('"', '').strip()
            
            category = row[1].strip()
            if not category or category == 'N/A':
                category = 'Quantitative'
            
            # Simple heuristic: longer questions might be harder/more complex
            difficulty = 'Hard' if len(content) > 150 else 'Medium' if len(content) > 60 else 'Easy'
            
            # Make some Require Login
            requires_login = i > 5 # First 5 are free
            
            questions.append({
                "id": i + 1,
                "title": title,
                "content": content,
                "category": category,
                "difficulty": difficulty,
                "answer": "Solution available for premium members.", # Placeholder
                "requiresLogin": requires_login
            })

    # Write TypeScript file
    ts_content = "export interface Question {\n  id: number;\n  title: string;\n  content: string;\n  category: string;\n  difficulty: 'Easy' | 'Medium' | 'Hard';\n  answer?: string;\n  requiresLogin?: boolean;\n}\n\nexport const questions: Question[] = " + json.dumps(questions, indent=2) + ";\n"
    
    with open(ts_file_path, 'w', encoding='utf-8') as f:
        f.write(ts_content)
        
    print(f"Successfully processed {len(questions)} questions.")

except Exception as e:
    print(f"Error: {e}")
