// The four paths. Each step is one picture and the one question it answers.
// "tool" is the matching entry in catalog.js, so the list of all tools can show the same picture.
window.PATHS = [
  { id: "software", name: "Software", goal: "A coffee app", red: "the order", steps: [
    { id: "storymap", name: "Story map", ask: "What do people need to do?", tool: "User Story Map" },
    { id: "flow", name: "User flow", ask: "Which steps do they take?", tool: "User Flow Diagram" },
    { id: "wireframe", name: "Wireframe", ask: "What is on each screen?", tool: "Wireframe (Low-Fidelity)" },
    { id: "classes", name: "Class diagram", ask: "Which things exist, and what can they do?", tool: "Class Diagram (UML)" },
    { id: "sequence", name: "Sequence diagram", ask: "Who talks to whom, and when?", tool: "Sequence Diagram (UML)" },
    { id: "states", name: "State diagram", ask: "What can happen to an order?", tool: "State Machine Diagram" },
    { id: "erd", name: "Database diagram", ask: "What do we store?", tool: "Database ERD" },
    { id: "architecture", name: "Architecture", ask: "What runs where?", tool: "System Architecture Diagram" },
    { id: "kanban", name: "Task board", ask: "Where are we right now?", tool: "Sprint Board/Kanban Board" },
    { id: "live", name: "The app", ask: "Finished. The order arrives." }] },
  { id: "game", name: "Game", goal: "A lighthouse game", red: "the lamp", steps: [
    { id: "loop", name: "Core loop", ask: "What does the player do again and again?", tool: "Core Gameplay Loop Diagram" },
    { id: "enemies", name: "Counter matrix", ask: "What beats each enemy?", tool: "Ability Counter Matrix" },
    { id: "brain", name: "Enemy states", ask: "How does an enemy think?", tool: "Enemy State Machine" },
    { id: "level", name: "Level map", ask: "Where does it happen?", tool: "Top-Down Level Map" },
    { id: "curve", name: "Difficulty curve", ask: "When does it get hard?", tool: "Difficulty Curve" },
    { id: "tree", name: "Skill tree", ask: "How does the player grow?", tool: "Skill Tree/Progression Chart" },
    { id: "hud", name: "Screen layout", ask: "What does the player see?", tool: "UI/HUD Wireframe" },
    { id: "play", name: "The game", ask: "Finished. The lamp holds the night back." }] },
  { id: "animation", name: "Animation", goal: "One rooftop jump", red: "the scarf", steps: [
    { id: "thumbs", name: "Thumbnails", ask: "Which idea is strongest?", tool: "Thumbnail Sketch Sheet",
      film: { src: "assets/anime/howl045.jpg", name: "Howl's Moving Castle", why: "One clear shape against the sky.", credit: "© 2004 Diana Wynne Jones/Hayao Miyazaki/Studio Ghibli, NDDMT" } },
    { id: "model", name: "Model sheet", ask: "What does she look like from every side?", tool: "Character Turnaround (360°)",
      film: { src: "assets/anime/majo006.jpg", name: "Kiki's Delivery Service", why: "Kiki looks the same in every shot.", credit: "© 1989 Eiko Kadono/Hayao Miyazaki/Studio Ghibli, N" } },
    { id: "board", name: "Storyboard", ask: "What happens, and in what order?", tool: "Storyboard Panel Sequence",
      film: { src: "assets/anime/chihiro020.jpg", name: "Spirited Away", why: "One picture asks: who is that?", credit: "© 2001 Hayao Miyazaki/Studio Ghibli, NDDTM" } },
    { id: "layout", name: "Layout", ask: "Where is the camera?", tool: "Animation Layout Pass",
      film: { src: "assets/anime/chihiro042.jpg", name: "Spirited Away", why: "A low, still camera makes the ride quiet.", credit: "© 2001 Hayao Miyazaki/Studio Ghibli, NDDTM" } },
    { id: "keys", name: "Key poses", ask: "Which drawings tell the story?", tool: "Key Pose Layout",
      film: { src: "assets/anime/mononoke034.jpg", name: "Princess Mononoke", why: "You feel the charge from one drawing.", credit: "© 1997 Hayao Miyazaki/Studio Ghibli, ND" } },
    { id: "tween", name: "Inbetweens", ask: "What fills the gaps?", tool: "In-Between Sheet",
      film: { src: "assets/anime/totoro018.jpg", name: "My Neighbor Totoro", why: "One moment inside a single step.", credit: "© 1988 Hayao Miyazaki/Studio Ghibli" } },
    { id: "timing", name: "Timing", ask: "How fast does it move?", tool: "Timing Chart", play: true,
      film: { src: "assets/anime/majo011.jpg", name: "Kiki's Delivery Service", why: "Slow movement feels like gliding.", credit: "© 1989 Eiko Kadono/Hayao Miyazaki/Studio Ghibli, N" } },
    { id: "final", name: "The shot", ask: "Finished. She jumps.", play: true,
      film: { src: "assets/anime/howl004.jpg", name: "Howl's Moving Castle", why: "A walk above the rooftops.", credit: "© 2004 Diana Wynne Jones/Hayao Miyazaki/Studio Ghibli, NDDMT" } }] },
  { id: "film", name: "Film", goal: "A Trip to the Moon, 1902", red: "the rocket", steps: [
    { id: "rough", name: "Rough sketch", ask: "What is the one picture people will remember?", tool: "Comp Sketch" },
    { id: "sketch", name: "Key art", ask: "How should it feel?", tool: "Visual Target/Key Art" },
    { id: "arc", name: "Story arc", ask: "When does the tension rise?", tool: "Plot Structure Diagram" },
    { id: "set", name: "Set", ask: "How big is it, and where do people stand?" },
    { id: "board", name: "Shot sequence", ask: "What happens, and in what order?" },
    { id: "final", name: "The film", ask: "Finished. This print was colored by hand." }] }
];
