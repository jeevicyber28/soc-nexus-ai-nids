import docx

doc = docx.Document(r'C:\Users\Jeevi\Downloads\final report soc.docx')
for i in range(63, 80):
    p = doc.paragraphs[i]
    print(f"P[{i}]: text='{p.text}'")
    for r in p.runs:
        sz = r.font.size.pt if r.font.size else 'None'
        print(f"   Run: '{r.text}' bold={r.bold} size={sz}")
