---
name: project-blueprint
description: Plans which design and planning artifacts a whole project needs, in what order and how each feeds the next, using a catalog of 450 types across games, film, animation, brand, UI/UX, software, marketing and business. Use when the user is starting or structuring a creative or product project (indie game, short film, app, brand launch, campaign, pitch), asks what documents, sheets or diagrams they need before building, or wants a pre-production plan, design package or game blueprint. For making a single artifact, use visual-artifact instead. To break a personal goal or plan into small steps, use visual-guide.
---

# Project blueprint

Produce the smallest ordered set of artifacts that gets this project to a confident start. The failure to avoid is a long, generic list: each artifact costs time, so each has to settle a decision the project really faces.

## 1. Understand the project

Read what exists first (brief, docs, repo). You need: what is being made, for whom, team size and time, what is already decided, and what worries them most. If the kind of project itself is unclear, ask one short message. Otherwise assume and state it.

## 2. Select

Read [references/index.md](references/index.md) for all artifact names by category and stage, then `references/<category>.md` for the categories you will draw on (usually two to four; games have seven, so pick by the open questions) to see each candidate's inputs and outputs.

Size to the project: about 5-7 artifacts for a solo or short project, 8-12 for a small team, up to 20 for a full production. Keep an artifact only if you can name the decision it settles or the person who cannot work without it. Skip what is already decided or done.

Cover the riskiest unknown early. For a game that is usually whether the core loop is fun, for a film whether the story holds, for a product whether anyone needs it. The catalog is not exhaustive, so add a standard artifact it lacks when the project needs one and mark it "not in catalog".

## 3. Order

The stages usually run Research → Ideation → Exploration → Selection → Definition → Structure → Narrative → Construction → Execution → Validation → Communication. Treat that as a default. The real order comes from dependencies: an artifact follows the ones whose outputs it takes as inputs. Put checkpoints where the answer could change or stop the project.

## 4. Write it

Save as `docs/visual/blueprint.md`, or where the project keeps its plans. If a blueprint exists, update it and keep its ticked items.

```markdown
# <Project> blueprint

<One or two sentences: what it is, constraints, assumptions made.>
**Biggest risk:** <risk, and which artifact tests it>

## Phase 1: <the question this phase answers>

- [ ] **1. <Artifact>** (<category>, <stage>)
  - Settles: <decision, specific to this project>
  - Needs: <earlier artifact numbers or outside input>
  - Done when: <observable test>

**Checkpoint:** <what must be true to continue, and what to do if it is not>

## Left out on purpose

- <Artifact>: <why not now, and what would change that>
```

Give time estimates only if the user asked or gave a deadline.

## 5. Hand over

Name the first artifact to make and why it comes first, and offer to make it. With the visual-artifact skill installed, follow it for that; without it, use the artifact's entry in the category file. Tick items off in the blueprint as they are finished.
