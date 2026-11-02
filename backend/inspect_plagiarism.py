import docx

doc_xentra = docx.Document(r'C:\Users\Jeevi\Downloads\Xentra Report new.docx')

print("=== Plagiarism section images in Xentra ===")
for i in range(190, 260):
    p = doc_xentra.paragraphs[i]
    for r in p.runs:
        element = r._r
        blips = element.xpath('.//a:blip/@r:embed')
        if blips:
            for b in blips:
                rel = doc_xentra.part.rels[b]
                print(f"P[{i}] image: {rel.target_ref}, text: '{p.text[:40]}'")
