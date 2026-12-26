---
name: visual-artifact
description: Chooses and creates visual thinking artifacts such as moodboards, storyboards, user journey maps, enemy matrices, level maps, difficulty curves, SWOT grids, skill trees, shot lists, brand sheets, roadmaps and architecture diagrams, using a catalog of 450 production-grade types. Use whenever the user wants a chart, sheet, board, map, matrix, canvas or diagram that defines, compares, sequences or communicates an idea, asks which artifact or diagram fits a problem, or wants an idea laid out visually, even if they never say "artifact". For a whole project's ordered set of artifacts, use project-blueprint instead. To break a personal goal or plan into small steps, use visual-guide.
---

# Visual artifact

Turn an idea into the right visual document, filled with the user's real content.

## 1. Choose the type

Read [references/index.md](references/index.md): every artifact name, grouped by category, with its workflow stage. Then open `references/<category>.md` for the one or two categories that fit, and read the full entry of your candidates. Each entry gives the purpose, inputs, output, structure and an example. There is no need to load other categories.

Choose by the question the user needs answered, not by keyword:

| The question is about | Shape that answers it |
| --- | --- |
| How options compare | matrix, grid, 2x2 |
| What happens next, and what if | flow, state machine, journey |
| How something changes over time | curve, timeline, chart |
| Where things are | map, blockout, floor plan |
| What contains or depends on what | tree, architecture, node graph |
| How it should look or feel | board, style frame, sheet |
| What was decided | brief, bible, spec |

- The user named a type: use it. Mention a better fit in one line only if theirs would not answer their question.
- The user asked which to use: recommend one, say why, name at most two alternatives and when each would win. Stop there unless they also want it made.
- No entry fits (the catalog is not exhaustive): make the standard industry artifact and say it is not from the catalog.

## 2. Gather the content

Look in the project first: docs, code, data and the conversation often hold the inputs the entry lists. Ask only for what would change the result and cannot be found, in one short message. Otherwise continue and mark your assumptions as assumptions inside the artifact, so nobody mistakes them for decisions.

The entry's **Example** shows the expected level of detail. It is somebody else's project: never carry its facts into the user's artifact. Do not invent research findings, metrics, quotes or prices either; leave a labelled blank that says what to collect.

## 3. Make it

Read [references/making.md](references/making.md) for the format to use for each shape and the quality checks. Use the entry's **Structure** as the layout.

Save to a file where the project keeps such documents, otherwise `docs/visual/<artifact-name>.<ext>`. Do not overwrite an existing file without checking what it is.

## 4. Hand over

Say where the file is, what it shows that was not obvious before (the gap, the conflict, the outlier), and which assumptions need confirming. Do not repeat the contents.
