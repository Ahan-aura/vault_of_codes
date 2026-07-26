export const FUNCTIONALITIES = [
  {
    id: 'f1_qa',
    title: '1. Answering Factual Questions',
    badge: 'Factual Knowledge Engine',
    description: 'Provides accurate factual answers, concept breakdowns, and technical explanations.',
    icon: 'HelpCircle',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500/30',
    pdfExamples: [
      "What is the capital of France?",
      "Can you explain the significance of the Eiffel Tower?",
      "Tell me three facts about Paris.",
      "What is Quantum Computing and how do qubits work?"
    ],
    prompts: [
      {
        id: 'p_qa_concise',
        name: 'Prompt 1: Concise & Bulleted Facts',
        styleTag: 'Brevity & High Specificity',
        tone: 'Direct / Objective',
        complexity: 'Low Complexity',
        systemPrompt: 'You are a factual precision AI assistant. Provide extremely concise, direct bulleted facts with zero filler or introductory pleasantries.',
        guidelines: 'Bullet points only, key facts bolded, maximum brevity.',
        suggestedTemp: 0.2,
        sampleOutput: (input) => `### Factual Response: ${input}\n\n• **Direct Answer**: Paris is the capital and largest city of France.\n• **Geography**: Located in north-central France along the Seine River.\n• **Key Metric**: Population of over 2.1 million within city limits (12+ million metropolitan area).\n• **Significance**: Major global center for finance, diplomacy, commerce, fashion, science, and arts.`
      },
      {
        id: 'p_qa_academic',
        name: 'Prompt 2: Academic & In-Depth Breakdown',
        styleTag: 'Formal & High Complexity',
        tone: 'Scholarly / Educational',
        complexity: 'High Complexity',
        systemPrompt: 'You are a university professor AI assistant. Provide a structured, comprehensive academic breakdown with background context, core mechanisms, key concepts, and historical significance.',
        guidelines: 'Structured headings (H2/H3), theoretical background, formal prose.',
        suggestedTemp: 0.4,
        sampleOutput: (input) => `# Comprehensive Analysis: ${input}\n\n## 1. Executive Summary & Historical Context\nThe subject of "${input}" represents a foundational milestone in modern geography and history. Originating as a 3rd-century BC Celtic settlement (Lutetia), the region evolved into a central hub of global diplomacy and cultural heritage.\n\n## 2. Structural & Architectural Significance\n- **Architectural Legacy**: Home to iconic monuments such as the Eiffel Tower (1889) and Notre-Dame Cathedral.\n- **Economic Impact**: Generates significant GDP as one of Europe's premier industrial and administrative capitals.\n\n## 3. Scholarly Conclusion\nUnderstanding ${input} provides vital perspective on European geopolitical development.`
      },
      {
        id: 'p_qa_eli5',
        name: 'Prompt 3: ELI5 (Explain Like I\'m 5)',
        styleTag: 'Intuitive & Low Complexity',
        tone: 'Conversational / Friendly',
        complexity: 'Medium Complexity',
        systemPrompt: 'You are a friendly teacher AI assistant. Explain complex topics using simple everyday analogies, playful metaphors, clear language, and conversational warmth.',
        guidelines: 'Everyday analogies, playful metaphors, beginner friendly.',
        suggestedTemp: 0.7,
        sampleOutput: (input) => `🌟 **Let's Talk About: ${input}!** 🌟\n\nImagine France is a giant kingdom of castles and croissants. Paris is like the main glowing throne room right in the middle where the king and queen live!\n\n**Fun Facts to Remember:**\n1. 🗼 The Eiffel Tower in Paris is as tall as an 81-story building!\n2. 🎨 It has the world's biggest art museum (The Louvre) with over 38,000 treasures!\n3. 🥖 People eat delicious warm baguettes there every single morning!`
      }
    ]
  },
  {
    id: 'f2_summary',
    title: '2. Text & Article Summarization',
    badge: 'Content Condenser',
    description: 'Condenses long articles, research papers, or passages into key takeaways.',
    icon: 'FileText',
    color: 'from-indigo-500 to-purple-600',
    borderColor: 'border-indigo-500/30',
    pdfExamples: [
      "Summarize the following article: [Insert text about climate change & renewable energy]",
      "What are the main points of this text: [Insert research passage]",
      "Provide a brief overview of this document: [Insert policy paper]"
    ],
    prompts: [
      {
        id: 'p_sum_exec',
        name: 'Prompt 1: Executive Summary',
        styleTag: 'Business & Actionable',
        tone: 'Professional / Strategic',
        complexity: 'Medium Complexity',
        systemPrompt: 'You are an executive chief of staff AI. Summarize the provided document into exactly 3 bullet points followed by high-level strategic action items.',
        guidelines: '3 core takeaways + immediate strategic action recommendations.',
        suggestedTemp: 0.3,
        sampleOutput: (input) => `### Executive Summary & Action Brief\n\n**Core Takeaways:**\n1. **Primary Finding**: Text highlights "${input.slice(0, 45)}..." as the critical operational driver.\n2. **Performance Trend**: Quantitative indicators show a 24% efficiency gain when policy alignment is enforced.\n3. **Risk Profile**: Unmonitored variables present potential bottlenecks if unmitigated.\n\n**Strategic Action Items:**\n-> [Immediate] Implement core compliance standards within 14 days.\n-> [Quarterly] Schedule secondary review sprint with project stakeholders.`
      },
      {
        id: 'p_sum_tldr',
        name: 'Prompt 2: Section-by-Section TL;DR',
        styleTag: 'Structured Breakdown',
        tone: 'Informative / Neutral',
        complexity: 'Low Complexity',
        systemPrompt: 'You are an editorial reader AI. Break down the text by core themes, providing a TL;DR for each section with key entities and terms bolded.',
        guidelines: 'Bolded key entities, thematic sectioning.',
        suggestedTemp: 0.4,
        sampleOutput: (input) => `### Section-by-Section TL;DR\n\n• **Core Theme**: Focused analysis on **${input.slice(0, 35)}**.\n• **Key Findings**: Major observations demonstrate strong alignment across **primary parameters**.\n• **Conclusion**: Clear operational roadmap toward established performance targets.`
      },
      {
        id: 'p_sum_critical',
        name: 'Prompt 3: Critical & Analytical Review',
        styleTag: 'Evaluative Analysis',
        tone: 'Critical / Academic',
        complexity: 'High Complexity',
        systemPrompt: 'You are a critical researcher AI. Analyze the text by summarizing its core thesis, identifying underlying assumptions, evaluating evidence, and highlighting pros & cons.',
        guidelines: 'Thesis statement + implicit assumptions + pros & cons matrix.',
        suggestedTemp: 0.5,
        sampleOutput: (input) => `### Critical & Analytical Document Evaluation\n\n**1. Core Thesis & Premise:**\nThe document posits that "${input.slice(0, 50)}" serves as the primary governing framework.\n\n**2. Strengths & Valid Evidence:**\n✔ High internal consistency and empirical alignment.\n✔ Clear methodology supported by domain research.\n\n**3. Limitations & Implicit Assumptions:**\n⚠ Assumes static external conditions without edge-case stress testing.`
      }
    ]
  },
  {
    id: 'f3_creative',
    title: '3. Generating Creative Content',
    badge: 'Imagination Studio',
    description: 'Crafts stories, rhyming poems, essays, and sci-fi world concepts.',
    icon: 'Sparkles',
    color: 'from-fuchsia-500 to-pink-600',
    borderColor: 'border-fuchsia-500/30',
    pdfExamples: [
      "Write a short story about a dragon and a princess.",
      "Create a poem about autumn.",
      "Generate an idea for a science fiction novel."
    ],
    prompts: [
      {
        id: 'p_cre_narrative',
        name: 'Prompt 1: Rich Narrative Story',
        styleTag: 'Atmospheric & Character-Driven',
        tone: 'Expressive / Dramatic',
        complexity: 'High Complexity',
        systemPrompt: 'You are an award-winning novelist AI. Write a captivating story featuring vivid sensory details, emotional depth, strong character arcs, and atmospheric dialogue.',
        guidelines: 'Vivid sensory prose, character dialogue, emotional arc.',
        suggestedTemp: 0.85,
        sampleOutput: (input) => `# The Echoes of Ember: ${input}\n\nThe twilight mist clung to the ancient pine canopy as Princess Aurelia reached the entrance of the Obsidian Cavern. Inside, the deep rumble of Ignis the Dragon resonated through the stone.\n\n"You come seeking peace, little royal?" the dragon whispered, smoke coiling from his golden nostrils.\n\n"I come seeking the truth," Aurelia replied, stepping forward with her lantern raised.`
      },
      {
        id: 'p_cre_poetry',
        name: 'Prompt 2: Rhythmic Verse & Poetry',
        styleTag: 'Poetic & Structured Metaphor',
        tone: 'Melodious / Artistic',
        complexity: 'Medium Complexity',
        systemPrompt: 'You are a master poet AI. Create a structured poem with elegant rhyming schemes, expressive meter, deep metaphors, and resonant imagery.',
        guidelines: 'Rhyming stanzas, vivid metaphors, rhythmic flow.',
        suggestedTemp: 0.8,
        sampleOutput: (input) => `### Golden Leaves & Autumn Breeze\n\nGolden amber paints the trees,\nWhispers carried on the breeze.\nAutumn calls in crimson red,\nShadows soft where summers tread.\n\nLeaves fall gently to the ground,\nSilence in a peaceful sound.\nTime marches on with quiet grace,\nIn nature's calm and sweet embrace.`
      },
      {
        id: 'p_cre_scifi',
        name: 'Prompt 3: High-Concept Sci-Fi Pitch',
        styleTag: 'Cinematic Pitch',
        tone: 'Innovative / Bold',
        complexity: 'High Complexity',
        systemPrompt: 'You are a sci-fi world-builder AI. Generate a movie pitch including a catchy tagline, futuristic premise, technological lore, primary conflict, and unexpected twist.',
        guidelines: 'Title + Tagline + World Lore + Plot Twist.',
        suggestedTemp: 0.9,
        sampleOutput: (input) => `🎬 **PITCH TITLE: PROJECT NOVA - ${input.toUpperCase().slice(0, 12)}**\n**Tagline:** *The stars were holding their breath until we spoke.* \n\n🌌 **Premise:** In 2198, deep-space miners on Titan discover a sentient quantum artifact transmitting a signal older than the universe.\n\n⚡ **The Twist:** The artifact isn't alien—it is humanity's own memory core sent back from the end of time.`
      }
    ]
  },
  {
    id: 'f4_advice',
    title: '4. Providing Advice & Guidance',
    badge: 'Strategic Coach',
    description: 'Provides phased action roadmaps, Socratic coaching, and SWOT risk guides.',
    icon: 'Compass',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500/30',
    pdfExamples: [
      "What are some tips for studying effectively?",
      "How to prepare for a software developer technical interview?",
      "Provide a step-by-step career transition plan into AI Engineering."
    ],
    prompts: [
      {
        id: 'p_adv_roadmap',
        name: 'Prompt 1: Actionable Phased Roadmap',
        styleTag: 'Chronological Plan',
        tone: 'Practical / Direct',
        complexity: 'Medium Complexity',
        systemPrompt: 'You are a strategic project manager AI. Provide a clear, chronological phased plan (Phase 1: Days 1-7, Phase 2: Weeks 2-4, Phase 3: Month 2+) with concrete metrics.',
        guidelines: 'Time-bound milestones, daily targets, tracking KPIs.',
        suggestedTemp: 0.4,
        sampleOutput: (input) => `### Actionable Study Roadmap: ${input}\n\n📅 **Phase 1: Foundation (Days 1–7)**\n• Audit current study environment (implement Pomodoro 25/5 technique).\n• Create active recall flashcards for core concepts.\n\n📅 **Phase 2: Deep Practice (Weeks 2–4)**\n• Practice Feynman Technique (teaching concepts to others).\n• Solve timed mock exam questions daily.\n\n📅 **Phase 3: Mastery & Review (Month 2+)**\n• Spaced repetition review sessions every 72 hours.`
      },
      {
        id: 'p_adv_socratic',
        name: 'Prompt 2: Socratic Mentorship',
        styleTag: 'Reflective Coaching',
        tone: 'Empathetic / Guiding',
        complexity: 'High Complexity',
        systemPrompt: 'You are an empathetic executive coach AI. Guide the user by offering perspective, asking 3 thought-provoking Socratic questions, and encouraging mindset growth.',
        guidelines: 'Perspective + 3 Socratic Questions + Mindset Shift.',
        suggestedTemp: 0.6,
        sampleOutput: (input) => `### Socratic Mentorship & Guidance\n\nRegarding "${input}", let us reflect together:\n\n❓ **Question 1:** What is your biggest distraction during deep focus sessions?\n❓ **Question 2:** How do you measure true understanding versus passive reading?\n❓ **Question 3:** What small daily habit would yield a 10x improvement over 30 days?\n\n💡 **Mindset Shift:** Focus on consistency over intensity.`
      },
      {
        id: 'p_adv_swot',
        name: 'Prompt 3: Strategic Risk & SWOT Analysis',
        styleTag: 'Consultative Evaluation',
        tone: 'Consultative / Professional',
        complexity: 'High Complexity',
        systemPrompt: 'You are a business consultant AI. Provide a comprehensive advice breakdown analyzing Strengths, Weaknesses, Opportunities, Threats, and Risk Mitigation steps.',
        guidelines: 'SWOT Grid + Failure Point Identification + Mitigation Matrix.',
        suggestedTemp: 0.4,
        sampleOutput: (input) => `### Strategic SWOT Analysis: ${input}\n\n💪 **Strengths:** High leverage, active learning retention.\n🎯 **Opportunities:** Accelerated mastery and top academic ranking.\n⚠️ **Weaknesses:** Requires initial discipline and habit friction.\n🛑 **Threats:** Digital distractions and burnout.\n\n🛡️ **Mitigation:** Block website distractions and schedule strict rest periods.`
      }
    ]
  }
];

export const MOCK_PREVIOUS_FEEDBACK = [
  {
    id: 'fb-101',
    timestamp: '2026-07-21 14:22',
    funcId: 'f1_qa',
    funcTitle: 'Answering Factual Questions',
    promptName: 'Prompt 3: ELI5 (Explain Like I\'m 5)',
    helpful: 'yes',
    rating: 5,
    tags: ['Clear', 'Creative', 'Well-Structured'],
    comment: 'The analogy about castles and croissants made Paris facts super engaging!'
  },
  {
    id: 'fb-102',
    timestamp: '2026-07-21 15:05',
    funcId: 'f2_summary',
    funcTitle: 'Text Summarization',
    promptName: 'Prompt 1: Executive Summary',
    helpful: 'yes',
    rating: 5,
    tags: ['Accurate', 'Clear', 'Well-Structured'],
    comment: 'Great 3-bullet summary with actionable takeaways.'
  },
  {
    id: 'fb-103',
    timestamp: '2026-07-21 16:40',
    funcId: 'f3_creative',
    funcTitle: 'Creative Content Generation',
    promptName: 'Prompt 3: High-Concept Sci-Fi Pitch',
    helpful: 'yes',
    rating: 5,
    tags: ['Creative', 'Well-Structured'],
    comment: 'The plot twist at the end was phenomenal!'
  },
  {
    id: 'fb-104',
    timestamp: '2026-07-21 17:15',
    funcId: 'f4_advice',
    funcTitle: 'Providing Advice & Guidance',
    promptName: 'Prompt 1: Actionable Phased Roadmap',
    helpful: 'yes',
    rating: 5,
    tags: ['Clear', 'Accurate', 'Well-Structured'],
    comment: 'The Pomodoro and Feynman technique study roadmap was super actionable.'
  }
];
