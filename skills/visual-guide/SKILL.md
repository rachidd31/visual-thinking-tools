---
name: visual-guide
description: Breaks any goal into a visual guide of small pieces, using a fixed framework of eight questions (why, what, which, how, when, how much, what if, today), each drawn as one simple picture. Use whenever someone wants to do, learn, plan, decide or start something and it feels big, vague or overwhelming, such as opening a café, moving home, learning a language, launching an app or preparing for an exam, or says "break this down", "where do I start", "help me plan", "make me a visual guide" or "how do I do this step by step". For one specific diagram use visual-artifact; for the list of design documents a creative production needs use project-blueprint.
---

# Visual guide

Turn a goal into a few small pictures that end in something the person can do today. The guide is theirs: your job is to ask well, cut, and draw. A long, complete plan is a failure here, because nobody starts it.

## 1. Understand the goal

Look first at what you already have: the conversation, and the project files when the goal is about them. Then ask up to three short questions in one message, only where the answer would change the plan. The most useful are usually: what is behind the wish, what is already fixed (date, money, people), and what they have tried or fear. If they want you to go ahead without questions, do so and list your assumptions as guesses.

Write the goal as one plain line under 60 characters that starts with a verb. If it holds two goals, ask which one comes first.

## 2. Choose the red

Pick the one thing that runs through the whole guide and would make it fail if it got lost: the keys in a move, the first customer in a café, the grandmother in learning her language. In each piece, mark the line about it with `* `. At most one per piece, and none where nothing fits.

## 3. Fill in the pieces

Always write **why**, **how** and **today**. Add another only if it would change what the person does. Skip "which" when there is no real choice, "when" when time does not matter, "much" when cost does not matter. Four or five pieces are often better than eight.

| Piece | Question | A line looks like |
| --- | --- | --- |
| `why` | Why do you want it? | `I sleep badly`. Each line answers "why?" about the line above, at least three deep. The last is the real reason. |
| `what` | What is it made of? | `Money: deposit, rent, truck`. Parts don't overlap, and together they cover the goal. |
| `which` | Which way will you go? | `By the park: quiet 3, price 2`. Two to five options, the same qualities for each, 0 to 3 points, more is always better. |
| `how` | What comes first, and then? | `See five homes`. In order, starting with a verb, ending in something visible. |
| `when` | When does it happen? | `Week 2: See five homes` |
| `much` | What does it cost you? | `Truck: $120`. One unit for all lines. `Boxes: ?` when nobody knows yet. |
| `whatif` | What could go wrong? | `The truck is late: start at 8` |
| `today` | What can you do today? | One to three lines. The first takes under 30 minutes and needs nobody's permission. |

Keep to seven lines a piece (five for `which`, three for `today`) and 70 characters a line. Use the person's language and their own words.

Never invent a price, date, statistic or fact. Write `?`, or look it up and say where it came from. Put the assumptions that would change the plan in `guesses`, where the person will see them: at most five, under 160 characters each. Where health, law or serious money is at stake, name in `guesses` the kind of expert to ask. If the goal could harm the person, such as losing weight dangerously fast, say so and offer a safe version of it. If they seem to be in crisis, stop planning and help them reach a person now.

## 4. Save and check

Save as `docs/visual/<goal>.guide.json`, or where the project keeps such files. Don't overwrite another guide.

```json
{
  "goal": "Move to a new home",
  "red": "the keys",
  "pieces": {
    "why": ["My room is loud", "I sleep badly", "I want quiet"],
    "how": ["Set a budget", "See five homes", "Sign the contract", "* Get the keys", "Move in"],
    "today": ["Write down the most I can pay", "Save three homes I like"]
  },
  "guesses": ["You can move within two months"]
}
```

Then run the script in this skill's folder (it needs Node 18 or later):

```bash
node <this skill>/scripts/guide.mjs docs/visual/move.guide.json
```

It checks the guide. If something breaks the framework it lists each problem and writes nothing: fix them and run it again. When all is well it writes `move.guide.html`, a page with every picture, and prints a link that opens the same guide on the website for editing. The link holds the whole guide, so tell the person that anyone who has it can read it.

Without Node, show the pieces as short lists in the chat and say that the pictures were not drawn.

Read it once as the person would. Is the last "why" true for them, or something anyone could say? Could they start the first "today" line right now? If not, fix that first.

## 5. Hand over

In a few lines: the first thing to do today, the guesses they should check, and where the page is. Don't repeat the guide.

Then offer to go one level down. Any line in `what` or `how` that can't be done in one sitting is a goal of its own: break it down the same way in its own file. Stop when the next step is small enough to simply do.

When they come back, open the saved file, mark finished `today` lines with `x `, and write the next one to three.
