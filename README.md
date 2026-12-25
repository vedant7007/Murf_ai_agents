# Murf AI Voice Agents

Eight voice agents built in eight days for the Murf AI Voice Agents Challenge (November 2025). Each one listens, thinks and talks back in real time, and each has a different job: barista, fraud desk, grocery store, dungeon master.

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![LiveKit](https://img.shields.io/badge/LiveKit-Agents-1F2937)
![Murf](https://img.shields.io/badge/Murf-TTS-6D28D9)
![License](https://img.shields.io/badge/License-MIT-green)

## The agents

| Day | Agent | What it does |
| :-- | :-- | :-- |
| [1](./day_1) | **Starter agent** | The base voice loop the other days build on |
| [2](./day_2) | **Coffee shop barista** | Takes an order by voice, insists on a size, confirms the total |
| [3](./day_3) | **WellBot, wellness companion** | Suggests workouts and meals, calculates BMI, water and sleep advice |
| [4](./day_4) | **Active recall coach** | Four agents hand off between triage, learn, quiz and teach-back, with a different voice for quiz and teach-back |
| [5](./day_5) | **Sales rep (SDR)** | Answers company FAQs and saves each lead to JSON |
| [6](./day_6) | **Fraud alert agent** | Verifies the caller with a security question, then updates the case in SQLite |
| [7](./day_7) | **Grocery ordering** | Cart, coupons, "ingredients for a dish", order placement and tracking |
| [8](./day_8) | **Realm of Vroskit** | A voice RPG with a game master, dice rolls, combat, quests and a saved world state |

## How it works

```mermaid
flowchart LR
  You((You)) -- voice --> LK[LiveKit room]
  LK --> STT[Deepgram<br/>speech to text]
  STT --> LLM[LLM + function tools]
  LLM <--> Data[(JSON / SQLite)]
  LLM --> TTS[Murf<br/>text to speech]
  TTS -- voice --> LK
```

Days 1 to 7 use Gemini 2.5 Flash. Day 8 uses Llama 3.3 70B on Groq.

## Run one

You need Python 3.9+, Node 18+, [uv](https://docs.astral.sh/uv/), pnpm, a [LiveKit server](https://github.com/livekit/livekit/releases), and keys for Murf, Deepgram and Gemini.

```bash
git clone https://github.com/vedant7007/Murf_ai_agents.git
cd Murf_ai_agents/day_7

# terminal 1
livekit-server --dev

# terminal 2
cd backend
cp .env.example .env.local     # add your keys
uv sync
uv run python src/agent.py dev

# terminal 3
cd frontend
cp .env.example .env.local     # LiveKit URL, key and secret
pnpm install
pnpm dev
```

Open http://localhost:3000 and start talking.

Two days differ:

- **Day 6** is backend only. Run it from `day_6` with `uv run python src/agent.py console`.
- **Day 8** needs a Groq key instead of Gemini, `uv pip install "livekit-plugins-groq~=1.2"` after `uv sync`, and `npm install --legacy-peer-deps` and `npm run dev` for the frontend.

The full walkthrough is in [day_1/SETUP_INSTRUCTIONS.md](./day_1/SETUP_INSTRUCTIONS.md).

## Credits

Built by [Vedant Idlgave](https://github.com/vedant7007) on top of the official [Murf AI challenge starter](https://github.com/murf-ai/ten-days-of-voice-agents-2025). MIT licensed.
