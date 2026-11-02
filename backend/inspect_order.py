import docx

doc = docx.Document(r'C:\Users\Jeevi\Downloads\Xentra Report new.docx')
headings = []
for i, p in enumerate(doc.paragraphs):
    txt = p.text.strip()
    if txt in ['BONAFIDE CERTIFICATE', 'NO-PLAGIARISM DECLARATION', 'ACKNOWLEDGEMENT', 'ABSTRACT', 'TABLE OF CONTENTS', 'TABLE OF CONTENT', 'REFERENCES', 'APPENDICES'] or txt.startswith('CHAPTER'):
        headings.append((i, txt))

for h in headings:
    print(f"P[{h[0]}]: {h[1]}")
