import fitz
import os

src_path = r"C:\Users\Jeevi\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\LocalState\sessions\B9C3B8176A63BB6E8273D786EB66B5D163693C1E\transfers\2026-44\a0693b0d-eb98-4418-8bbd-feb760f20997(1).PDF"
src_doc = fitz.open(src_path)
clip_rect = fitz.Rect(0, 0, 612, 344) # Exactly the slide boundary

scratch_dir = r"C:\Users\Jeevi\.gemini\antigravity-cli\brain\d59d6b57-b731-4595-ae76-2d81b89255e3\scratch"
downloads_dir = r"C:\Users\Jeevi\Downloads"
desktop_dir = r"C:\Users\Jeevi\Desktop"

# =========================================================================
# 1. VERSION 1: FULL-PAGE LANDSCAPE A4 (1 SLIDE PER PAGE)
# =========================================================================
v1_doc = fitz.open()
a4_w, a4_h = 841.89, 595.27 # A4 Landscape

# Scale to fit A4 Landscape width with neat 15pt margin
avail_w = a4_w - 30
scale = avail_w / 612.0
slide_h = 344.0 * scale
margin_y = (a4_h - slide_h) / 2.0
v1_rect = fitz.Rect(15, margin_y, 15 + avail_w, margin_y + slide_h)

for i in range(len(src_doc)):
    new_p = v1_doc.new_page(width=a4_w, height=a4_h)
    new_p.show_pdf_page(v1_rect, src_doc, i, clip=clip_rect)

v1_dl = os.path.join(downloads_dir, "SOC_NEXUS_Presentation_FullPage_Landscape.pdf")
v1_dt = os.path.join(desktop_dir, "SOC_NEXUS_Presentation_FullPage_Landscape.pdf")
v1_doc.save(v1_dl)
v1_doc.save(v1_dt)
print("SUCCESS: Version 1 saved at:", v1_dl)

# =========================================================================
# 2. VERSION 2: PORTRAIT 2-SLIDES PER PAGE (HANDOUT / FULL PORTRAIT A4)
# =========================================================================
v2_doc = fitz.open()
port_w, port_h = 595.27, 841.89 # A4 Portrait

# 2 slides stacked vertically
# Each slide width = port_w - 30 = 565.27
scale_p = (port_w - 30) / 612.0
slide_hp = 344.0 * scale_p # ~ 317.7 pt

# Total height for 2 slides = 2 * 317.7 = 635.4 pt
# Available height = 841.89 pt -> gap and margins = (841.89 - 635.4) / 3 = ~68.8 pt
gap = 35
top_m = (port_h - (2 * slide_hp + gap)) / 2.0

rect_top = fitz.Rect(15, top_m, 15 + (port_w - 30), top_m + slide_hp)
rect_bot = fitz.Rect(15, top_m + slide_hp + gap, 15 + (port_w - 30), top_m + 2 * slide_hp + gap)

total_slides = len(src_doc)
for idx in range(0, total_slides, 2):
    p = v2_doc.new_page(width=port_w, height=port_h)
    p.show_pdf_page(rect_top, src_doc, idx, clip=clip_rect)
    if idx + 1 < total_slides:
        p.show_pdf_page(rect_bot, src_doc, idx + 1, clip=clip_rect)

v2_dl = os.path.join(downloads_dir, "SOC_NEXUS_Presentation_2Slides_Per_Page_Portrait.pdf")
v2_dt = os.path.join(desktop_dir, "SOC_NEXUS_Presentation_2Slides_Per_Page_Portrait.pdf")
v2_doc.save(v2_dl)
v2_doc.save(v2_dt)
print("SUCCESS: Version 2 saved at:", v2_dl)

# =========================================================================
# 3. VERSION 3: TRUE WIDESCREEN 16:9 SLIDE PDF (ZERO MARGINS FULL-BLEED)
# =========================================================================
v3_doc = fitz.open()
for i in range(len(src_doc)):
    p = v3_doc.new_page(width=612.0, height=344.0)
    p.show_pdf_page(fitz.Rect(0, 0, 612.0, 344.0), src_doc, i, clip=clip_rect)

v3_dl = os.path.join(downloads_dir, "SOC_NEXUS_Presentation_Widescreen_16x9.pdf")
v3_dt = os.path.join(desktop_dir, "SOC_NEXUS_Presentation_Widescreen_16x9.pdf")
v3_doc.save(v3_dl)
v3_doc.save(v3_dt)
print("SUCCESS: Version 3 saved at:", v3_dl)

# Save previews for visual inspection
p1_v1 = v1_doc[0].get_pixmap(dpi=120)
p1_v1.save(os.path.join(scratch_dir, "preview_v1_p1.png"))

p1_v2 = v2_doc[0].get_pixmap(dpi=120)
p1_v2.save(os.path.join(scratch_dir, "preview_v2_p1.png"))

print("SUCCESS: Previews generated!")
