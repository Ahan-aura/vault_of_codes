"""
Vault of Codes — Major Project: AI Assistant Development & Prompt Engineering
Interactive Command Line Interface (CLI)

Usage:
  python assistant_cli.py
"""

import os
import json
import time
import re
import urllib.request
from datetime import datetime

# Knowledge Base Dictionary
KNOWLEDGE_BASE = {
    "pm of india": {
        "topic": "Prime Minister of India",
        "facts": "The Prime Minister of India is Narendra Modi, who has served as the 14th Prime Minister of India since May 2014.",
        "details": "The Prime Minister is the head of government of India, leader of the executive branch, and chief adviser to the President of India. Narendra Modi previously served as the Chief Minister of Gujarat from 2001 to 2014.",
        "eli5": "Narendra Modi is the Prime Minister of India! He is the leader of the country and helps guide India's government, laws, and development."
    },
    "prime minister of india": {
        "topic": "Prime Minister of India",
        "facts": "Narendra Modi is the current Prime Minister of India, serving since May 2014.",
        "details": "The Prime Minister commands the Union Cabinet and leads major national development initiatives across economics, technology, infrastructure, and foreign relations.",
        "eli5": "The Prime Minister of India is Narendra Modi! He leads the country's government in New Delhi."
    },
    "india": {
        "topic": "Republic of India",
        "facts": "India is a country in South Asia. It is the most populous country in the world and the world's largest democracy, with its capital in New Delhi.",
        "details": "Key Facts: 1) Capital: New Delhi. 2) Prime Minister: Narendra Modi. 3) Known for its rich cultural history, rapidly growing economy, IT leadership, and space agency (ISRO).",
        "eli5": "India is a big, beautiful country in Asia! Its capital is New Delhi, its Prime Minister is Narendra Modi, and it is famous for incredible history, food, and space rockets!"
    },
    "quantum": {
        "topic": "Quantum Computing & Qubits",
        "facts": "Quantum computing harnesses quantum mechanics (superposition and entanglement) to perform calculations exponentially faster than classical computers for complex problems.",
        "details": "Unlike classical bits (0 or 1), qubits can exist in a superposition of both states simultaneously. Entanglement allows qubits to be correlated, providing massive parallel processing capabilities.",
        "eli5": "Imagine a regular computer flips coins one by one (heads or tails). A quantum computer spins all the coins at once, letting it solve giant mazes in a single second!"
    },
    "ai": {
        "topic": "Artificial Intelligence & Machine Learning",
        "facts": "Artificial Intelligence refers to computer systems engineered to perform tasks requiring human intelligence, such as visual perception, natural language processing, and decision-making.",
        "details": "Machine Learning (ML) is a subset of AI where algorithms learn patterns from large datasets without explicit programming. Deep Learning uses multi-layered neural networks inspired by the human brain.",
        "eli5": "AI is like giving a computer a super-smart brain that learns from looking at millions of examples, just like how you learned to recognize cats and dogs!"
    },
    "python": {
        "topic": "Python Programming Language",
        "facts": "Python is a high-level, interpreted programming language known for its clear syntax, readability, and versatile ecosystem in data science, AI, web development, and automation.",
        "details": "Created by Guido van Rossum in 1991, Python supports multiple programming paradigms (object-oriented, functional, procedural). It features dynamic typing and automatic memory management.",
        "eli5": "Python is like talking to a computer in plain English! It's one of the easiest computer languages to learn and helps build websites, robots, and games!"
    },
    "javascript": {
        "topic": "JavaScript & Web Engineering",
        "facts": "JavaScript is a high-level, dynamic programming language that powers interactive behavior on web browsers and server-side environments via Node.js.",
        "details": "Standardized under ECMAScript, JavaScript supports asynchronous event-driven architecture, prototype-based inheritance, and expansive frameworks like React, Vue, and Angular.",
        "eli5": "If HTML is the skeleton of a website and CSS is its clothes, JavaScript is the muscles that make the website move, click, and play sounds!"
    },
    "blockchain": {
        "topic": "Blockchain Technology & Cryptography",
        "facts": "A blockchain is a decentralized, distributed ledger that records transactions across a network of computers in a tamper-resistant block sequence using cryptographic hashes.",
        "details": "Key mechanisms include consensus algorithms (Proof-of-Work, Proof-of-Stake), smart contracts (self-executing code), and public-key cryptography ensuring immutability.",
        "eli5": "Imagine a shared notebook where every student writes down their trades. Once a page is filled and locked with a magic seal, nobody can ever erase or cheat!"
    },
    "photosynthesis": {
        "topic": "Photosynthesis & Solar Energy Absorption",
        "facts": "Photosynthesis is the chemical process by which green plants convert light energy into chemical energy (glucose) using carbon dioxide, water, and chlorophyll.",
        "details": "Chemical Formula: 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂. Occurs inside plant chloroplasts via light-dependent reactions and the Calvin cycle.",
        "eli5": "Plants drink sunlight, water, and air to make their own delicious food, and then breathe out fresh oxygen for us to breathe!"
    },
    "gravity": {
        "topic": "Gravity & General Relativity",
        "facts": "Gravity is a fundamental physical interaction that causes objects with mass or energy to attract one another.",
        "details": "Described by Newton's law of universal gravitation and refined by Einstein's General Relativity as the curvature of spacetime caused by mass-energy.",
        "eli5": "Gravity is an invisible magnetic blanket that keeps our feet on the ground and keeps the Earth spinning around the Sun!"
    },
    "france": {
        "topic": "France & Paris Capital",
        "facts": "France is a country in Western Europe. Its capital and largest city is Paris, famous for history, fashion, art, and the Eiffel Tower.",
        "details": "Paris has a population of over 2.1 million (12+ million metro area). It is a major global diplomatic hub and home to the Louvre Museum and Notre-Dame.",
        "eli5": "Paris is the capital of France! It is famous for the tall glowing Eiffel Tower, delicious warm baguettes, and wonderful art museums."
    },
    "paris": {
        "topic": "Paris & Eiffel Tower",
        "facts": "Paris is the capital of France. Major landmarks include the Eiffel Tower (built 1889), Louvre Museum, and Seine River.",
        "details": "Three key facts about Paris: 1) Built on the Ile de la Cité on the Seine River. 2) Known as the 'City of Light' (La Ville Lumière). 3) Premier cultural and economic engine of Europe.",
        "eli5": "Paris is a beautiful city in France where people visit the giant metal Eiffel Tower and look at famous paintings like the Mona Lisa!"
    },
    "study": {
        "topic": "Effective Study Techniques & Learning Science",
        "facts": "Science-backed study methods include Active Recall, Spaced Repetition, the Feynman Technique, and the Pomodoro Method.",
        "details": "Active recall forces the brain to retrieve information rather than passively re-reading. Spaced repetition combats the Ebbinghaus forgetting curve.",
        "eli5": "The best way to study is to practice testing yourself in short 25-minute sprints, then teach what you learned to a friend!"
    }
}

PROMPT_CATALOG = {
    "1": {
        "title": "Answering Factual Questions",
        "description": "Provide factual, accurate information on science, history, technology, or general knowledge.",
        "prompts": [
            {
                "id": "q_concise",
                "name": "Prompt 1: Concise & Bulleted",
                "style": "Direct & Minimal",
                "system": "You are a factual precision AI assistant. Provide extremely concise, direct bulleted facts with zero filler or introductory pleasantries."
            },
            {
                "id": "q_academic",
                "name": "Prompt 2: Academic & In-Depth",
                "style": "Formal & Detailed",
                "system": "You are a university professor AI assistant. Provide a structured, comprehensive academic breakdown with background context, core mechanisms, key concepts, and historical significance."
            },
            {
                "id": "q_eli5",
                "name": "Prompt 3: ELI5 (Explain Like I'm 5)",
                "style": "Engaging & Intuitive",
                "system": "You are a friendly teacher AI assistant. Explain complex topics using simple everyday analogies, playful metaphors, clear language, and conversational warmth."
            }
        ]
    },
    "2": {
        "title": "Summarizing Text & Articles",
        "description": "Condense long text, research papers, or articles into structured summaries.",
        "prompts": [
            {
                "id": "s_exec",
                "name": "Prompt 1: Executive Summary",
                "style": "Business & Action-Oriented",
                "system": "You are an executive chief of staff AI. Summarize the provided document into exactly 3 bullet points followed by high-level strategic action items."
            },
            {
                "id": "s_tldr",
                "name": "Prompt 2: Section-by-Section TL;DR",
                "style": "Structured & Highlights",
                "system": "You are an editorial reader AI. Break down the text by core themes, providing a TL;DR for each section with key entities and terms bolded."
            },
            {
                "id": "s_critical",
                "name": "Prompt 3: Critical & Analytical Review",
                "style": "Analytical & Evaluative",
                "system": "You are a critical researcher AI. Analyze the text by summarizing its core thesis, identifying underlying assumptions, evaluating evidence, and highlighting pros & cons."
            }
        ]
    },
    "3": {
        "title": "Generating Creative Content",
        "description": "Craft creative stories, poems, sci-fi world concepts, and imaginative writing.",
        "prompts": [
            {
                "id": "c_narrative",
                "name": "Prompt 1: Rich Narrative Story",
                "style": "Atmospheric & Character-Driven",
                "system": "You are an award-winning novelist AI. Write a captivating story featuring vivid sensory details, emotional depth, strong character arcs, and atmospheric dialogue."
            },
            {
                "id": "c_poetry",
                "name": "Prompt 2: Rhythmic Verse & Poetry",
                "style": "Poetic & Structured",
                "system": "You are a master poet AI. Create a structured poem with elegant rhyming schemes, expressive meter, deep metaphors, and resonant imagery."
            },
            {
                "id": "c_scifi",
                "name": "Prompt 3: High-Concept Sci-Fi Pitch",
                "style": "Cinematic & World-Building",
                "system": "You are a sci-fi world-builder AI. Generate a movie pitch including a catchy tagline, futuristic premise, technological lore, primary conflict, and unexpected twist."
            }
        ]
    },
    "4": {
        "title": "Advisory & Guidance",
        "description": "Receive step-by-step roadmaps, strategic advice, and reflective coaching.",
        "prompts": [
            {
                "id": "a_roadmap",
                "name": "Prompt 1: Actionable Phased Roadmap",
                "style": "Chronological & Execution-Focused",
                "system": "You are a strategic project manager AI. Provide a clear, chronological phased plan (Phase 1: Days 1-7, Phase 2: Weeks 2-4, Phase 3: Month 2+) with concrete metrics."
            },
            {
                "id": "a_socratic",
                "name": "Prompt 2: Socratic Mentorship",
                "style": "Reflective & Coaching",
                "system": "You are an empathetic executive coach AI. Guide the user by offering perspective, asking 3 thought-provoking Socratic questions, and encouraging mindset growth."
            },
            {
                "id": "a_swot",
                "name": "Prompt 3: Strategic Risk & SWOT Analysis",
                "style": "Consultative & Analytical",
                "system": "You are a business consultant AI. Provide a comprehensive advice breakdown analyzing Strengths, Weaknesses, Opportunities, Threats, and Risk Mitigation steps."
            }
        ]
    }
}

FEEDBACK_FILE = os.path.join(os.path.dirname(__file__), "feedback_store.json")

def load_feedback():
    if os.path.exists(FEEDBACK_FILE):
        try:
            with open(FEEDBACK_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []

def save_feedback(record):
    records = load_feedback()
    records.append(record)
    with open(FEEDBACK_FILE, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2)

def generate_ai_response(function_key, prompt_meta, user_input):
    system_prompt = prompt_meta["system"]
    prompt_name = prompt_meta["name"]
    clean_input = user_input.strip()

    gemini_key = os.getenv("GEMINI_API_KEY") or os.getenv("VITE_GEMINI_API_KEY")
    if gemini_key and gemini_key.startswith("AIzaSy"):
        try:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={gemini_key}"
            payload = {
                "contents": [
                    {"parts": [{"text": f"System Instruction: {system_prompt}\n\nUser Request: {clean_input}"}]}
                ]
            }
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"}
            )
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                text = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text")
                if text:
                    return f"[Live Gemini 1.5 API Output]\n\n{text}"
        except Exception:
            pass

    lower_inp = clean_input.lower()
    matched = None
    for k, v in KNOWLEDGE_BASE.items():
        if k in lower_inp:
            matched = v
            break

    if re.match(r'^(hi|hello|hey|greetings|hola)$', clean_input, re.IGNORECASE):
        if "Concise" in prompt_name:
            return f"### Hello!\n\n• **Status**: AI Assistant Active\n• **Mode**: {prompt_name}\n• **Instruction**: Ask any question about science, programming, history, PM of India, or study tips!"
        elif "ELI5" in prompt_name:
            return f"👋 **Hello there!**\n\nI am your friendly AI learning buddy! Ask me questions like 'Who is the PM of India?' or 'What is the capital of France?' 🚀"
        else:
            return f"Hello! Ready to assist you with '{prompt_name}'. Enter any query or topic!"

    topic = matched["topic"] if matched else clean_input
    facts = matched["facts"] if matched else f"Core factual analysis for '{clean_input}'."
    details = matched["details"] if matched else f"Detailed operational overview of {clean_input}."
    eli5 = matched["eli5"] if matched else f"Imagine {clean_input} as a simple concept explained step-by-step!"

    p_id = prompt_meta.get("id", "")
    if "concise" in p_id or "Concise" in prompt_name:
        return (
            f"### Factual Response: {topic}\n\n"
            f"• **Direct Answer**: {facts}\n"
            f"• **Key Characteristic**: {details}\n"
            f"• **Summary**: Essential knowledge point summarized in direct factual detail."
        )
    elif "academic" in p_id or "Academic" in prompt_name:
        return (
            f"# Academic Analysis: {topic}\n\n"
            f"## 1. Executive Summary & Context\n{facts}\n\n"
            f"## 2. Fundamental Mechanisms & Governance\n{details}\n\n"
            f"## 3. Scholarly Conclusion\n"
            f"Understanding {topic} provides vital perspective for ongoing research and studies."
        )
    elif "eli5" in p_id or "ELI5" in prompt_name:
        return (
            f"🌟 **Let's Explore: {topic}!** 🌟\n\n"
            f"{eli5}\n\n"
            f"**Key Takeaway:**\n"
            f"💡 {facts}"
        )
    elif "exec" in p_id or "Executive" in prompt_name:
        return (
            f"### Executive Summary: {topic}\n\n"
            f"**Core Takeaways:**\n"
            f"1. **Primary Finding**: {facts}\n"
            f"2. **Operational Detail**: {details}\n"
            f"3. **Status**: Active baseline standard.\n\n"
            f"**Strategic Action Items:**\n"
            f"-> [Immediate] Review key parameters for {topic}.\n"
            f"-> [Quarterly] Monitor ongoing initiatives."
        )
    elif "tldr" in p_id or "TL;DR" in prompt_name:
        return (
            f"### TL;DR Summary & Highlights\n\n"
            f"• **Core Theme**: Focused analysis on **{topic}**.\n"
            f"• **Key Highlight**: {facts}\n"
            f"• **Conclusion**: {details}"
        )
    elif "critical" in p_id or "Critical" in prompt_name:
        return (
            f"### Critical & Analytical Review: {topic}\n\n"
            f"**1. Core Thesis & Premise:**\n{facts}\n\n"
            f"**2. Key Structural Evidence:**\n✔ {details}\n\n"
            f"**3. Analytical Overview:**\nEvaluated against standard public policy and empirical frameworks."
        )
    elif "narrative" in p_id or "Narrative" in prompt_name:
        return (
            f"# Overview of {topic}\n\n"
            f"Decisions regarding '{topic}' shape the trajectory of key regional and global developments.\n\n"
            f"\"{facts}\"\n\n"
            f"{details}"
        )
    elif "poetry" in p_id or "Poetry" in prompt_name:
        return (
            f"### Verses of {topic}\n\n"
            f"Across the land from mountains high,\n"
            f"Underneath the open sky.\n"
            f"In leadership and vision grand,\n"
            f"A nation moving through the land.\n\n"
            f"{facts}"
        )
    elif "scifi" in p_id or "Sci-Fi" in prompt_name:
        return (
            f"🎬 **BRIEFING: {topic.upper()}**\n"
            f"**Topic Overview:** {topic}\n\n"
            f"🌌 **Key Facts:** {facts}\n\n"
            f"⚡ **Context:** {details}"
        )
    elif "roadmap" in p_id or "Roadmap" in prompt_name:
        return (
            f"### Actionable Phased Roadmap: {topic}\n\n"
            f"📅 **Phase 1: Foundation**\n"
            f"• Core Context: {facts}\n\n"
            f"📅 **Phase 2: Execution**\n"
            f"• Detailed Implementation: {details}\n\n"
            f"📅 **Phase 3: Review**\n"
            f"• Review metrics and public policy outcomes."
        )
    elif "socratic" in p_id or "Socratic" in prompt_name:
        return (
            f"### Socratic Reflection: {topic}\n\n"
            f"Regarding '{topic}', let us reflect:\n\n"
            f"❓ **Question 1:** How does knowing '{facts}' broaden your perspective?\n"
            f"❓ **Question 2:** What is the most critical leadership quality required for this role?\n\n"
            f"💡 **Mindset Shift:** Leadership requires long-term strategic foresight and public service."
        )
    else: # SWOT
        return (
            f"### Strategic SWOT Analysis: {topic}\n\n"
            f"💪 **Strengths:** {facts}\n"
            f"🎯 **Opportunities:** {details}\n"
            f"⚠️ **Challenges:** Balancing diverse economic priorities.\n\n"
            f"🛡️ **Strategy:** Sustainable policy implementation."
        )

def print_banner():
    print("=" * 70)
    print("      VAULT OF CODES — MAJOR PROJECT: AI ASSISTANT CLI")
    print("           Prompt Engineering & Feedback Analytics")
    print("=" * 70)

def main():
    while True:
        print_banner()
        print("\nSelect an AI Assistant Function:")
        for key, catalog in PROMPT_CATALOG.items():
            print(f"  [{key}] {catalog['title']} — {catalog['description']}")
        print("  [V] View Saved User Feedback & Analytics")
        print("  [Q] Quit Application")
        
        choice = input("\nEnter option (1-4, V, Q): ").strip().upper()
        
        if choice == 'Q':
            print("\nThank you for using the AI Assistant! Exiting...")
            break
        elif choice == 'V':
            records = load_feedback()
            print("\n" + "="*60)
            print("                SAVED FEEDBACK LOGS & ANALYTICS")
            print("="*60)
            if not records:
                print("No feedback recorded yet. Try running an assistant prompt first!")
            else:
                total = len(records)
                helpful_cnt = sum(1 for r in records if r.get("helpful") == "yes")
                avg_rating = sum(r.get("rating", 5) for r in records) / total
                print(f"Total Feedback Entries: {total}")
                print(f"Satisfaction Rate:     {helpful_cnt}/{total} ({helpful_cnt/total*100:.1f}%)")
                print(f"Average Star Rating:   {avg_rating:.2f} / 5.0 ⭐\n")
                print("Recent Log Entries:")
                for r in records[-5:]:
                    print(f"- [{r.get('timestamp')}] Func: {r.get('function')} | Prompt: {r.get('prompt_name')}")
                    print(f"  Helpful: {r.get('helpful').upper()} | Rating: {r.get('rating')}⭐ | Tags: {', '.join(r.get('tags', []))}")
                    if r.get("comment"):
                        print(f"  Comment: \"{r.get('comment')}\"")
                    print("-" * 50)
            input("\nPress ENTER to return to main menu...")
            continue
        elif choice in PROMPT_CATALOG:
            cat = PROMPT_CATALOG[choice]
            print(f"\n--- {cat['title'].upper()} ---")
            print("Select Prompt Variation:")
            for idx, p in enumerate(cat['prompts'], 1):
                print(f"  [{idx}] {p['name']} ({p['style']})")
            
            p_choice = input("\nSelect prompt variation (1-3): ").strip()
            if p_choice not in ["1", "2", "3"]:
                print("Invalid prompt choice! Returning to menu...")
                time.sleep(1)
                continue
            
            selected_prompt = cat['prompts'][int(p_choice) - 1]
            print("\n" + "-"*60)
            print(f"SELECTED PROMPT: {selected_prompt['name']}")
            print(f"System Role: {selected_prompt['system']}")
            print("-"*60)
            
            user_query = input("\nEnter your prompt topic / query / text input:\n> ").strip()
            if not user_query:
                print("Input cannot be empty!")
                time.sleep(1)
                continue
            
            print("\nGenerating AI response...")
            time.sleep(0.5)
            response = generate_ai_response(choice, selected_prompt, user_query)
            
            print("\n" + "="*60)
            print("                     AI ASSISTANT RESPONSE")
            print("="*60)
            print(response)
            print("="*60 + "\n")
            
            # Interactive Feedback Loop
            print("--- 📝 FEEDBACK LOOP ---")
            was_helpful = input("Was this response helpful? (yes/no): ").strip().lower()
            rating_str = input("Rate the response quality (1-5 stars, default 5): ").strip()
            rating = int(rating_str) if rating_str.isdigit() and 1 <= int(rating_str) <= 5 else 5
            
            print("Select quality tags (comma separated, e.g. 1,3):")
            print("  1. Accurate  2. Clear  3. Creative  4. Well-Structured  5. Too Short  6. Needs Detail")
            tag_choice = input("Tags option numbers: ").strip()
            tag_map = {"1": "Accurate", "2": "Clear", "3": "Creative", "4": "Well-Structured", "5": "Too Short", "6": "Needs Detail"}
            selected_tags = [tag_map[t.strip()] for t in tag_choice.split(",") if t.strip() in tag_map]
            
            comment = input("Additional comments/suggestions (optional):\n> ").strip()
            
            feedback_record = {
                "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "function": cat['title'],
                "prompt_name": selected_prompt['name'],
                "prompt_id": selected_prompt['id'],
                "user_query": user_query,
                "helpful": "yes" if was_helpful.startswith("y") else "no",
                "rating": rating,
                "tags": selected_tags,
                "comment": comment
            }
            save_feedback(feedback_record)
            print("\nThank you! Your feedback has been recorded in feedback_store.json.")
            input("\nPress ENTER to return to main menu...")
        else:
            print("Invalid option! Try again.")
            time.sleep(1)

if __name__ == "__main__":
    main()
