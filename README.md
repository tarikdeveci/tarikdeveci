<a href="https://www.tarikdeveci.com/">
  <img width="100%" src="./assets/header.svg" alt="Tarık Deveci, AI Product Engineer. I build systems that perceive, decide, and ship." />
</a>

I'm Tarık, an AI Product Engineer at Propose (UK) and a 2026 Software Engineering graduate. I learn a new domain fast, turn it into a working product, and stay accountable for it after launch.

Open to roles in İstanbul, İzmir and remote.

[Website](https://www.tarikdeveci.com/) · [CV](https://www.tarikdeveci.com/assets/Tarik-Deveci-CV-AI-Engineer.pdf) · [LinkedIn](https://www.linkedin.com/in/tarik-deveci) · [Email](mailto:tariikdevecii@gmail.com)

## Selected work

| Project | What it does | Built with |
| --- | --- | --- |
| **[PreventA](https://www.tarikdeveci.com/projects/preventa/)** | Process safety software for HAZOP and LOPA studies. Its assistant cites its sources, and suggestions stay separate from approved decisions. [Live](https://prevent-a.vercel.app/) · [Code](https://github.com/tarikdeveci/PreventA) | FastAPI, PostgreSQL, pgvector, React |
| **[LifeOS](https://www.tarikdeveci.com/projects/lifeos/)** | Planning, nutrition and training in one app. I designed, built and launched it solo. [Web](https://lifeos.tr/) · [App Store](https://apps.apple.com/tr/app/id6789708836) · [Google Play](https://play.google.com/store/apps/details?id=tr.lifeos.app) · [Code](https://github.com/tarikdeveci/LIFEOS) | Next.js, React Native, Expo, Supabase |
| **[Octostra](https://www.tarikdeveci.com/projects/octostra/)** | Picks the 3 to 5 tasks to focus on now and shows why. It uses rules and transparent scoring, not a black box LLM. [Live](https://octostra.vercel.app/) · [Code](https://github.com/tarikdeveci/octostra) | FastAPI, PostgreSQL, React, Docker |
| **[DebateAI](https://www.tarikdeveci.com/projects/debateai/)** | Market entry strategy engine where AI agents debate the options, challenge assumptions and write a playbook. [Code](https://github.com/tarikdeveci/debateai) | Next.js, LLM pipeline, Three.js |

## Thesis: DetectIQ

I fine-tuned Meta's SAM3 with LoRA to segment bridge and structural damage on DACL10K, training 0.25% of its 842M parameters. Mean validation IoU is 0.56 across 19 classes. The model runs in a FastAPI and React inspection app.

[Live](https://detectiq.com.tr) · [Case study](https://www.tarikdeveci.com/projects/detectiq/)

## Open source and side projects

- **[agent-os](https://github.com/tarikdeveci/agent-os)**: one source of truth for 21 AI subagents, compiled for both Claude Code and OpenAI Codex. A local hub routes jobs and runs workers behind an approval step.
- **[outreachos](https://github.com/tarikdeveci/outreachos)**: self-hostable job search outreach. A separate LLM call checks every draft for invented claims, and nothing is sent without a human decision.
- **[edgelab](https://github.com/tarikdeveci/edgelab-research)**: trading research lab, still in development. Hypotheses are registered before testing and the LLM agent trades on paper only. No strategy has passed yet. Not investment advice.

## Engineering case builds

Each one was built in a week or less. The READMEs cover the decisions and tradeoffs.

- **[notification-engine](https://github.com/tarikdeveci/notification-engine)** (Go, 3 days): SMS, email and push delivery with Postgres as the queue and a Redis rate limit shared across replicas.
- **[remote-config-platform](https://github.com/tarikdeveci/remote-config-platform)** (TypeScript, 1 week): mobile app config targeted by country, with optimistic locking for writes and reads served from memory.
- **[yaprak](https://github.com/tarikdeveci/yaprak)** (Expo, 4 days): plant identifier that says when it is unsure and asks for a better photo.
- **[mise](https://github.com/tarikdeveci/mise)** (TypeScript, 1 week): meal logging from text or a photo, with nutrition values that always come from a food database.

## Experience

- **Propose (UK)**, AI Product Engineer, part-time and remote, 2026 to now. Pose estimation pipeline for a 1,000-exercise physiotherapy library, with a vision auditor and 180 automated tests.
- **Hepsijet**, Software Engineering Intern, 2025. Java and Spring Boot work on package logistics microservices.
- **MuniGo**, Co-Founder & Lead Software Developer, 2024 to 2025. Voice AI call center and CRM for municipalities. Cut response latency from about 7s to 1.5s and TTS cost by about 80%.
- **AtıkNakit**, Junior Full-Stack Developer, 2024. Cut API response times by about 25% across 6 modules.
- **Detay İnovasyon**, Software Developer, 2022 to 2023. Carbon footprint platform for 3 industrial clients.

## Tools I use

- **AI:** LLM agents, evaluation, hybrid RAG, LoRA / PEFT, PyTorch, Amazon Bedrock
- **Backend:** Python, FastAPI, Django, Java / Spring Boot, Node.js, PostgreSQL
- **Web and mobile:** TypeScript, React, Next.js, React Native / Expo, Flutter
- **Delivery:** Docker, AWS, GitHub Actions, Jenkins, pytest, JUnit

<img width="100%" src="./assets/skyline.svg" alt="Skyline of my GitHub contributions in the last year" />
