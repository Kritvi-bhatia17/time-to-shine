---
name: carbon-mapper
description: Map an existing product's interface to Carbon Design System components. Use when someone shares a product screenshot, exported Figma frame or front-end code and asks which Carbon components to use, wants a UI audit or inventory, is planning a migration to Carbon, or asks to open the Carbon mapper website or connect Figma.
---

# Carbon mapper

Find every interface element on a screen, decide which Carbon component replaces it, and write a file the person can check on the image.

## Three ways to work

- **The website inside Bob.** Use this when the person asks to open the website, page or interface. Follow "Run the website" below.
- **The Figma plugin.** Use this when the person asks to connect Figma. Follow "Run the website", but skip steps 3 and 4 and say this instead: "Type this code in the Figma plugin: <the Figma code that `start` printed>. Keep this chat open while you use it."
- **One screen in the chat.** Use this when they attach a screenshot. Follow the steps from "Before you start".

## Run the website

The person uploads screenshots on a page and you read them. The page and this chat talk through `<skill folder>/scripts/app.py`. Run every command from the project root.

1. Read `references/catalog.md`, `references/choosing.md` and `references/lessons.md` once.
2. Run `python3 <skill folder>/scripts/app.py start`. It prints an address and a file.
3. You have no tool that opens a preview, so do not try. The person opens the page once, with a right-click.
4. Say exactly this, then go straight on: "The page is ready. In the file list, open the `carbon-mapping` folder, right-click `open-in-bob.html` and choose **Show Preview** (or **Open with Live Preview**). Upload a screenshot there and press Submit. Keep this chat open. If you don't see that option, open http://localhost:8765 in your browser."
5. Run `python3 <skill folder>/scripts/app.py next`. It waits up to 90 seconds, then prints one of these:
   - `WAITING`: run `next` again. Do not write anything in the chat. After 10 in a row, stop and say: "I've stopped waiting. Type go when you want me to carry on."
   - `READ`: open the screenshot file it names with your file reading tool and look at it. If you cannot see the image, say so and ask the person to attach it to the chat with the + button. Map it with "Map the screen" and "Check yourself". Write the JSON to the path it gives, then run the `done` command it gives. If it lists problems, fix them and run it again. Then say in one line: "Done. The result is on the page, and here as a picture: [Open the mapped screenshot](carbon-mapping/latest-mapped.png)", and run `next` again. Do not repeat the list in the chat.
   - `LESSONS`: follow "Learn from corrections", then run `next` again.
6. When the person says "go", run `next` again. When they say they are finished, run `python3 <skill folder>/scripts/app.py stop`.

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

If the script reports a problem, fix the JSON and run it again. It draws every match on the screenshot and saves it as `<screen-name>-mapped.png`. It also writes a `.md` summary that holds the picture and the table together, and an `.html` page, and tries to open the picture in the editor.

It then prints the reply to give. The interactive version opens in the browser from this computer. If its link stops working later, for example after a restart, run `python3 <skill folder>/scripts/app.py start` from the project root and the same link works again.

**The picture is the main result. Never answer with only the table.** If there is no `-mapped.png` or `.html` file yet, you are not finished.

## Tell the person

Keep it short and in this order:

1. **Always both links**, exactly as the script printed them: the mapped image, and the interactive version. Never leave one out. Below them write: "If the image link does nothing, click `<screen-name>-mapped.png` in the `carbon-mapping` folder."
2. The table the script printed. Its numbers match the numbers on the image.
3. The questions only they can answer, at most five.

When they correct something, change the JSON and run the script again so the picture updates.

Do not write any Carbon code until they have confirmed the mapping.

## Learn from corrections

When the person corrects a match, or pastes text that starts with "Corrections to the Carbon component mapper":

1. Turn each correction into one general rule about what the element looks like and does. Leave out customer names and data.
2. Show the rules and ask before saving.
3. Add them to `references/lessons.md`. Merge with an existing rule if they say the same thing. If two rules conflict, ask which is right.
