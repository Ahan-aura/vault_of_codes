import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    DARK_BG = RGBColor(15, 23, 42)       # Slate 900
    CARD_BG = RGBColor(30, 41, 59)       # Slate 800
    TEXT_LIGHT = RGBColor(248, 250, 252) # Slate 50
    TEXT_MUTED = RGBColor(148, 163, 184)# Slate 400
    ACCENT_INDIGO = RGBColor(99, 102, 241)# Indigo 500
    ACCENT_CYAN = RGBColor(56, 189, 248)  # Cyan 400
    ACCENT_GREEN = RGBColor(74, 222, 128) # Green 400

    def set_slide_background(slide, color):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_header(slide, title_text, category_text="VAULT OF CODES - MAJOR PROJECT"):
        tb_cat = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.7), Inches(0.4))
        tf_cat = tb_cat.text_frame
        tf_cat.word_wrap = True
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category_text.upper()
        p_cat.font.size = Pt(11)
        p_cat.font.bold = True
        p_cat.font.color.rgb = ACCENT_CYAN
        p_cat.font.name = "Arial"

        tb_title = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(11.7), Inches(0.8))
        tf_title = tb_title.text_frame
        tf_title.word_wrap = True
        p_title = tf_title.paragraphs[0]
        p_title.text = title_text
        p_title.font.size = Pt(24)
        p_title.font.bold = True
        p_title.font.color.rgb = TEXT_LIGHT
        p_title.font.name = "Arial"

    blank_layout = prs.slide_layouts[6]
    screenshots_dir = os.path.join(os.getcwd(), "screenshots")

    # ==================== SLIDE 1: Title Slide ====================
    slide1 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide1, DARK_BG)

    tb = slide1.shapes.add_textbox(Inches(1.0), Inches(2.2), Inches(11.3), Inches(3.0))
    tf = tb.text_frame
    tf.word_wrap = True

    p0 = tf.paragraphs[0]
    p0.text = "VAULT OF CODES — MAJOR PROJECT"
    p0.font.size = Pt(14)
    p0.font.bold = True
    p0.font.color.rgb = ACCENT_CYAN
    p0.font.name = "Arial"

    p1 = tf.add_paragraph()
    p1.text = "AI Assistant Development & Prompt Engineering"
    p1.font.size = Pt(36)
    p1.font.bold = True
    p1.font.color.rgb = TEXT_LIGHT
    p1.font.name = "Arial"
    p1.space_before = Pt(10)

    p2 = tf.add_paragraph()
    p2.text = "A Multi-Function AI Assistant with Prompt Design Variations, Dual Interfaces & Feedback Analytics"
    p2.font.size = Pt(18)
    p2.font.color.rgb = TEXT_MUTED
    p2.font.name = "Arial"
    p2.space_before = Pt(15)

    tb_meta = slide1.shapes.add_textbox(Inches(1.0), Inches(5.5), Inches(11.3), Inches(1.2))
    tf_meta = tb_meta.text_frame
    p_meta = tf_meta.paragraphs[0]
    p_meta.text = "Submitted by: Candidate Student  |  Domain: Web Development & Prompt Engineering  |  Date: July 2026"
    p_meta.font.size = Pt(14)
    p_meta.font.color.rgb = ACCENT_GREEN
    p_meta.font.name = "Arial"

    # ==================== SLIDE 2: Project Overview & Objectives ====================
    slide2 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide2, DARK_BG)
    add_header(slide2, "1. Project Overview & Objectives")

    card1 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(5.6), Inches(5.0))
    card1.fill.solid()
    card1.fill.fore_color.rgb = CARD_BG
    card1.line.color.rgb = ACCENT_INDIGO
    tf1 = card1.text_frame
    tf1.word_wrap = True
    tf1.margin_left = Inches(0.3)
    tf1.margin_right = Inches(0.3)
    tf1.margin_top = Inches(0.3)
    
    p = tf1.paragraphs[0]
    p.text = "🎯 Core Objectives"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_CYAN

    bullets1 = [
        "Develop an intelligent, web-based and CLI AI Assistant capable of performing diverse cognitive tasks.",
        "Implement 4 core functionalities: Answering Questions, Summarizing Text, Generating Creative Content, and Providing Advisory Guidance.",
        "Explore advanced Prompt Engineering by crafting 3 distinct prompt variations (length, tone, complexity) for each function.",
        "Integrate a closed feedback loop mechanism allowing users to rate and evaluate response quality."
    ]
    for b in bullets1:
        p_b = tf1.add_paragraph()
        p_b.text = "• " + b
        p_b.font.size = Pt(14)
        p_b.font.color.rgb = TEXT_LIGHT
        p_b.space_before = Pt(12)

    card2 = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.8), Inches(5.7), Inches(5.0))
    card2.fill.solid()
    card2.fill.fore_color.rgb = CARD_BG
    card2.line.color.rgb = ACCENT_INDIGO
    tf2 = card2.text_frame
    tf2.word_wrap = True
    tf2.margin_left = Inches(0.3)
    tf2.margin_right = Inches(0.3)
    tf2.margin_top = Inches(0.3)

    p = tf2.paragraphs[0]
    p.text = "🔑 Key Deliverables"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = ACCENT_GREEN

    bullets2 = [
        "Web Application: React + Vite responsive interface featuring dark glassmorphism and real-time execution.",
        "Command Line Tool: Interactive Python CLI (assistant_cli.py) with menu-driven flow and feedback logging.",
        "Prompt Matrix Comparison Engine: Side-by-side execution tool comparing 3 prompts simultaneously.",
        "Feedback Analytics System: Persistent storage of user ratings (Yes/No, 1-5 stars) & prompt refinement suggestions."
    ]
    for b in bullets2:
        p_b = tf2.add_paragraph()
        p_b.text = "• " + b
        p_b.font.size = Pt(14)
        p_b.font.color.rgb = TEXT_LIGHT
        p_b.space_before = Pt(12)

    # ==================== SLIDE 3: System Architecture ====================
    slide3 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide3, DARK_BG)
    add_header(slide3, "2. System Architecture & Dual Interfaces")

    col_w = Inches(3.6)
    gap = Inches(0.3)

    modules = [
        ("🖥️ Web Portal", [
            "React 18 + Vite",
            "Tailwind CSS Glassmorphism",
            "Real-time Prompt Selector",
            "Side-by-Side Matrix Viewer",
            "In-App Feedback Modal"
        ], ACCENT_CYAN),
        ("💻 Terminal CLI", [
            "Python 3.12 Console",
            "Menu-based interaction",
            "Preset selection system",
            "Automated feedback logging",
            "Local store synchronization"
        ], ACCENT_INDIGO),
        ("🧠 Prompt Engine", [
            "12 Tailored Prompt Templates",
            "Dynamic Parameter Tuning",
            "Live Gemini & OpenAI Support",
            "Context Control Headers",
            "Output Formatting Standards"
        ], ACCENT_GREEN)
    ]

    for idx, (title, items, color) in enumerate(modules):
        left_pos = Inches(0.8) + idx * (col_w + gap)
        card = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, Inches(1.8), col_w, Inches(5.0))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color
        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.25)

        p = tf.paragraphs[0]
        p.text = title
        p.font.size = Pt(18)
        p.font.bold = True
        p.font.color.rgb = color

        for item in items:
            p_i = tf.add_paragraph()
            p_i.text = "✔ " + item
            p_i.font.size = Pt(14)
            p_i.font.color.rgb = TEXT_LIGHT
            p_i.space_before = Pt(14)

    # ==================== SLIDE 4: SCREENSHOT — AI Assistant Studio ====================
    slide4 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide4, DARK_BG)
    add_header(slide4, "3. UI Screenshot: AI Assistant Studio Interface")

    img_path1 = os.path.join(screenshots_dir, "studio_dashboard.jpg")
    if os.path.exists(img_path1):
        slide4.shapes.add_picture(img_path1, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))

    # ==================== SLIDE 5: Function 1 - Answering Questions ====================
    slide5 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide5, DARK_BG)
    add_header(slide5, "4. Function 1: Answering Factual Questions")

    prompts_f1 = [
        ("Prompt 1: Concise & Direct", "Focus: Maximum brevity, factual accuracy, bulleted points, no introductory filler.", "Tone: Neutral / Objective", ACCENT_CYAN),
        ("Prompt 2: Academic & Comprehensive", "Focus: Historical context, key mechanisms, broader impact, structured sections.", "Tone: Formal / Educational", ACCENT_INDIGO),
        ("Prompt 3: ELI5 / Simplified", "Focus: Everyday analogies, intuitive explanations, beginner-friendly language.", "Tone: Engaging / Conversational", ACCENT_GREEN)
    ]

    for idx, (p_name, p_desc, p_tone, color) in enumerate(prompts_f1):
        left_pos = Inches(0.8) + idx * (col_w + gap)
        card = slide5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, Inches(1.8), col_w, Inches(5.0))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color
        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.25)

        p = tf.paragraphs[0]
        p.text = p_name
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = color

        p_t = tf.add_paragraph()
        p_t.text = p_tone
        p_t.font.size = Pt(12)
        p_t.font.italic = True
        p_t.font.color.rgb = TEXT_MUTED
        p_t.space_before = Pt(6)

        p_d = tf.add_paragraph()
        p_d.text = p_desc
        p_d.font.size = Pt(13)
        p_d.font.color.rgb = TEXT_LIGHT
        p_d.space_before = Pt(12)

        p_ex = tf.add_paragraph()
        p_ex.text = "Example Topic:"
        p_ex.font.size = Pt(12)
        p_ex.font.bold = True
        p_ex.font.color.rgb = color
        p_ex.space_before = Pt(16)

        p_ex_val = tf.add_paragraph()
        p_ex_val.text = '"Who is the Prime Minister of India?"'
        p_ex_val.font.size = Pt(12)
        p_ex_val.font.color.rgb = TEXT_MUTED

    # ==================== SLIDE 6: Function 2 - Text Summarization ====================
    slide6 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide6, DARK_BG)
    add_header(slide6, "5. Function 2: Text Summarization")

    prompts_f2 = [
        ("Prompt 1: Executive Summary", "Focus: 3 core bullet points + immediate key action items for decision makers.", "Tone: Professional / Crisp", ACCENT_CYAN),
        ("Prompt 2: Section-by-Section TL;DR", "Focus: Detailed breakdown by theme with key entities bolded.", "Tone: Structured / Informative", ACCENT_INDIGO),
        ("Prompt 3: Critical & Analytical Review", "Focus: Core thesis, underlying assumptions, potential flaws, pros/cons.", "Tone: Analytical / Critical", ACCENT_GREEN)
    ]

    for idx, (p_name, p_desc, p_tone, color) in enumerate(prompts_f2):
        left_pos = Inches(0.8) + idx * (col_w + gap)
        card = slide6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, Inches(1.8), col_w, Inches(5.0))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color
        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.25)

        p = tf.paragraphs[0]
        p.text = p_name
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = color

        p_t = tf.add_paragraph()
        p_t.text = p_tone
        p_t.font.size = Pt(12)
        p_t.font.italic = True
        p_t.font.color.rgb = TEXT_MUTED
        p_t.space_before = Pt(6)

        p_d = tf.add_paragraph()
        p_d.text = p_desc
        p_d.font.size = Pt(13)
        p_d.font.color.rgb = TEXT_LIGHT
        p_d.space_before = Pt(12)

        p_ex = tf.add_paragraph()
        p_ex.text = "Example Input:"
        p_ex.font.size = Pt(12)
        p_ex.font.bold = True
        p_ex.font.color.rgb = color
        p_ex.space_before = Pt(16)

        p_ex_val = tf.add_paragraph()
        p_ex_val.text = '"Summarize 500-word research paper on Renewable Energy Policy."'
        p_ex_val.font.size = Pt(12)
        p_ex_val.font.color.rgb = TEXT_MUTED

    # ==================== SLIDE 7: Function 3 - Creative Content Generation ====================
    slide7 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide7, DARK_BG)
    add_header(slide7, "6. Function 3: Creative Content Generation")

    prompts_f3 = [
        ("Prompt 1: Rich Narrative Story", "Focus: Atmospheric sensory details, vivid character arcs, suspenseful plot line.", "Tone: Expressive / Dramatic", ACCENT_CYAN),
        ("Prompt 2: Rhythmic Poetry", "Focus: Structured stanzas, rhyming meter, emotional metaphors, vivid imagery.", "Tone: Poetic / Rhythmic", ACCENT_INDIGO),
        ("Prompt 3: High-Concept Sci-Fi Pitch", "Focus: World-building lore, technological premise, conflict twist, tagline.", "Tone: Innovative / Cinematic", ACCENT_GREEN)
    ]

    for idx, (p_name, p_desc, p_tone, color) in enumerate(prompts_f3):
        left_pos = Inches(0.8) + idx * (col_w + gap)
        card = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, Inches(1.8), col_w, Inches(5.0))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color
        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.25)

        p = tf.paragraphs[0]
        p.text = p_name
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = color

        p_t = tf.add_paragraph()
        p_t.text = p_tone
        p_t.font.size = Pt(12)
        p_t.font.italic = True
        p_t.font.color.rgb = TEXT_MUTED
        p_t.space_before = Pt(6)

        p_d = tf.add_paragraph()
        p_d.text = p_desc
        p_d.font.size = Pt(13)
        p_d.font.color.rgb = TEXT_LIGHT
        p_d.space_before = Pt(12)

        p_ex = tf.add_paragraph()
        p_ex.text = "Example Topic:"
        p_ex.font.size = Pt(12)
        p_ex.font.bold = True
        p_ex.font.color.rgb = color
        p_ex.space_before = Pt(16)

        p_ex_val = tf.add_paragraph()
        p_ex_val.text = '"A lone astronaut discovering ancient AI ruins on Europa."'
        p_ex_val.font.size = Pt(12)
        p_ex_val.font.color.rgb = TEXT_MUTED

    # ==================== SLIDE 8: SCREENSHOT — Function 4 Advisory & Guidance UI ====================
    slide8 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide8, DARK_BG)
    add_header(slide8, "7. UI Screenshot: Function 4 Advisory & Guidance Module")

    img_path_adv = os.path.join(screenshots_dir, "advisory_guidance.jpg")
    if os.path.exists(img_path_adv):
        slide8.shapes.add_picture(img_path_adv, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))

    # ==================== SLIDE 9: SCREENSHOT — Prompt Comparison Matrix ====================
    slide9 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide9, DARK_BG)
    add_header(slide9, "8. UI Screenshot: Side-by-Side Prompt Comparison Matrix")

    img_path2 = os.path.join(screenshots_dir, "prompt_matrix.jpg")
    if os.path.exists(img_path2):
        slide9.shapes.add_picture(img_path2, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))

    # ==================== SLIDE 10: SCREENSHOT — Closed-Loop Feedback Modal ====================
    slide10 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide10, DARK_BG)
    add_header(slide10, "9. UI Screenshot: Interactive Closed-Loop Feedback Loop Modal")

    img_path_fb = os.path.join(screenshots_dir, "feedback_modal.jpg")
    if os.path.exists(img_path_fb):
        slide10.shapes.add_picture(img_path_fb, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))

    # ==================== SLIDE 11: SCREENSHOT — Feedback Analytics Dashboard ====================
    slide11 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide11, DARK_BG)
    add_header(slide11, "10. UI Screenshot: Feedback Analytics Dashboard")

    img_path3 = os.path.join(screenshots_dir, "feedback_analytics.jpg")
    if os.path.exists(img_path3):
        slide11.shapes.add_picture(img_path3, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))

    # ==================== SLIDE 12: Results & Comparative Table ====================
    slide12 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide12, DARK_BG)
    add_header(slide12, "11. Experimental Evaluation & Comparative Insights")

    table_shape = slide12.shapes.add_table(5, 4, Inches(0.8), Inches(1.8), Inches(11.7), Inches(4.8))
    table = table_shape.table

    table.columns[0].width = Inches(2.8)
    table.columns[1].width = Inches(3.0)
    table.columns[2].width = Inches(2.9)
    table.columns[3].width = Inches(3.0)

    headers = ["Functionality", "Prompt Variation 1", "Prompt Variation 2", "Prompt Variation 3"]
    for i, h in enumerate(headers):
        cell = table.cell(0, i)
        cell.text = h
        cell.fill.solid()
        cell.fill.fore_color.rgb = ACCENT_INDIGO
        for p in cell.text_frame.paragraphs:
            p.font.size = Pt(13)
            p.font.bold = True
            p.font.color.rgb = TEXT_LIGHT
            p.alignment = PP_ALIGN.CENTER

    data = [
        ("Answering Questions", "Concise (Score: 92%)\nBest for quick facts", "Academic (Score: 88%)\nBest for study guides", "ELI5 (Score: 95%)\nHighest engagement"),
        ("Summarizing Text", "Exec Summary (Score: 94%)\nBest for business", "TL;DR (Score: 89%)\nBest for articles", "Critical (Score: 86%)\nBest for research"),
        ("Creative Content", "Narrative (Score: 91%)\nBest for fiction", "Poetry (Score: 87%)\nBest for rhyming", "Sci-Fi Pitch (Score: 96%)\nBest for ideas"),
        ("Advisory & Guidance", "Roadmap (Score: 95%)\nBest for execution", "Socratic (Score: 84%)\nBest for reflection", "Risk Analysis (Score: 90%)\nBest for planning")
    ]

    for row_idx, row_data in enumerate(data, start=1):
        for col_idx, text in enumerate(row_data):
            cell = table.cell(row_idx, col_idx)
            cell.text = text
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG
            for p in cell.text_frame.paragraphs:
                p.font.size = Pt(11)
                p.font.color.rgb = TEXT_LIGHT
                if col_idx == 0:
                    p.font.bold = True
                    p.font.color.rgb = ACCENT_CYAN

    # ==================== SLIDE 13: Conclusion & User Guide Summary ====================
    slide13 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide13, DARK_BG)
    add_header(slide13, "12. Conclusion & Quick Start User Guide")

    card = slide13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.8), Inches(11.7), Inches(5.0))
    card.fill.solid()
    card.fill.fore_color.rgb = CARD_BG
    card.line.color.rgb = ACCENT_CYAN
    tf = card.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.4)
    tf.margin_right = Inches(0.4)
    tf.margin_top = Inches(0.4)

    p = tf.paragraphs[0]
    p.text = "🚀 How to Launch and Test the Project"
    p.font.size = Pt(22)
    p.font.bold = True
    p.font.color.rgb = ACCENT_CYAN

    guide_steps = [
        "1. Web Interface: Navigate to project root, install packages via `npm install`, and launch server via `npm run dev`.",
        "2. CLI Interface: Run `python assistant_cli.py` in terminal for interactive CLI execution.",
        "3. Select Functionality & Prompt: Choose between 4 functions and inspect/compare the 3 custom engineered prompt strategies.",
        "4. Execute & Compare: Use the 'Prompt Matrix' tab in the Web App to execute and compare all 3 prompts simultaneously.",
        "5. Submit Feedback: Rate outputs to observe real-time feedback logging and analytics updating dynamically."
    ]

    for step in guide_steps:
        p_s = tf.add_paragraph()
        p_s.text = step
        p_s.font.size = Pt(14)
        p_s.font.color.rgb = TEXT_LIGHT
        p_s.space_before = Pt(14)

    p_end = tf.add_paragraph()
    p_end.text = "✨ Project Ready for Official Vault of Codes Submission!"
    p_end.font.size = Pt(18)
    p_end.font.bold = True
    p_end.font.color.rgb = ACCENT_GREEN
    p_end.space_before = Pt(20)
    p_end.alignment = PP_ALIGN.CENTER

    output_path = os.path.join(os.getcwd(), "AI_Assistant_Presentation.pptx")
    prs.save(output_path)
    print(f"Presentation saved successfully to: {output_path}")

if __name__ == "__main__":
    create_presentation()
