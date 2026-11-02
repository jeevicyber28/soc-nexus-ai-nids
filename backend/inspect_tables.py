import docx

doc = docx.Document(r'C:\Users\Jeevi\Downloads\final report soc.docx')
print(f"Total tables: {len(doc.tables)}")
for i, t in enumerate(doc.tables):
    rows = len(t.rows)
    cols = len(t.columns) if rows > 0 else 0
    text_sample = ' | '.join(c.text.replace('\n', ' ').strip() for c in t.rows[0].cells[:3]) if rows > 0 else ''
    print(f"Table [{i}]: {rows}x{cols} -> {text_sample[:100]}")
