# Making the artifact

## Pick the format

Honour the format the user or project already uses. Otherwise:

| Shape | Format |
| --- | --- |
| Matrix, checklist, brief, bible, shot list | Markdown with tables |
| Flow, state machine, sequence, ERD, Gantt, simple tree | Mermaid in a Markdown file |
| Curve, 2x2, spatial map, radial or positioned diagram | SVG |
| Board, canvas, sheet, dashboard, anything combining several panels | One self-contained HTML file |
| Data someone will keep editing (budget, asset list) | CSV, plus a visual if it helps |

Position carries meaning in maps, curves and 2x2s, so Mermaid's automatic layout is wrong for them.

## Artifacts that are really pictures

Paintings, character sheets, turnarounds, key art and photo moodboards need drawing or images. Code can lay out the sheet but cannot supply the art, and crude SVG figures mislead more than they help.

- An image generation tool is available: use it for the art, then lay it out as the entry's Structure says.
- None is available: deliver the sheet as a layout with labelled frames, plus one ready-to-paste image prompt per frame. Say plainly that the art is still to be made.

An image prompt states subject, view or framing, composition from the Structure, medium and style, lighting, palette and aspect ratio. Repeat the same character or location description word for word across frames, since image models have no memory between prompts. Leave out filler such as "8k, masterpiece" and living artists' names.

## Quality

- One question per artifact. Its title states the subject; if there is a finding, state it beside the title.
- Rows, columns and axes are labelled, with units and direction ("Difficulty, 1-10"). Scales are defined once and used the same way throughout.
- Every cell or node earns its place. An empty matrix cell is often the insight, so show it as a gap instead of padding it.
- Colour carries one meaning, has a legend, and is never the only signal.
- Curves drawn from judgement and not data are labelled as intended or estimated.
- HTML and SVG: no external scripts, fonts or images; readable text (12px or more at display size); real contrast; HTML fits a phone, with wide tables scrolling inside their own container.

## Check before handing over

Render HTML, SVG or Mermaid and look at it if a browser or renderer is available: overlapping labels and clipped text do not show in source. If you could not render it, say so. For Mermaid, quote labels that contain brackets, colons or slashes. For curves and charts, recompute a couple of plotted positions from the values.
