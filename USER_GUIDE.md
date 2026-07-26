# Vault of Codes — AI Assistant User Guide & Documentation

## Executive Overview
This document serves as the official **User Guide & Project Documentation** for the **Vault of Codes Major Project: AI Assistant Development & Prompt Engineering**.

The system provides a complete **dual-interface solution** (interactive Web Portal + terminal-based Python CLI) built to showcase how structured prompt engineering guides Large Language Models (LLMs) to perform specialized tasks efficiently across 4 core domains.

---

## 🚀 Quick Start Instructions

### Option 1: Web Application (React + Vite)
1. Open terminal and navigate to the project directory:
   ```bash
   cd vault_of_codes_ai_assistant
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open your browser at [http://localhost:5173](http://localhost:5173).

### Option 2: Interactive Terminal CLI (Python)
1. Run the Python CLI assistant directly:
   ```bash
   python assistant_cli.py
   ```
2. Select your desired function (1–4) or view saved feedback logs (`V`).

### Option 3: PowerPoint Presentation (.PPTX)
1. Re-generate or view the presentation deck:
   ```bash
   python generate_ppt.py
   ```
2. The generated PowerPoint presentation `AI_Assistant_Prompt_Engineering_Presentation.pptx` will be created in the workspace.

---

## 🛠️ System Functionalities & Prompt Catalog

The AI Assistant supports **4 distinct functional domains**, each engineered with **3 different prompt strategies** (varying in length/specificity, tone/style, and complexity/context):

### 1. Answering Factual Questions
- **Prompt 1: Concise & Bulleted** (*Style: Direct & Minimal*) — Delivers exact bulleted facts, zero introductory fluff, and bolded numerical figures.
- **Prompt 2: Academic & Comprehensive** (*Style: Formal & Detailed*) — Features structured H2 sections, theoretical background, core mechanisms, and scholarly context.
- **Prompt 3: ELI5 (Explain Like I'm 5)** (*Style: Intuitive & Engaging*) — Employs everyday metaphors, warm teacher tone, and playful analogies suitable for beginners.

### 2. Text Summarization
- **Prompt 1: Executive Summary** (*Style: Business & Action-Oriented*) — Produces exactly 3 high-level takeaways followed by strategic action items.
- **Prompt 2: Section-by-Section TL;DR** (*Style: Highlights Breakdown*) — Groups text by core themes with bolded key terms and entities.
- **Prompt 3: Critical & Analytical Review** (*Style: Evaluative Analysis*) — Extracts the core thesis, evaluates implicit assumptions, and constructs a pros & cons matrix.

### 3. Creative Content Generation
- **Prompt 1: Rich Narrative Story** (*Style: Atmospheric & Dramatic*) — Crafts rich sensory prose, dialogue, and character emotional arcs.
- **Prompt 2: Rhythmic Verse & Poetry** (*Style: Structured Metaphor*) — Generates rhyming stanzas with structured meter and resonant imagery.
- **Prompt 3: High-Concept Sci-Fi Pitch** (*Style: Cinematic Pitch*) — Formulates a movie pitch with tagline, futuristic premise, technological lore, and a plot twist.

### 4. Advisory & Guidance
- **Prompt 1: Actionable Phased Roadmap** (*Style: Chronological Execution*) — Provides structured timeline phases (Days 1–7, Weeks 2–4, Month 2+) with measurable KPIs.
- **Prompt 2: Socratic Mentorship** (*Style: Reflective Coaching*) — Guides self-discovery via 3 thought-provoking Socratic questions and mindset framing.
- **Prompt 3: Strategic Risk & SWOT Analysis** (*Style: Consultative Evaluation*) — Details Strengths, Weaknesses, Opportunities, Threats, and risk mitigation steps.

---

## 🔄 Closed-Loop Feedback Mechanism

Both the Web Application and Terminal CLI incorporate an interactive feedback collection workflow:
1. **Binary Evaluation**: Ask user "Was this response helpful? (Yes/No)".
2. **Multi-Dimensional Star Rating**: 1 to 5 star quantitative score.
3. **Quality Tags**: Tags such as *Accurate, Clear, Creative, Well-Structured, Too Short, Needs Detail, Too Wordy*.
4. **Qualitative Comments**: Open text box for specific user recommendations.
5. **Persistent Analytics**: Automatically stored in local JSON (`feedback_store.json`) and web state to calculate satisfaction rate (%) and trigger automated prompt refinements.

---

## 📊 Presentation Deck (.PPTX) Outline

The presentation `AI_Assistant_Prompt_Engineering_Presentation.pptx` contains 10 widescreen slides:
1. **Slide 1**: Title & Submission Metadata
2. **Slide 2**: Project Overview & Core Objectives
3. **Slide 3**: System Architecture & Dual Interfaces
4. **Slide 4**: Function 1: Answering Factual Questions Prompt Taxonomy
5. **Slide 5**: Function 2: Text Summarization Engineering Strategy
6. **Slide 6**: Function 3: Creative Content Generation Models
7. **Slide 7**: Function 4: Advisory & Guidance Framework
8. **Slide 8**: Closed-Loop Feedback & Refinement Engine
9. **Slide 9**: Experimental Evaluation & Benchmark Matrix
10. **Slide 10**: Conclusion & Quick Start User Guide
