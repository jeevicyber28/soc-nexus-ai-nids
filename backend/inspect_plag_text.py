import docx

doc_xentra = docx.Document(r'C:\Users\Jeevi\Downloads\Xentra Report new.docx')
for i in range(200, 240):
    t = doc_xentra.paragraphs[i].text.strip()
    if t:
        print(f"P[{i}]: {t}")
