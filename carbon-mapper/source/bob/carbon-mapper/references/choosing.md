# Choosing between similar components

Ask the question only when the screen does not answer it.

## Lists people pick from

**How many options can people choose?**

- One: ask the "type" question
- Several: `multi-select`

**Do people need to type to narrow the list?** (type)

- Yes, it is long or they know the name: `combo-box`
- No, they can scan it: ask the "native" question
- Fewer than five, all worth showing: `radio`

**Should the browser’s own list open?** (native)

- Yes, mostly phones or a long form: `select`
- No, it should look like Carbon: `dropdown`
- The items are actions, not values: `menu-button`


## Dialogs, drawers and full-page tasks

**Do people need the page behind it while they work?**

- Yes, they compare or refer to it: `side-panel`
- No, this needs full attention: ask the "size" question

**How big is the task?** (size)

- One decision or a few fields: `modal`
- Several steps, or a long form: `tearsheet`
- Only explains something: ask the "small" question

**Is it attached to something on the page?** (small)

- Yes, it points at a control: `toggletip`
- No, it sits in the middle: `modal`


## Alerts and messages

**When does the message appear?**

- It loads with the page and stays: `callout`
- After something happens: ask the "where" question

**What is the message about?** (where)

- The task in front of them: `inline-notification`
- Something in the background: `toast`
- It blocks everything until answered: `modal`


## Hints and small pop-ups

**What is inside?**

- One short line of text: `tooltip`
- Longer help, or a link: `toggletip`
- Custom content, such as filters: `popover`
- A list of actions: `menu-button`


## Menus and split buttons

**What opens the menu?**

- A three-dot icon: `overflow-menu`
- A button with a label: ask the "main" question
- A form field that keeps the choice: `dropdown`

**Does the button also do something by itself?** (main)

- Yes, the arrow opens the rest: `combo-button`
- No, it only opens the menu: `menu-button`


## Tables and lists

**What do people do with the rows?**

- Sort, filter, select or page through: `data-table`
- Only read them: ask the "cols" question
- Open or act on single items: `contained-list`

**What does each row hold?** (cols)

- Many columns, or many rows: `data-table`
- A label and a value or two: `structured-list`
- Just a sentence: `list`


## Cards and tiles

**What happens when people click the card?**

- Nothing, or only its buttons work: `tile`
- It opens another page: `clickable-tile`
- It becomes selected: `selectable-tile`
- It opens to show more: `expandable-tile`


## Tabs, switches and button groups

**What changes when people click?**

- Different content appears: `tabs`
- The same content, shown differently: `content-switcher`
- Each button runs its own action: `button-set`
- A value in a form changes: `radio`


## On and off controls

**When does the change take effect?**

- Straight away: `toggle`
- After Save or Submit: `checkbox`


## Loading and progress

**What is loading?**

- A page or panel whose layout is known: `skeleton`
- One action, such as Save: `inline-loading`
- A long process with known progress: `progress-bar`
- A whole area with unknown content: `loading`


## Paging

**What are people paging through?**

- Rows in a table: `pagination`
- Search results, articles or tiles: `pagination-nav`

