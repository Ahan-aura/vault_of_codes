# Vault of Codes — AI Assistant Major Project

A complete, production-ready AI Assistant and Prompt Engineering Framework submitted for the **Vault of Codes Internship Program**.

---

## 🌟 Highlights & Features
- **4 Distinct Functional Domains**: Answering Factual Questions, Text Summarization, Creative Content Generation, Advisory & Guidance.
- **12 Engineered Prompt Variations**: 3 prompts per function with varying length, tone, style, and complexity.
- **Dual User Interfaces**:
  - **Interactive Web Portal**: Built with React 18, Vite, and Tailwind Glassmorphism UI.
  - **Command-Line Interface**: Built with Python 3.12 (`assistant_cli.py`) supporting menu selection and feedback logging.
- **Prompt Comparison Matrix**: Execute and compare all 3 prompt outputs side-by-side in real-time.
- **Closed-Loop Feedback Loop**: Thumbs up/down, 1–5 star ratings, quality tags, and automated prompt refinement analytics.
- **PowerPoint Presentation Deck**: Widescreen 10-slide presentation saved as `AI_Assistant_Prompt_Engineering_Presentation.pptx`.

---

## 🚀 How to Run

### Web Application
```bash
cd vault_of_codes_ai_assistant
npm install
npm run dev
```

### Python CLI Assistant
```bash
python assistant_cli.py
```

### Generate PowerPoint Slides (.PPTX)
```bash
python generate_ppt.py
```

---

## 📁 Repository Structure
```
vault_of_codes_ai_assistant/
├── index.html                     # Entry HTML template
├── package.json                   # React & Vite dependencies
├── vite.config.js                 # Vite build configuration
├── src/                           # React application source code
│   ├── App.jsx                    # Core application layout & tab router
│   ├── index.css                  # Dark glassmorphism design system
│   ├── components/                # Modular UI components
│   └── data/                      # Prompt dataset & presets
├── assistant_cli.py               # Interactive Python CLI Assistant
├── generate_ppt.py                # Script generating PPT presentation
├── AI_Assistant_Prompt_Engineering_Presentation.pptx # Widescreen PPT deck
├── USER_GUIDE.md                  # Comprehensive User Guide
├── PROMPT_ENGINEERING_REPORT.md   # Benchmark analysis report
└── README.md                      # Submission overview
```
