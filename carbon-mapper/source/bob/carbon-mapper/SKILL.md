---
name: carbon-mapper
description: Map an existing product's interface to Carbon Design System components. Use when someone shares a product screenshot, exported Figma frame or front-end code and asks which Carbon components to use, wants a UI audit or inventory, or is planning a migration to Carbon.
---

# Carbon mapper

Find every interface element on a screen, decide which Carbon component replaces it, and write a file the person can check on the image.

## Before you start

1. Read `references/catalog.md`. Use only the ids listed there.
2. Read `references/choosing.md` for look-alikes such as Dropdown and ComboBox.
3. Read `references/lessons.md`. These are corrections from this team. They override your own first guess.
4. Confirm you can see the screenshot. If you cannot, say so and stop. Never guess a screen from its file name or from earlier messages.

## Map the screen

1. Say in one line what kind of screen it is and what people do on it.
2. Ignore anything that is not the product: browser bars, window buttons, device frames, presentation backgrounds and photos. Blurred or covered text is hidden private data, not a skeleton.
3. Work from large to small: page shell, sections, controls, then small labels.
4. Judge each element by what it does, not only how it looks.
   - A pale label such as "Paid" that nobody clicks is a Tag, not a Button.
   - A dashed area with images and an "Add image" button is one FileUploader.
   - A tall labelled box holding several lines is a TextArea, not a Tile.
   - Icons inside the side navigation belong to the SideNav.
   - Round options where one is filled in are RadioButtons.
5. Report a component once as a whole, not its parts: one `data-table`, not its cells; one `header`, not each link. Do report separate controls that sit inside cards, forms, dialogs and table cells.
6. Report every repeat of an element with its own box.
7. When a still image cannot show the behaviour that decides it, choose the most likely id, set `conf` below 75, put the others in `alts` and ask the question from `references/choosing.md`.
8. If Carbon has no match, use the closest id from "Outside the core set" and say so. Do not force a match.
9. If the Carbon MCP server is connected, check the current usage guidance for each component you are unsure about.

If you were given code instead of a screenshot, map the elements in the code the same way, leave out `box` and put the file and line in `where`.

## Check yourself

Look at the screenshot again before you write the file:

- Is any control, label or section missing?
- Does any box cover something that belongs to another component?
- Would each match still make sense to someone who uses this product every day?

Fix what you find.

## Write the result

Create `carbon-mapping/<screen-name>.json`:

```json
{
  "name": "Add product",
  "items": [
    {
      "id": "file-uploader",
      "kind": "",
      "from": "dashed area with three photos and a button",
      "label": "Photo product",
      "box": [640, 180, 260, 170],
      "conf": 92,
      "why": ["Dashed area for adding images", "Holds an Add More Image button"],
      "alts": []
    }
  ]
}
```

- `box`: left, top, width and height in thousandths of the image width and height, tight around the element.
- `kind`: for buttons `primary`, `secondary`, `tertiary`, `ghost` or `danger`. For messages `error`, `success`, `warning` or `info`. For tags `red`, `green`, `blue`, `magenta` or `gray`. Otherwise empty.
- `conf`: 0 to 100. Be honest: this decides what the person is asked to check.

Then run the script in this skill's own folder, which is `~/.bob/skills/carbon-mapper` or `.bob/skills/carbon-mapper`:

```
python3 <skill folder>/scripts/pack.py carbon-mapping/<screen-name>.json <screenshot>
```

The screenshot must be a file. If it was only pasted into the chat and you cannot find it on disk, ask the person to save it in the project folder and tell you its name.

If the script reports a problem, fix the JSON and run it again. It makes an `.html` page showing the screenshot with every match marked on it, opens it in the browser, and writes a `.md` summary.

**Always make this page.** The person needs to see the matches on their own screen. A table alone is not enough. If the browser did not open, run `open <file>.html` on a Mac or `start <file>.html` on Windows.

## Tell the person

Keep it short:

1. Say the marked-up screenshot is open in their browser, and give the path to the `.html` file.
2. The table from the `.md` file.
3. The questions only they can answer, at most five.

When they correct something, change the JSON and run the script again so the picture updates.

Do not write any Carbon code until they have confirmed the mapping.

## Learn from corrections

When the person corrects a match, or pastes text that starts with "Corrections to the Carbon component mapper":

1. Turn each correction into one general rule about what the element looks like and does. Leave out customer names and data.
2. Show the rules and ask before saving.
3. Add them to `references/lessons.md`. Merge with an existing rule if they say the same thing. If two rules conflict, ask which is right.
