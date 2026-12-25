---
name: Put a Tumbler On It
description: A steel tumbler of coffee on a red oxide floor, and a printed sheet that only the steel can read.
colors:
  red-oxide: "#8a2417"
  oxide-deep: "#5a130b"
  ink: "#191522"
  paper-white: "#ffffff"
  chosen-yellow: "#ffd21f"
  heading-red: "#b3200f"
  disabled-face: "#c9a59d"
  disabled-on-deep: "#d9aaa2"
  placeholder-grey: "#6d6675"
  steel-fill: "#d9dde1"
  poster-red: "#d5151c"
  poster-green: "#0f8a4b"
  poster-blue: "#1c4fc4"
typography:
  display:
    fontFamily: "Coiny, sans-serif"
    fontSize: "clamp(2.6rem, 4.7vw, 4.3rem)"
    fontWeight: 400
    lineHeight: 0.95
  headline:
    fontFamily: "Coiny, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 400
    lineHeight: 1.02
  title:
    fontFamily: "Coiny, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.02
  status:
    fontFamily: "Coiny, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.15
  entry:
    fontFamily: "Coiny, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  lead:
    fontFamily: "Albert Sans, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.42
  body:
    fontFamily: "Albert Sans, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Albert Sans, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.7
rounded:
  control: "0.4rem"
  circle: "50%"
spacing:
  tight: "0.55rem"
  control-gap: "0.6rem"
  group: "1.1rem"
  side: "clamp(1rem, 3vw, 3rem)"
components:
  button-print:
    backgroundColor: "{colors.chosen-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "3.2rem"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "3.2rem"
  button-go-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
  button-go-disabled:
    backgroundColor: "{colors.disabled-face}"
    textColor: "{colors.oxide-deep}"
  button-floor:
    backgroundColor: "{colors.oxide-deep}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.75rem"
  button-floor-hover:
    backgroundColor: "{colors.ink}"
  button-floor-disabled:
    textColor: "{colors.disabled-on-deep}"
  input-words:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    typography: "{typography.entry}"
    rounded: "{rounded.control}"
    padding: "0.3rem 1rem 0"
    height: "3.2rem"
---

# Design System: Put a Tumbler On It

## Overview

**Creative North Star: "The Red Oxide Table"**

The screen is a polished red oxide floor with a printed sheet and a steel tumbler of coffee standing on it. That scene is the interface. Type and controls sit straight on the floor with no panel behind them, and the pictures bring most of the colour.

The voice is playful, exact and at home. Chunky rounded headings sit beside a plain reading face. The page is flat: all depth comes from the ray-traced scene. It is not an optics lab demo, a coffee brand site or a grey 3D viewer.

Below the first screen the page turns into white paper with ink type, for measuring a tumbler and reading how the trick works.

**Key Characteristics:**
- Red floor above, white paper below.
- One yellow, for what is chosen and for Print.
- Coiny for the title, headings, typed words and the line that reports what the steel shows.
- Circles for pictures and pen colours, lightly rounded rectangles for actions.
- The reflection is traced ray by ray, never faked.

## Colors

A warm two-ground palette, red oxide and white paper, with near-black ink and one signal yellow.

### Primary
- **Red Oxide** (red-oxide): the page ground and the floor, and the browser theme colour.
- **Chosen Yellow** (chosen-yellow): the selected picture and its name, an active Draw or Photo circle, the filled words box's outline, the Print button, text selection, and the ground behind typed words.

### Secondary
- **Heading Red** (heading-red): the two working headings on paper (measuring, and using a real tumbler) and the range sliders' accent.

### Neutral
- **Paper White** (paper-white): type and outlines on the floor, the reading section's ground, the input and the secondary button.
- **Ink** (ink): type on paper and on yellow, hover fill on buttons, the footer rule, and everything printed as text or line on the sheet.
- **Deep Oxide** (oxide-deep): the two buttons on the floor, the fallback notice, and text on a disabled button.
- **Disabled Face** and **Disabled On Deep** (disabled-face, disabled-on-deep): the two disabled states.
- **Placeholder Grey** (placeholder-grey): the words box's prompt.
- **Steel Fill** (steel-fill): the tumbler's side view beside the sliders.

### Picture paint
The built-in pictures and the pen use flat poster paint: poster-red, poster-green, poster-blue and ink, plus white. Each picture adds its own ground and details (the auto's pink, the elephant's teal). These belong to the artwork, not to the interface.

### Named Rules
**The One Yellow Rule.** Yellow on the interface means chosen, or print. It does not decorate.

**The Ground Colour Rule.** The round mat on the sheet takes the picture's own ground colour, sampled from the edge of a built-in picture or a photo, yellow behind typed words, white on a clean sheet. The interface palette does not tint it.

## Typography

**Display Font:** Coiny (with sans-serif), Latin and Tamil subsets, self-hosted.
**Body Font:** Albert Sans (with sans-serif), weights 500 and 700, self-hosted.

**Character:** Coiny is fat, round and cheerful, used at one weight. Albert Sans stays quiet and clear.

### Hierarchy
- **Display:** the page title, balanced; a fixed 2.75rem on narrow screens.
- **Headline:** the two working headings on paper.
- **Title:** the other headings on paper.
- **Status:** the live sentence about the reflection, at most 19rem wide; 1.0625rem and unrestricted on narrow screens.
- **Entry:** what the reader types into the words box.
- **Lead:** the three sentences under the title; body size on narrow screens.
- **Body:** reading text. Weight 700 marks buttons, readings and warnings.
- **Label:** picture names under the circles.

### Named Rules
**The Steel Speaks Rule.** Coiny is for names, headings, the reader's words and what the steel is doing. Instructions and controls stay in Albert Sans.

## Layout

The first screen is one full-viewport room (100svh, at least 44rem) filled by the canvas. A 22.5rem column of title and choices floats at the left, one side margin in. The status line and floor buttons run along the bottom to the right of it. The scene is centred in the space the column leaves.

The paper section is a six-column grid: the measuring block spans four, the other blocks two each, and the footer the full width. Its gaps are 3rem by clamp(1.6rem, 3.4vw, 3.4rem).

At 900px and below, the room becomes a single column in this order: title and lead, canvas (min(108vw, 56svh) high), status and floor buttons, picture circles, drawing pad, words, print and save. The paper grid collapses to one column.

The printed sheet is A4 with no page margin. From the top: the title in Coiny, a round mat in the picture's ground colour (at least 9.6cm radius, at most 9.9cm) carrying the distorted picture around a white circle labelled for the tumbler, an arrow and "Sit here", then small Albert Sans notes, a 5cm check line and the page address. Outside the mat the paper stays white.

## Elevation & Depth

The interface has no box shadows. Layers are told apart by solid fills and outlines. Shadow, gloss and reflection exist only inside the ray-traced scene: one soft sun shadow, a contact darkening under the tumbler and a polished floor.

**The Flat Controls Rule.** If it is a control or a block of text, it casts no shadow.

## Shapes

Two forms. Pictures and pen colours are circles, ringed in white, echoing the tumbler's foot and the mat. Buttons and inputs are rectangles with a small radius (control). The drawing pad is a square with a 4px white border and no radius.

A dashed ring marks a circle that waits for the reader's own picture. Chosen circles carry a 4px yellow outline (3px on pen swatches) set 2px off the edge. Keyboard focus is a 3px white outline at 3px offset, ink on paper.

## Components

### Buttons
Solid, bold and plain, at least 2.75rem high.
- **Print:** yellow with ink text, wider than its neighbour (1.7 to 1). **Save:** white with ink text.
- **Floor buttons** (lift, back to the front): deep oxide with white text, kept on one line.
- **Clean sheet:** transparent with a 3px white border.
- **States:** hover turns the fill ink and the text white. Disabled states use the disabled colours and the default cursor.

### Picture circles
Five equal columns, each a circle over a name. Built-in pictures show the artwork itself inside a 4px white ring. Photo and Draw have a dashed ring around a single mark. Hover turns the ring yellow. A chosen picture gets the yellow outline, an ink inner ring and a bold yellow name; an active Photo or Draw turns yellow.

### Inputs
- **Words box:** white, borderless, Coiny. While its words are on the sheet it wears a 4px yellow outline.
- **Sliders:** native range inputs with the heading-red accent, a label at left and a bold tabular reading at right.
- **Pen swatches:** 2.75rem circles with a 3px white ring.

### The floor and tumbler
The signature component. It opens with the tumbler coming down onto its circle as the view settles. Drag or arrow keys walk round it, Home returns to the front, and it can be lifted off. A live sentence says what the reflection is doing. With reduced motion, changes jump instead of easing. Without WebGL 2 the floor gives way to a notice and the sheet can still be printed.

## Do's and Don'ts

### Do:
- **Do** keep the tumbler as the main thing on the first screen, with type and controls straight on the floor.
- **Do** keep yellow for the chosen thing and for Print.
- **Do** draw new pictures in flat poster paint with heavy ink outlines on a single bright ground.
- **Do** say in words what the reflection is doing, and say what has not been tried.
- **Do** make anything that moves jump into place for readers who ask for less motion.

### Don't:
- **Don't** paint the reflection by hand; it is traced from the sheet or it is not shown.
- **Don't** add box shadows, cards or panels behind the first screen's text.
- **Don't** let it drift towards an optics lab demo, a coffee brand site or a grey 3D viewer.
- **Don't** print tumbler instructions without the 5cm check line that proves the scale.
