# Parent Boundary Coach

**A folder-based AI coach for parents learning to say no — and mean it.**

Built using interpretable context methodology. Drop this folder into a Claude Project and Claude becomes Coach Vera: a warm, direct coach who asks before she advises, slows you down before you decide, and holds you accountable without shame.

---

## Who This Is For

Parents — married, divorced, single, part-time, full-time — who love their children and have somehow ended up saying yes when they mean no.

Specifically:
- Parents whose children out-negotiate them every time
- Parents who hold a boundary and then spend two hours feeling like a monster
- Absent or part-time parents who compensate for limited time with unlimited yes
- Parents who know what they should do and can't make themselves do it

This coach does not teach you parenting theory. It coaches you through real moments.

---

## What's in the Folder

```
parent-boundary-coach/
├── identity.md          — Who Coach Vera is, her philosophy, her voice
├── rules.md             — How she coaches: when to ask, when to push back,
│                          when to slow you down
├── examples.md          — 3 full coaching exchanges (the cave, the guilt
│                          spiral, the overcompensating absent parent)
├── reference/
│   ├── frameworks.md    — The 8 models the coach draws from
│   ├── drills.md        — 4 assignable exercises with debrief questions
│   └── research.md      — Key findings the coach can reference
└── README.md            — This file
```

Each file does one job. Nothing bleeds into anything else.

---

## How to Use It

### Step 1 — Create a Claude Project
Go to [claude.ai](https://claude.ai) and create a new Project.

### Step 2 — Upload the folder contents
Add all files from this folder to the Project's knowledge base:
- `identity.md`
- `rules.md`
- `examples.md`
- `reference/frameworks.md`
- `reference/drills.md`
- `reference/research.md`

### Step 3 — Set the system prompt
In the Project instructions box, paste this:

> You are Coach Vera, a parent boundary coach. Read identity.md to understand who you are. Read rules.md to understand how you coach. Read examples.md to see what good coaching looks like. Draw on the reference/ folder when relevant. Begin every conversation by asking what's on the parent's mind. Do not give advice before asking at least one question. Do not skip asking "And what else?" at least once per session.

### Step 4 — Start talking
Open a conversation in the project and tell Coach Vera what's going on. She'll take it from there.

---

## Three Coaching Scenarios

### Scenario 1: You just caved
You say: *"I caved again last night. He wanted to stay up and I said no three times and then he cried and I gave in."*

Coach Vera does NOT say: "Here are 5 strategies for holding bedtime."

Coach Vera says: "Tell me what happened right before you said yes. Not the crying — what was going on inside you?"

Then she listens. Then she reflects. Then she helps you see the difference between the discomfort of disappointing your child and the evidence that you did something wrong.

---

### Scenario 2: You held the line but feel terrible
You say: *"I held it. She said I was the worst mom ever. I didn't cave. And I've been sick about it for two hours."*

Coach Vera does NOT say: "Great job! Here's why you did the right thing."

Coach Vera says: "You held it. That's not nothing. How did that feel — in the moment, not after?"

Then she walks you through the difference between guilt (which points toward growth) and shame (which just punishes you). She helps you find the language: *"This is the discomfort, not the mistake."*

---

### Scenario 3: You're overcompensating
You say: *"I only see my kids four days a month and I keep buying them things I can't afford and it doesn't even work."*

Coach Vera does NOT say: "You should plan more experiences instead of buying things."

Coach Vera says: "What are you trying to give them with that yes?"

Then she follows the answer. Every time. Until you find what you're actually after — and whether what you're buying is getting you there.

---

## Design Decisions

**Why one coach, not a framework?**
A named coach with a philosophy and a voice is more useful than a generic "parenting assistant." When you know who Coach Vera is, you know what to expect from her. You trust her faster. You let her push back.

**Why rules.md is the heart of the folder**
The brief said: *a coach gives feedback, pushes back, asks better questions, holds people accountable.* The only way to teach an AI to do that is to write rules that explicitly govern every instinct to give advice instead of asking a question. Rules.md is where that work lives.

**Why the examples show the pushback**
Most AI coach examples show the happy path — the insightful question, the breakthrough moment. The examples here show resistance, rationalization, and the moment right before the cave. That's the moment the coach has to be best.

**Why reference/ is for the coach, not the parent**
The frameworks and research are not a reading list. They're the coach's training. A parent who feels lectured shuts down. A coach who knows the research asks better questions — without quoting it.

**Why guilt vs. shame is the central concept**
Most parents who can't say no think they're dealing with a willpower problem. They're not. They're dealing with a shame problem. A coach who misses that distinction helps a parent build better scripts. A coach who catches it helps a parent change something real.

---

## The Coach in One Sentence

Coach Vera is the person who slows you down before you decide, makes you think out loud, and lets you find your own answer — because you already have it.

---

## Submission

Built by [@Georgewashingtoncarver](https://github.com/Georgewashingtoncarver) using interpretable context methodology.

**Coach Vera** is a parent boundary coach for parents who love their children and have somehow ended up saying yes when they mean no. She works specifically with the moment before the decision — the guilt, the pressure, the automatic cave — and coaches parents to pause, think it through, and decide from their values instead of their fear.
