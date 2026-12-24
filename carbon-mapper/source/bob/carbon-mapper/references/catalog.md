# Carbon catalog

Checked against @carbon/react 1.123.0 and @carbon/ibm-products 2.105.0. The descriptions are a working summary, not official Carbon guidance. If they disagree with the Carbon site or Carbon MCP, follow Carbon.

## Actions

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `button` | Button | Starts an action. | button, btn, cta, submit, fab, floating action button, push button | One primary button per area. Carbon has five main kinds: primary, secondary, tertiary, ghost and danger. |
| `icon-button` | IconButton | An action shown only as an icon, with a tooltip built in. | icon button, icon btn, action icon, close button, btn close, button icon | The label prop is required. It becomes the tooltip and the accessible name. |
| `button-set` | ButtonSet | Groups related buttons side by side. | button group, btn group, button set, button toolbar, btn toolbar, button row | Carbon puts the primary button on the right in a set. Check the order when you move over. |
| `link` | Link | Navigates to another page or place. | link, anchor, hyperlink | Use Link for navigation and Button for actions, even if the old product styled them the same. |
| `menu-button` | MenuButton | A labelled button that opens a list of actions. | menu button, dropdown button, dropdown menu, action menu, actions menu, menu, context menu | Items run actions. If they set a value in a form, use Dropdown. |
| `overflow-menu` | OverflowMenu | Extra actions behind a three-dot icon. | overflow menu, kebab, kebab menu, more menu, more actions, meatball menu, ellipsis menu | Common at the end of table rows and tiles. |
| `combo-button` | ComboButton | A main action with related actions in an attached menu. | combo button, split button, splitbutton, btn split | The main action must also make sense on its own. |

## Forms

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `text-input` | TextInput | One line of free text. | text input, input, text field, textfield, input text, form control, input field | labelText is required. Move placeholder-only labels into labelText. |
| `password-input` | PasswordInput | A password field with a show and hide control. | password input, password, password field, input password | The show and hide button is built in, so remove your own. |
| `text-area` | TextArea | Several lines of free text. | textarea, text area, multiline input, input text area, comment box | Set maxCount with enableCounter to replace a custom character counter. |
| `number-input` | NumberInput | A number with step controls. | number input, input number, number field, numeric input, spinner input, stepper input, quantity | onChange passes the value in its second argument, not only the event. |
| `search` | Search | Finds or filters content by keyword. | search, search bar, search box, search input, search field, input search, searchbar | Above a table, use TableToolbarSearch instead. |
| `select` | Select | Picks one option with the browser’s own list. | native select, html select, form select, select native | Keeps native behaviour on phones. Options cannot be styled. |
| `dropdown` | Dropdown | Picks one option from a styled list. | select, dropdown, drop down, select box, selectbox, picker, listbox | Needs items and selectedItem objects, not option children. |
| `combo-box` | ComboBox | Picks one option, with typing to filter. | combobox, combo box, autocomplete, auto complete, typeahead, autosuggest, searchable select | Pass shouldFilterItem, or the list will not narrow as people type. |
| `multi-select` | MultiSelect | Picks several options from one list. | multiselect, multi select, multiple select, chip select, tag select, tags input, tag input | Use FilterableMultiSelect when people need to type to filter. |
| `date-picker` | DatePicker | Picks a date or a date range. | date picker, datepicker, date input, date range picker, range picker, calendar input, date field | datePickerType is simple, single or range. A date and time field becomes two components. |
| `time-picker` | TimePicker | Enters a time, with AM/PM or a time zone. | time picker, timepicker, time input, time field | It is a text field with a select. There is no clock face. |
| `checkbox` | Checkbox | Turns options on or off. Several can be on. | checkbox, check box, check, form check, checkbox group | Group related boxes in a CheckboxGroup with a legend. |
| `radio` | RadioButton | Picks one option when all of them should be visible. | radio, radio button, radio group, radiobutton, radio button group, option group | Always wrap in RadioButtonGroup with legendText. |
| `toggle` | Toggle | Switches a setting on or off straight away. | toggle, switch, toggle switch, form switch, on off, lightswitch, switch toggle | Takes effect at once. If people press Save first, use Checkbox. |
| `slider` | Slider | Picks a value from a range. | slider, range, range slider, input range, range input | Carbon shows a number field beside the track by default. |
| `file-uploader` | FileUploader | Uploads files by button or drag and drop. | file uploader, upload, file upload, dropzone, drop zone, uploader, file input | For drag and drop, use FileUploaderDropContainer with FileUploaderItem. |
| `form` | Form | Lays out a set of fields. | form, fieldset, form group layout | Use Stack for the gaps between fields, not margins. |

## Overlays

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `modal` | Modal | A short, focused task or confirmation over the page. | modal, dialog, modal dialog, popup, alert dialog, confirm, confirmation | Footer buttons are props (primaryButtonText), not children. Use ComposedModal for a custom footer. |
| `tearsheet` | Tearsheet | A long or multi-step task that keeps the page behind it. | tearsheet, fullscreen dialog, full screen modal, wizard modal, full page modal | New in @carbon/react. Older products may still use the version in @carbon/ibm-products. |
| `side-panel` | SidePanel (@carbon/ibm-products) | Details or a short form at the side, with the page still in view. | side panel, drawer, offcanvas, sheet, slide over, flyout, slideover | Lives in @carbon/ibm-products, so add that package. |
| `tooltip` | Tooltip | A short hint on hover or focus. Text only. | tooltip, tool tip, hint | No links or buttons inside. Icon buttons already have one built in. |
| `toggletip` | Toggletip | Help opened by a click, which can hold a link or button. | toggletip, help tip, info tip, infotip, help popover, info popover | Good for the small “i” icons beside labels. |
| `popover` | Popover | A layer attached to a trigger, for custom content. | popover, pop over, hover card, popper, overlay panel, callout bubble | A building block. You handle open state and focus yourself. |

## Feedback

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `inline-notification` | InlineNotification | A message about a task, placed near the content it is about. | alert, notification, inline notification, message bar, inline alert, flash, flash message | Needs kind, title and subtitle. With a button inside, use ActionableNotification. |
| `toast` | ToastNotification | A brief system message that floats over the page. | toast, snackbar, snack bar, growl, toast notification, toaster, toast message | Carbon gives you the toast but not a queue. You still place and stack them. |
| `callout` | Callout | Important guidance that is always on the page. | callout, banner, info banner, announcement, notice, note, admonition | Cannot be closed. It loads with the page and is not a reaction to an action. |
| `progress-bar` | ProgressBar | Shows how far along a process is. | progress bar, progress, progressbar, linear progress, meter, loading bar, progress line | A label is required. Leave out value for an unknown duration. |
| `loading` | Loading | A spinner while a page or area loads. | loading, spinner, spin, loader, circular progress, preloader, busy indicator | Covers the page by default. Set withOverlay to false for one area. |
| `inline-loading` | InlineLoading | Progress of a single action, such as saving. | inline loading, inline spinner, button spinner, saving indicator, loading button | Has active, finished and error states. Swap it in for the button while saving. |
| `skeleton` | SkeletonText | Grey shapes that hold the layout while content loads. | skeleton, placeholder, shimmer, skeleton loader, content loader, placeholder loader, skeleton text | Most components ship a matching skeleton, such as DataTableSkeleton. |
| `empty-state` | EmptyState (@carbon/ibm-products) | Explains why an area has no content and what to do next. | empty state, empty, no data, no results, blank slate, zero state, nothing here | Variants exist for no data, no search results, errors and more. |
| `error-page` | FullPageError (@carbon/ibm-products) | A whole page for 403, 404 and other errors. | error page, not found, page not found, result page, 404 | Pick the kind that fits the error code. |

## Data

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `data-table` | DataTable | Rows and columns to sort, filter, select or act on. | table, data table, datatable, data grid, datagrid, grid table, ag grid | The largest single item in most migrations. Your code passes rows and headers through a render function. |
| `structured-list` | StructuredListWrapper | A short, simple set of label and value rows. | structured list, description list, descriptions, definition list, key value, key value list, property list | Meant for short, read-only content, with no sorting or paging. |
| `contained-list` | ContainedList | A compact list inside a panel or tile. | contained list, list group, item list, list view, listview, action list, simple list | Rows can have an icon, an action or a click handler. |
| `list` | UnorderedList | Plain bulleted or numbered text. | unordered list, ordered list, bullet list, bulleted list, numbered list, ul, ol | For text only. |
| `tile` | Tile | A plain container that groups related content. | card, tile, panel, paper, box card, widget, well | Tiles have no shadow and no header or footer slots. Build those with Stack and Heading. |
| `clickable-tile` | ClickableTile | A tile where the whole area goes somewhere. | clickable card, link card, clickable tile, action card, card link, card action area, navigation card | Do not put buttons or links inside a clickable tile. |
| `selectable-tile` | SelectableTile | A tile people choose, one or many. | selectable card, radio card, checkbox card, selection card, choice card, option card, selectable tile | Use RadioTile in a TileGroup for one choice, SelectableTile for many. |
| `expandable-tile` | ExpandableTile | A tile that opens to show more. | expandable card, collapsible card, expandable tile, collapse card, show more card | Split content into above and below the fold. |
| `tag` | Tag | A small label for category or status. | tag, chip, badge, label badge, pill, lozenge, status badge | Four versions: read-only, dismissible, selectable and operational. Pick by what a click does. |
| `badge-indicator` | BadgeIndicator | A count or dot on an icon button. | badge indicator, notification badge, badge count, counter badge, unread count, notification count, dot badge | Comes from the badgeCount prop on a ghost, large IconButton. It is not a separate component. |
| `avatar` | UserAvatar (@carbon/ibm-products) | A person shown by photo, initials or icon. | avatar, user avatar, profile picture, profile image, user icon, avatar group, persona | Lives in @carbon/ibm-products. |
| `code-snippet` | CodeSnippet | Code with a copy button. | code snippet, code block, pre, code, syntax highlighter, codeblock, copy code | Set type to inline, single or multi. It is not a code editor. |
| `tree-view` | TreeView | A hierarchy that opens and closes. | tree view, tree, treeview, file tree, directory tree, tree list, folder tree | Expansion and selection use node ids. |

## Navigation

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `accordion` | Accordion | Stacked sections that open and close. | accordion, collapse, collapsible, expansion panel, expander, details, disclosure | Several sections can be open at once by default. |
| `tabs` | Tabs | Moves between related views in the same place. | tabs, tab, tab list, tablist, tab bar, nav tabs, tabbar | Panels match tabs by order, not by key or value. |
| `content-switcher` | ContentSwitcher | Changes how the same content is shown, such as grid or list. | content switcher, segmented, segmented control, toggle button group, toggle group, button toggle group, view switcher | Needs an onChange handler. Two or three short options work best. |
| `breadcrumb` | Breadcrumb | Shows where a page sits and links back up. | breadcrumb, breadcrumbs, bread crumb, crumbs, breadcrumb trail | Slashes are added for you, so remove custom separators. |
| `pagination` | Pagination | Pages through table data, with a page size control. | pagination, pager, paginator, table pagination, paging | Pages start at 1. Many libraries start at 0. |
| `pagination-nav` | PaginationNav | Numbered page links for browsing content. | pagination nav, page numbers, numbered pagination, page nav, page navigation | The page prop starts at 0, unlike Pagination. |
| `progress-indicator` | ProgressIndicator | Shows the steps of a task and which one is current. | progress indicator, stepper, steps, wizard, wizard steps, step indicator, step progress | Shows progress only. Your code holds the steps and buttons. |
| `header` | Header | The product’s top bar. | header, app bar, appbar, navbar, top bar, topbar, nav bar | Always 48px tall. Plan it with SideNav, because they share expand state. |
| `side-nav` | SideNav | The product’s left navigation. | side nav, sidebar, sidenav, side bar, left nav, navigation drawer, side navigation | Two levels at most. A deeper menu needs new information architecture. |
| `page-header` | PageHeader | Page title with breadcrumb, actions and tabs. | page header, page title, title bar, content header, page heading, page toolbar, hero header | New in @carbon/react. Older products may still use the version in @carbon/ibm-products. |

## Outside the core set

| id | Component | Use it for | Often called | Watch for |
|---|---|---|---|---|
| `chart` | Chart | Charts come from a separate package, @carbon/charts-react. | chart, graph, line chart, bar chart, pie chart, donut, sparkline | Move charts as their own workstream. The data format is different. |
| `carousel` | Carousel | Carbon has no general carousel. Consider a grid of tiles, or Tabs. | carousel, slideshow, image slider, swiper, slick slider | Ask whether every slide is needed. Most carousels become two or three tiles. |
| `rating` | Rating | Carbon has no rating control. Use RadioButtonGroup or Slider. | rating, rate, star rating, stars | For a thumbs up or down, use two IconButtons. |
| `timeline` | Timeline | Carbon has no timeline. Try a vertical ProgressIndicator, or build one. | timeline, activity feed, event log, history list, activity log | Build with Stack, Carbon icons and spacing tokens. |
| `calendar` | Calendar | Carbon has no full calendar view. Theme your current one with tokens. | calendar, full calendar, scheduler, month view, event calendar | If people only pick a date, use DatePicker. |
| `color-picker` | Color picker | Carbon has no colour picker. Keep yours and theme its fields. | color picker, colour picker, colorpicker, color input | For a few set colours, use RadioTile. |
| `chat` | Chat | Chat comes from a separate package, @carbon/ai-chat. | chat, chatbot, chat window, chat widget, assistant panel, conversation, chat box | Includes the AI label and streaming states. |
