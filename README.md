# Visual Thinking Tools

> **See the picture you need at each stage, from the first idea to the finished work.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-4285F4?style=for-the-badge&logo=google-chrome)](https://rachidd31.github.io/visual-thinking-tools/)
[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg?style=for-the-badge)](LICENSE)
[![Schema Validation](https://img.shields.io/badge/Schema-JSON%20Schema%202020--12-EA4335?style=for-the-badge&logo=json)](schema.json)

---

## The idea

A good project moves forward one picture at a time. A developer draws a class diagram, then a sequence diagram. An animator draws thumbnails, a storyboard, then key poses. Each picture answers one question, and everyone can see where the work is now.

The site shows 18 of these paths in three groups. Each one follows a single small project from start to finish, and something red leads you through it:

| Make | Learn | Plan |
| :--- | :--- | :--- |
| Software: a coffee app | Math: why a² + b² = c² | Architecture: a tiny house |
| Game: a lighthouse game | Biology: how your heart works | Product: a desk lamp |
| Animation: one rooftop jump, beside stills from famous anime | Space: why the Moon changes shape | Business: a small bakery |
| Film: *A Trip to the Moon* (1902), with the real sketches and frames | History: landing on the Moon, 1969 | Cooking: pizza on Friday |
| Brand: a kite shop | Data: the map that stopped a disease, 1854 | Travel: one day in Kyoto |
| Music: *Ode to Joy*. Press Listen to hear each picture | Writing: an essay about sleep | Sport: one soccer goal |

Every picture is a finished example with real content, never a placeholder. Move with the buttons, the arrow keys or a swipe.

**All tools** lists the full catalog of 391. A tool with a finished example shows it. The others show words only. There you can search, save tools as a checklist, copy a prompt for an AI assistant, and add your own.

---

## 🔌 Use It in Your AI Coding Agent

The catalog also ships as two agent skills:

| Skill | Ask for | You get |
| :--- | :--- | :--- |
| `visual-artifact` | "Make a user journey map for this app", "Which diagram should I use to compare enemy types?" | The right artifact type, made with your content and saved as Markdown, Mermaid, SVG or HTML |
| `project-blueprint` | "What do I need to design before building my indie game?" | A short, ordered checklist of artifacts with dependencies and checkpoints |

**Claude Code**

```
/plugin marketplace add rachidd31/visual-thinking-tools
/plugin install visual-thinking@visual-thinking-tools
```

**Google Antigravity** (CLI)

```bash
agy plugin install https://github.com/rachidd31/visual-thinking-tools
```

**Codex, Cursor, Gemini CLI and other agents that read `SKILL.md`**

```bash
npx skills add rachidd31/visual-thinking-tools
```

Or copy the folders in `skills/` to your project's `.agents/skills/` (Antigravity and others) or `.claude/skills/` (Claude Code).

The reference files inside the skills are generated from `assets/catalog.js`. After changing it, run `node scripts/build-skills.mjs`.

---

## 📁 Repository Structure

```
visual-thinking-tools/
├── index.html                # The paths (GitHub Pages entry point)
├── tools.html                # All 391 tools
├── assets/
│   ├── paths.js              # The steps of each path
│   ├── scenes.js             # Draws every picture and the playable shot
│   ├── scenes-learn.js       # Pictures for the Learn paths
│   ├── scenes-plan.js        # Pictures for the Plan paths
│   ├── cholera.js            # Real map data from London, 1854
│   ├── sound.js              # The song: the music pictures and the Listen button share it
│   ├── reader.js, reader.css # The page that shows one picture at a time
│   ├── catalog.js            # Data for all tools: the only copy you edit
│   ├── app.js, style.css     # The list of all tools
│   ├── history/              # Moon landing photo and 1854 map, public domain
│   ├── film/                 # Public-domain film pictures
│   ├── anime/                # Studio Ghibli stills, see Picture credits
│   └── fonts/                # Mona Sans (SIL Open Font License)
├── skills/                   # Agent skills: visual-artifact, project-blueprint
├── scripts/build-skills.mjs  # Regenerates the skills' catalog from assets/catalog.js
├── .claude-plugin/           # Claude Code plugin and marketplace manifests
├── .antigravity-plugin/      # Google Antigravity plugin manifest
├── schema.json               # JSON Schema (Draft 2020-12) for the catalog
├── categories.txt            # The 391 artifacts by category and stage
└── genData.txt               # Prompt for generating new entries
```

---

## Picture credits

* **`assets/film/`**: pictures from *Le Voyage dans la Lune* (Georges Méliès, 1902), public domain, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Le_Voyage_dans_la_lune_(film)). Most are recolored for this site.
* **`assets/history/`**: Buzz Aldrin on the Moon (Neil Armstrong, NASA, 1969) and John Snow's cholera map (1854), both public domain, from Wikimedia Commons.
* **`assets/cholera.js`**: deaths, pumps and streets from Snow's map, digitized by Rusty Dodson and Waldo Tobler, from the `Snow` data in the R package [HistData](https://cran.r-project.org/package=HistData).
* **`assets/anime/`**: stills © Studio Ghibli and the rights holders named under each picture. The studio offers them on [its website](https://www.ghibli.jp/works/) for free use "within common sense". They are only resized. The MIT license of this repository does not cover them, so check the studio's terms before you reuse them, above all for anything commercial.

---

## 📊 Taxonomy & Covered Disciplines

| Category | Key Artifacts | Typical Workflow Stages |
| :--- | :--- | :--- |
| **Research** | Moodboard, Precedent Study, Reference Sheet, Trend Report, Cultural Context Map | Research, Exploration |
| **Drawing** | Thumbnail Sketch Sheet, Gesture Study, Perspective Grid, Orthographic Turnaround | Ideation, Exploration, Construction |
| **Character** | Character Design Sheet, 360° Turnaround, Model Sheet, Rig Range-of-Motion Sheet | Definition, Construction, Structure |
| **Environment** | Mood Key, Establishing Shot Painting, Greybox Blockout, Top-Down Level Map | Exploration, Definition, Construction |
| **Story** | Beat Sheet, Story Spine, Script Breakdown, Shot List, Storyboard Panel Sequence | Narrative, Structure, Construction |
| **Animation** | Exposure Sheet (X-Sheet), Timing Chart, Key Pose Layout, Walk Cycle Sheet | Structure, Construction, Execution |
| **Motion** | Style Frame, Kinetic Typography, Transition Study, Compositing Layer Stack | Ideation, Definition, Execution |
| **UI/UX** | Information Architecture, Wireframe, User Journey Map, Component Library | Research, Structure, Execution |
| **Brand** | Logo Construction Grid, Typography System Sheet, Brand Architecture Diagram | Definition, Structure, Validation |
| **Games** | Game Design Document (GDD), Level Blockout, Skill Tree, UI/HUD Wireframe | Definition, Structure, Validation |
| **Game Vision** | Game Pillars, Core Gameplay Loop, Player Action Matrix, New Player Experience Map | Ideation, Definition, Structure |
| **Game Combat** | Enemy Archetype Matrix, Behavior Tree, Boss Phase Diagram, Frame Data Sheet | Definition, Structure, Construction |
| **Game Levels** | Level Beat Chart, Lock-and-Key Map, Sightline & Cover Map, Puzzle Dependency Chart | Structure, Construction, Validation |
| **Game Narrative** | World Bible, Quest Design Sheet, Dialogue Tree, Ending Matrix | Definition, Structure, Construction |
| **Game Economy** | Economy Flow Diagram, XP Curve, Loot Table, Crafting Recipe Matrix | Structure, Construction, Validation |
| **Game Testing** | Difficulty Curve, Time-to-Kill Chart, Playtest Plan, Death Heatmap | Validation, Construction, Execution |
| **Infoviz** | Sankey Diagram, Gantt Chart, Heat Map, Process Swimlane Diagram | Structure, Execution, Communication |
| **Handoff** | Design Spec (Redlines), Asset Manifest, Pipeline Diagram, QA Bug Template | Communication, Structure, Validation |
| **Sound & Music** | Sound Palette, Foley Cue Sheet, Temp Track Playlist, Leitmotif Chart | Exploration, Definition, Construction |
| **Learning & Science** | Mind Map, Labeled Diagram, Visual Proof, Dot Map, Cause-and-Effect Chain | Research, Exploration, Validation |
| **Places & Everyday Plans** | Floor Plan, Exploded View, Route Map, Backward Timeline, Tactics Board | Structure, Construction |

---

## 🛠️ Data Model & Schema

Each tool object adheres strictly to [`schema.json`](schema.json):

```json
{
  "n": "Thumbnail Sketch Sheet",
  "c": "drawing",
  "s": "Ideation",
  "f": "panels",
  "p": "Rapid, low-fidelity conceptual drawings exploring volumetric massing, silhouette, and fundamental compositional structure.",
  "i": "Core design brief requirements, bounding envelope constraints, and functional component footprints.",
  "o": "Single canvas containing 20-50 small, energetic structural studies exploring diverse formal directions.",
  "st": "Monochrome loose sketches arranged in a dense contact sheet layout focusing entirely on contour and negative space.",
  "ex": "Executing 40 thumbnail sketches in 60 minutes to discover an aggressive form factor for a sci-fi tactical transport craft."
}
```

---

## 🚀 Deployment & Running Locally

### 1. GitHub Pages (1-Click Hosting)
1. Push this repository to GitHub.
2. In **Settings** $\to$ **Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
3. Your toolkit is instantly live at `https://<username>.github.io/<repo-name>/`.

### 2. Local Preview
Because this app is 100% static:
* **VS Code**: Right-click `index.html` $\to$ **Open with Live Server**.
* **Python**: `python -m http.server 8000` (open `http://localhost:8000`).
* **Node.js**: `npx serve .`

---

## 📜 License

Distributed under the [MIT License](LICENSE). Open-source for designers, engineers, and creators worldwide.
