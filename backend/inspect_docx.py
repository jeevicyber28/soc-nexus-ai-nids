import docx
import os

doc_xentra = docx.Document(r'C:\Users\Jeevi\Downloads\Xentra Report new.docx')
doc_soc = docx.Document(r'C:\Users\Jeevi\Downloads\final report soc.docx')

print("=== Xentra Structure Analysis ===")
for i, p in enumerate(doc_xentra.paragraphs):
    txt = p.text.strip()
    xml = p._p.xml
    has_img = 'graphic' in xml or 'blip' in xml or 'shape' in xml
    if has_img:
        print(f"Xentra P[{i}] HAS IMAGE: '{txt[:50]}'")
    if any(k in txt.lower() for k in ['bonafide', 'plagiarism', 'quillbot', 'abstract', 'table of contents', 'chapter', 'references', 'appendi']):
        print(f"Xentra P[{i}]: '{txt[:70]}'")

print("\n=== SOC Structure Analysis ===")
for i, p in enumerate(doc_soc.paragraphs):
    txt = p.text.strip()
    xml = p._p.xml
    has_img = 'graphic' in xml or 'blip' in xml or 'shape' in xml
    if has_img:
        print(f"SOC P[{i}] HAS IMAGE: '{txt[:50]}'")
    if any(k in txt.lower() for k in ['bonafide', 'plagiarism', 'quillbot', 'abstract', 'table of contents', 'chapter', 'references', 'appendi']):
        print(f"SOC P[{i}]: '{txt[:70]}'")
