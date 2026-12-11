# Gallery pieces

Each folder here is one entry in the gallery at `/work`. The folder name becomes the page address, so `urchin-vase/` is `/work/urchin-vase`.

**Every entry and photo here is a placeholder.** Anything in `[brackets]` is waiting on Jill.

## Add a piece

1. Make a folder with a short, lowercase, hyphenated name: `blue-crab-bowl/`.
   Don't use `available-now`, `vases` or `mugs`; the gallery filters use those addresses.
2. Put the photos in it. Any shape is fine; photos are never cropped.
3. Add `index.md`, copying the template below.
4. Run `npm run build`. If anything is missing (like alt text), the build stops and names the file and field.

```md
---
name: Blue Crab Bowl          # what Jill calls it
availability: studio          # studio, co-op, or example (sold, past or in-use work). Sets the tag and button.
category: serving             # vase, mug, plate, serving, ornament or other
glaze: Aqua                   # optional
size: about 9 in across       # optional, plain words
price: 85                     # optional, whole dollars; leave out to show no price
added: 2026-12-10             # newest shows first
photos:                       # first photo is the one in the gallery
  - src: ./main.jpg
    alt: A shallow aqua bowl with a blue crab pressed into the center, seen from above.
  - src: ./in-use.jpg
    alt: The bowl full of lemons on a kitchen counter.
    label: In use             # short name under the thumbnail
---

One or two lines from Jill: what inspired it, what it's good for.
```

## Availability: which button a piece gets

Each piece page has exactly one button, chosen by `availability`:

| `availability` | Tag | Button | Goes to |
|---|---|---|---|
| `studio` | Available in the studio | Schedule studio visit | Booking pop-up, with the piece in the notes |
| `co-op` | Available at the co-op | See at Atlantic Beach Arts Market | `/find-it#co-op` |
| `example` | Example of my work | TODO make CTA (placeholder until Jill decides) | Booking pop-up, with the piece in the notes |

When a piece sells, change it to `example` so it stays in the gallery as an example of her work.

## Optional fields

| Field | Use |
|---|---|
| `material` | Clay body. Defaults to `porcelain`. |
| `inUse: true` | The photo shows pottery being used, not one piece on its own. |
| `shows` | For in-use photos: which pieces are in it, e.g. `Seashell mugs`. |
| `weight` | Shown under "Size and weight", e.g. `about 1 lb`. |
| `care` | Care text for this piece. Otherwise the standard care text shows. |
| `howMade` | Text for "How I made it" (Jill speaking, first person). |

## Writing alt text

Describe what a sighted visitor would notice, in one sentence: shape, color, texture, and what's in or around it. Don't start with "Image of". The schema requires at least 10 characters so it can't be left blank.

The full schema, with a comment on every field, is in `src/content.config.ts`.
