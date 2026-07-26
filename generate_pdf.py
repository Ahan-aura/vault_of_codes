import asyncio
from playwright.async_api import async_playwright
import os
import base64

async def generate_pdf():
    root_dir = r"C:\Users\AHAN\OneDrive\Desktop\agy-cli-projects"
    target_pdf = os.path.join(root_dir, "Vault_of_Codes_Project_Documentation.pdf")
    screenshots_dir = os.path.join(root_dir, "screenshots")

    def get_base64(filename):
        fp = os.path.join(screenshots_dir, filename)
        if os.path.exists(fp):
            with open(fp, "rb") as f:
                return base64.b64encode(f.read()).decode("utf-8")
        return ""

    studio_b64 = get_base64("studio_dashboard.jpg")
    adv_b64 = get_base64("advisory_guidance.jpg")
    matrix_b64 = get_base64("prompt_matrix.jpg")
    fb_b64 = get_base64("feedback_modal.jpg")
    analytics_b64 = get_base64("feedback_analytics.jpg")

    html_content = f"""
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Vault of Codes Project Documentation</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
    
    @page {{
      size: A4;
      margin: 15mm 15mm 15mm 15mm;
    }}

    body {{
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: #1e293b;
      background: #ffffff;
      line-height: 1.5;
      font-size: 10pt;
    }}

    .cover {{
      height: 90vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      page-break-after: always;
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      color: #ffffff;
      padding: 40px;
      border-radius: 16px;
    }}

    .cover-tag {{
      background: rgba(99, 102, 241, 0.2);
      border: 1px solid #6366f1;
      color: #818cf8;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 24px;
    }}

    .cover h1 {{
      font-size: 26pt;
      font-weight: 800;
      margin: 0 0 16px 0;
      color: #ffffff;
      line-height: 1.2;
    }}

    .cover h2 {{
      font-size: 14pt;
      font-weight: 600;
      color: #94a3b8;
      margin: 0 0 40px 0;
    }}

    .cover-meta {{
      border-top: 1px solid rgba(255,255,255,0.15);
      padding-top: 24px;
      width: 100%;
      display: flex;
      justify-content: space-around;
      font-size: 10pt;
      color: #cbd5e1;
    }}

    .page-break {{
      page-break-after: always;
    }}

    h2 {{
      font-size: 15pt;
      font-weight: 800;
      color: #0f172a;
      border-bottom: 2px solid #6366f1;
      padding-bottom: 4px;
      margin-top: 20px;
      margin-bottom: 12px;
    }}

    h3 {{
      font-size: 12pt;
      font-weight: 700;
      color: #334155;
      margin-top: 16px;
      margin-bottom: 6px;
    }}

    p {{
      margin-top: 0;
      margin-bottom: 10px;
      color: #334155;
    }}

    table {{
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0;
      font-size: 9pt;
    }}

    th, td {{
      border: 1px solid #cbd5e1;
      padding: 6px 10px;
      text-align: left;
    }}

    th {{
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
    }}

    tr:nth-child(even) {{
      background: #f8fafc;
    }}

    .img-card {{
      background: #0f172a;
      border-radius: 10px;
      padding: 10px;
      margin: 14px 0;
      text-align: center;
    }}

    .img-card img {{
      max-width: 100%;
      height: auto;
      border-radius: 6px;
      border: 1px solid #334155;
    }}

    .img-caption {{
      color: #94a3b8;
      font-size: 8.5pt;
      margin-top: 6px;
      font-family: 'JetBrains Mono', monospace;
    }}

    .code-block {{
      background: #0f172a;
      color: #38bdf8;
      padding: 12px;
      border-radius: 8px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt;
      white-space: pre-wrap;
      margin: 10px 0;
    }}
  </style>
</head>
<body>

  <!-- COVER PAGE -->
  <div class="cover">
    <div class="cover-tag">Vault of Codes Internship — Major Project</div>
    <h1>AI ASSISTANT DEVELOPMENT & PROMPT ENGINEERING</h1>
    <h2>Comprehensive Technical Documentation & System Specification Report</h2>
    <div class="cover-meta">
      <div><strong>Domain:</strong> Web Development & AI</div>
      <div><strong>Author:</strong> Student Candidate</div>
      <div><strong>Date:</strong> July 2026</div>
    </div>
  </div>

  <!-- SECTION 1 -->
  <h2>1. Executive Summary & Core Scope</h2>
  <p>
    This official technical documentation details the architecture, prompt design methodologies, and runtime execution of the <strong>AI Assistant & Prompt Engineering Framework</strong> developed for the <strong>Vault of Codes Major Project</strong>.
  </p>
  <p>
    The project showcases how structured prompt engineering techniques guide Large Language Models (LLMs) to perform tasks across <strong>4 cognitive functional domains</strong>, supported by <strong>12 engineered prompt blueprints</strong>, a <strong>Side-by-Side Prompt Comparison Matrix</strong>, and a <strong>Closed-Loop Feedback Analytics Engine</strong>.
  </p>

  <h3>Project Deliverables Summary:</h3>
  <ul>
    <li><strong>Dual User Interfaces</strong>: Web Application Studio (React 18 + Vite) and Interactive Console CLI (Python 3.12).</li>
    <li><strong>12 Engineered Prompt Blueprints</strong>: 3 prompt variations per function varying length, tone, style, and complexity.</li>
    <li><strong>Prompt Comparison Matrix</strong>: Real-time side-by-side execution tool comparing 3 prompts simultaneously.</li>
    <li><strong>Closed-Loop Feedback Mechanism</strong>: Yes/No evaluation, 1–5 star ratings, quality tags, and feedback store persistence.</li>
    <li><strong>PowerPoint Presentation Deck (.PPTX)</strong>: Widescreen presentation saved as <code>AI_Assistant_Presentation.pptx</code>.</li>
  </ul>

  <!-- SECTION 2 -->
  <h2>2. Functional Domains & Prompt Catalog Taxonomy</h2>
  <p>
    The AI Assistant supports 4 functional domains, each engineered with 3 prompt variations:
  </p>

  <table>
    <thead>
      <tr>
        <th>Domain</th>
        <th>Prompt Variation</th>
        <th>Tone & Style</th>
        <th>Complexity</th>
        <th>Target Persona / Output</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. Answering Questions</strong></td>
        <td>Prompt 1: Concise & Bulleted</td>
        <td>Direct / Precision</td>
        <td>Low</td>
        <td>Bullet points only, key facts bolded, zero filler.</td>
      </tr>
      <tr>
        <td><strong>1. Answering Questions</strong></td>
        <td>Prompt 2: Academic Breakdown</td>
        <td>Scholarly / Formal</td>
        <td>High</td>
        <td>Structured H2 sections, theoretical context, key concepts.</td>
      </tr>
      <tr>
        <td><strong>1. Answering Questions</strong></td>
        <td>Prompt 3: ELI5 Metaphors</td>
        <td>Warm / Conversational</td>
        <td>Medium</td>
        <td>Everyday analogies, playful metaphors, beginner friendly.</td>
      </tr>
      <tr>
        <td><strong>2. Text Summarization</strong></td>
        <td>Prompt 1: Executive Summary</td>
        <td>Professional / Crisp</td>
        <td>Medium</td>
        <td>3 core bullet takeaways + strategic action items.</td>
      </tr>
      <tr>
        <td><strong>2. Text Summarization</strong></td>
        <td>Prompt 2: Section TL;DR</td>
        <td>Informative / Neutral</td>
        <td>Low</td>
        <td>Thematic section breakdown with bolded key terms.</td>
      </tr>
      <tr>
        <td><strong>2. Text Summarization</strong></td>
        <td>Prompt 3: Critical Review</td>
        <td>Evaluative / Researcher</td>
        <td>High</td>
        <td>Thesis statement, underlying assumptions, pros & cons.</td>
      </tr>
      <tr>
        <td><strong>3. Creative Content</strong></td>
        <td>Prompt 1: Rich Narrative</td>
        <td>Dramatic / Expressive</td>
        <td>High</td>
        <td>Atmospheric sensory details, dialogue, character arcs.</td>
      </tr>
      <tr>
        <td><strong>3. Creative Content</strong></td>
        <td>Prompt 2: Rhythmic Poetry</td>
        <td>Poetic / Melodious</td>
        <td>Medium</td>
        <td>Structured stanzas, rhyming meter, vivid metaphors.</td>
      </tr>
      <tr>
        <td><strong>3. Creative Content</strong></td>
        <td>Prompt 3: Sci-Fi Pitch</td>
        <td>Cinematic / Bold</td>
        <td>High</td>
        <td>Tagline, futuristic premise, tech lore, plot twist.</td>
      </tr>
      <tr>
        <td><strong>4. Advisory & Guidance</strong></td>
        <td>Prompt 1: Phased Roadmap</td>
        <td>Practical / Direct</td>
        <td>Medium</td>
        <td>Days 1–7, Weeks 2–4, Month 2+ milestone metrics.</td>
      </tr>
      <tr>
        <td><strong>4. Advisory & Guidance</strong></td>
        <td>Prompt 2: Socratic Coaching</td>
        <td>Empathetic / Guiding</td>
        <td>High</td>
        <td>3 reflective Socratic questions + mindset framing.</td>
      </tr>
      <tr>
        <td><strong>4. Advisory & Guidance</strong></td>
        <td>Prompt 3: Strategic SWOT</td>
        <td>Consultative / Expert</td>
        <td>High</td>
        <td>Strengths, Weaknesses, Threats, and mitigation matrix.</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <!-- SECTION 3: SCREENSHOTS SHOWCASE -->
  <h2>3. Live Project UI Screenshots & Visual Audit</h2>

  <div class="img-card">
    <img src="data:image/jpeg;base64,{studio_b64}" alt="Studio Dashboard">
    <div class="img-caption">Figure 1: Live Web Assistant Studio Dashboard (React 18 + Glassmorphism UI)</div>
  </div>

  <div class="img-card">
    <img src="data:image/jpeg;base64,{adv_b64}" alt="Advisory Module">
    <div class="img-caption">Figure 2: Function 4 Advisory & Guidance Module View</div>
  </div>

  <div class="page-break"></div>

  <div class="img-card">
    <img src="data:image/jpeg;base64,{matrix_b64}" alt="Prompt Comparison Matrix">
    <div class="img-caption">Figure 3: Side-by-Side Prompt Comparison Matrix Tool</div>
  </div>

  <div class="img-card">
    <img src="data:image/jpeg;base64,{fb_b64}" alt="Closed-Loop Feedback Modal">
    <div class="img-caption">Figure 4: Interactive Closed-Loop Feedback Loop Modal</div>
  </div>

  <div class="img-card">
    <img src="data:image/jpeg;base64,{analytics_b64}" alt="Feedback Analytics Dashboard">
    <div class="img-caption">Figure 5: Feedback Analytics Dashboard & Performance Insights</div>
  </div>

  <!-- SECTION 4: USER GUIDE -->
  <h2>4. Quick Start User Guide & Launch Commands</h2>
  <p>Follow the steps below to launch and test the applications:</p>

  <h3>Option 1: Web Application (React + Vite)</h3>
  <div class="code-block">cd vault_of_codes_ai_assistant
npm install
npm run dev</div>
  <p>Open browser at <code>http://localhost:5173</code>.</p>

  <h3>Option 2: Terminal Console CLI (Python)</h3>
  <div class="code-block">python assistant_cli.py</div>

  <h3>Option 3: PowerPoint Deck (.PPTX)</h3>
  <div class="code-block">python generate_ppt.py</div>
  <p>The presentation deck is saved as <code>AI_Assistant_Presentation.pptx</code>.</p>

</body>
</html>
    """

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.set_content(html_content, wait_until="networkidle")
        await page.pdf(path=target_pdf, format="A4", print_background=True, margin={"top": "15mm", "bottom": "15mm", "left": "15mm", "right": "15mm"})
        await browser.close()

    print(f"PDF Documentation successfully created at: {target_pdf}")

if __name__ == "__main__":
    asyncio.run(generate_pdf())
