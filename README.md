# Put a Tumbler On It

![A steel coffee tumbler comes down onto a printed smear, and an auto-rickshaw appears in the steel](media/put-a-tumbler-on-it.gif)

**[Make a sheet](https://tringytrongy.github.io/put-a-tumbler-on-it/)**

Print a smeared sheet. Stand your steel filter-coffee tumbler on the circle. The picture is in the steel.

Pick an auto, a kolam or an elephant, type your own words, use a photo, or draw on it and watch the tumbler while you do.

## How it works

- For each dot of the picture I follow the light backwards: from the eye, through the picture, to the wall of the tumbler, off it, and down to the paper. That is where the ink goes. It is all in [src/mirror.js](src/mirror.js).
- A tumbler is wider at the mouth, so its wall faces slightly down. That pulls the picture in closer than a straight cylinder would. The page takes the size of yours.
- The tumbler on the page is not told what the picture is. A shader follows a ray for every pixel, bounces it off the cone, and looks up what the sheet has there. If the picture shows, the sheet is right.

No libraries and no build step.

## With a real tumbler

1. Measure it with a ruler and move the sliders. The foot matters most.
2. Print on A4 at 100%, not "fit to page". The line at the bottom should be 5 cm.
3. Use a plain shiny one, without ridges. Look from the front, with your eye 32 cm back and 30 cm above the table, or whatever height you set.

It holds together when you lean to a side. From right above, the lip is in the way.

## Limits

- The light is tested in code. Nobody has yet stood a real tumbler on a real sheet.
- Real steel has dents, a rolled foot and fingerprints. Expect a wobble.
- It is worked out for A4. A tall tumbler or a low eye throws the ink far out, so it gets a smaller picture. A few extreme sizes do not fit at all, and the page says so.
- The coffee, the shadow and the shine are for show. Only the reflection is exact.
- Photos stay in your browser.

## Run it

```
npm start
npm test
```

Then open http://localhost:4195. Eleven tests. One checks that light leaves the steel at the angle it came in, for 441 dots.

## Read

- [Anamorphosis](https://en.wikipedia.org/wiki/Anamorphosis), Wikipedia, for the history of mirror pictures
- [Indian filter coffee](https://en.wikipedia.org/wiki/Indian_filter_coffee), Wikipedia

Fonts: Coiny and Albert Sans, SIL Open Font License.

Built with Claude Code. MIT licence.
