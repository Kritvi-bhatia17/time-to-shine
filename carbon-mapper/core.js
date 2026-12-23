/* Carbon mapper core: catalog, decision guides, scanner, code parser.
   No dependencies. Shared by the website, the browser extension and the Figma plugin. */
(function (G) {
'use strict';
const DOC = 'https://carbondesignsystem.com/components/', PROD = 'https://ibm-products.carbondesignsystem.com/';
const C = {};
/* id, name, pkg (r = @carbon/react, p = @carbon/ibm-products, x = nothing direct), imports, docs slug, group, effort 1-3, guide, purpose, names other libraries use, glyph, what to watch for */
const add = (id, name, pkg, imp, doc, group, effort, guide, use, names, glyph, watch) =>
  C[id] = { id, name, pkg, imp: imp ? imp.split(' ') : [], doc: pkg === 'p' ? PROD : !doc ? '' : doc.startsWith('http') ? doc : DOC + doc + '/usage/', group, effort, guide, use, names: names.split(',').map(s => s.trim()).filter(Boolean), glyph, watch };

add('button','Button','r','Button','button','Actions',1,'','Starts an action.','button,btn,cta,submit,fab,floating action button,push button','a6 12 52 16;w16 20 32','One primary button per area. Carbon has five main kinds: primary, secondary, tertiary, ghost and danger.');
add('icon-button','IconButton','r','IconButton','button','Actions',1,'','An action shown only as an icon, with a tooltip built in.','icon button,icon btn,action icon,close button,btn close,button icon','a20 8 24 24;p26 20h12M32 14v12|w','The label prop is required. It becomes the tooltip and the accessible name.');
add('button-set','ButtonSet','r','ButtonSet Button','button','Actions',1,'switch','Groups related buttons side by side.','button group,btn group,button set,button toolbar,btn toolbar,button row','r4 12 27 16;a33 12 27 16','Carbon puts the primary button on the right in a set. Check the order when you move over.');
add('link','Link','r','Link','link','Actions',1,'','Navigates to another page or place.','link,anchor,hyperlink','l12 18 40;u12 24 40','Use Link for navigation and Button for actions, even if the old product styled them the same.');
add('menu-button','MenuButton','r','MenuButton MenuItem','menu-buttons','Actions',2,'menu','A labelled button that opens a list of actions.','menu button,dropdown button,dropdown menu,action menu,actions menu,menu,context menu,dropdown toggle,split menu','a6 4 34 12;v32 10|w;r6 19 34 18;l10 25 22;l10 31 18','Items run actions. If they set a value in a form, use Dropdown.');
add('overflow-menu','OverflowMenu','r','OverflowMenu OverflowMenuItem','menu-buttons','Actions',2,'menu','Extra actions behind a three-dot icon.','overflow menu,kebab,kebab menu,more menu,more actions,meatball menu,ellipsis menu,three dots,row actions,more options','d46 8 2;d46 14 2;d46 20 2;r10 10 30 26;l14 18 20;l14 26 16','Common at the end of table rows and tiles.');
add('combo-button','ComboButton','r','ComboButton MenuItem','menu-buttons','Actions',2,'menu','A main action with related actions in an attached menu.','combo button,split button,splitbutton,btn split','a4 12 40 16;a46 12 14 16;v53 20|w;w10 20 24','The main action must also make sense on its own.');

add('text-input','TextInput','r','TextInput','text-input','Forms',1,'','One line of free text.','text input,input,text field,textfield,input text,form control,input field,textbox,email input,input box,outlined input,filled input','l6 8 18;f6 14 52 16;u6 30 52;l10 22 20','labelText is required. Move placeholder-only labels into labelText.');
add('password-input','PasswordInput','r','PasswordInput','text-input','Forms',1,'','A password field with a show and hide control.','password input,password,password field,input password','f6 12 52 16;u6 28 52;d14 20 2;d21 20 2;d28 20 2;c50 20 4','The show and hide button is built in, so remove your own.');
add('text-area','TextArea','r','TextArea','text-input','Forms',1,'','Several lines of free text.','textarea,text area,multiline input,input text area,comment box','f6 6 52 28;u6 34 52;l10 13 38;l10 20 30','Set maxCount with enableCounter to replace a custom character counter.');
add('number-input','NumberInput','r','NumberInput','number-input','Forms',1,'','A number with step controls.','number input,input number,number field,numeric input,spinner input,stepper input,quantity,numeric stepper','f6 12 52 16;u6 28 52;l10 20 10;p42 20h6M53 20h6M56 17v6','onChange passes the value in its second argument, not only the event.');
add('search','Search','r','Search','search','Forms',1,'','Finds or filters content by keyword.','search,search bar,search box,search input,search field,input search,searchbar,quick search,global search','f6 12 52 16;u6 28 52;c14 19 4;l24 20 22','Above a table, use TableToolbarSearch instead.');
add('select','Select','r','Select SelectItem','select','Forms',1,'pick','Picks one option with the browser’s own list.','native select,html select,form select,select native','l6 8 18;f6 14 52 16;u6 30 52;v50 22;l10 22 22','Keeps native behaviour on phones. Options cannot be styled.');
add('dropdown','Dropdown','r','Dropdown','dropdown','Forms',2,'pick','Picks one option from a styled list.','select,dropdown,drop down,select box,selectbox,picker,listbox,list box,custom select,choice','f6 4 52 12;v50 10;l10 10 20;r6 18 52 18;l10 24 24;l10 31 18','Needs items and selectedItem objects, not option children.');
add('combo-box','ComboBox','r','ComboBox','dropdown','Forms',2,'pick','Picks one option, with typing to filter.','combobox,combo box,autocomplete,auto complete,typeahead,autosuggest,searchable select,select search,filterable select','f6 4 52 12;v50 10;p10 7v6;l13 10 12;r6 18 52 18;l10 24 24;l10 31 18','Pass shouldFilterItem, or the list will not narrow as people type.');
add('multi-select','MultiSelect','r','MultiSelect FilterableMultiSelect','dropdown','Forms',2,'pick','Picks several options from one list.','multiselect,multi select,multiple select,chip select,tag select,tags input,tag input,tree select,transfer,dual list','f6 4 52 12;a9 6 12 8;v50 10;r6 18 52 18;s10 21 5;l18 24 22;s10 29 5;l18 32 16','Use FilterableMultiSelect when people need to type to filter.');
add('date-picker','DatePicker','r','DatePicker DatePickerInput','date-picker','Forms',2,'','Picks a date or a date range.','date picker,datepicker,date input,date range picker,range picker,calendar input,date field,input date,desktop date picker','f6 4 52 12;s46 6 8;l10 10 20;r6 18 52 18;d14 24 2;d24 24 2;d34 24 2;d14 31 2;d24 31 2','datePickerType is simple, single or range. A date and time field becomes two components.');
add('time-picker','TimePicker','r','TimePicker TimePickerSelect','date-picker','Forms',2,'','Enters a time, with AM/PM or a time zone.','time picker,timepicker,time input,time field','f6 12 24 16;l10 20 14;f34 12 24 16;v52 20','It is a text field with a select. There is no clock face.');
add('checkbox','Checkbox','r','Checkbox CheckboxGroup','checkbox','Forms',1,'binary','Turns options on or off. Several can be on.','checkbox,check box,check,form check,checkbox group','s10 12 14;k13 19;l30 19 24','Group related boxes in a CheckboxGroup with a legend.');
add('radio','RadioButton','r','RadioButtonGroup RadioButton','radio-button','Forms',1,'','Picks one option when all of them should be visible.','radio,radio button,radio group,radiobutton,radio button group,option group','c14 12 6;d14 12 3;l26 12 26;c14 28 6;l26 28 20','Always wrap in RadioButtonGroup with legendText.');
add('toggle','Toggle','r','Toggle','toggle','Forms',1,'binary','Switches a setting on or off straight away.','toggle,switch,toggle switch,form switch,on off,lightswitch,switch toggle','a16 12 32 16 8;D40 20 6','Takes effect at once. If people press Save first, use Checkbox.');
add('slider','Slider','r','Slider','slider','Forms',1,'','Picks a value from a range.','slider,range,range slider,input range,range input','u6 20 52;A6 20 26;d32 20 5','Carbon shows a number field beside the track by default.');
add('file-uploader','FileUploader','r','FileUploader FileUploaderDropContainer FileUploaderItem','file-uploader','Forms',2,'','Uploads files by button or drag and drop.','file uploader,upload,file upload,dropzone,drop zone,uploader,file input,input file,file picker,dragger,upload dragger','p8 8h48v24H8z|dash;p32 26V14M27 19l5-5 5 5','For drag and drop, use FileUploaderDropContainer with FileUploaderItem.');
add('form','Form','r','Form FormGroup Stack','form','Forms',1,'','Lays out a set of fields.','form,fieldset,form group layout','l6 6 16;f6 10 52 8;l6 23 16;f6 27 52 8','Use Stack for the gaps between fields, not margins.');

add('modal','Modal','r','Modal','modal','Overlays',2,'overlay','A short, focused task or confirmation over the page.','modal,dialog,modal dialog,popup,alert dialog,confirm,confirmation,popconfirm,confirm dialog,lightbox,message box','F2 2 60 36;R12 6 40 28;l16 13 18;l16 19 28;a32 26 20 8','Footer buttons are props (primaryButtonText), not children. Use ComposedModal for a custom footer.');
add('tearsheet','Tearsheet','r','Tearsheet','https://react.carbondesignsystem.com/','Overlays',3,'overlay','A long or multi-step task that keeps the page behind it.','tearsheet,fullscreen dialog,full screen modal,wizard modal,full page modal','F2 2 60 36;R6 9 52 29;l11 16 20;u6 21 52;a40 30 18 8','New in @carbon/react. Older products may still use the version in @carbon/ibm-products.');
add('side-panel','SidePanel','p','SidePanel','','Overlays',2,'overlay','Details or a short form at the side, with the page still in view.','side panel,drawer,offcanvas,sheet,slide over,flyout,slideover,side sheet,right panel,details panel,sidepanel,slide out','r2 2 60 36;l7 10 20;l7 17 24;R36 2 26 36;l40 10 14;a36 30 26 8','Lives in @carbon/ibm-products, so add that package.');
add('tooltip','Tooltip','r','Tooltip','tooltip','Overlays',1,'hint','A short hint on hover or focus. Text only.','tooltip,tool tip,hint','I10 8 44 14;p28 22l4 5 4-5z|k;c32 33 4','No links or buttons inside. Icon buttons already have one built in.');
add('toggletip','Toggletip','r','Toggletip ToggletipButton ToggletipContent ToggletipActions','toggletip','Overlays',2,'hint','Help opened by a click, which can hold a link or button.','toggletip,help tip,info tip,infotip,help popover,info popover','I10 4 44 20;w15 10 28;w15 17 14;p28 24l4 5 4-5z|k;c32 34 4','Good for the small “i” icons beside labels.');
add('popover','Popover','r','Popover PopoverContent','popover','Overlays',2,'hint','A layer attached to a trigger, for custom content.','popover,pop over,hover card,popper,overlay panel,callout bubble','r10 14 44 22;p28 14l4-5 4 5|;l15 21 20;l15 28 30','A building block. You handle open state and focus yourself.');

add('inline-notification','InlineNotification','r','InlineNotification','notification','Feedback',1,'notify','A message about a task, placed near the content it is about.','alert,notification,inline notification,message bar,inline alert,flash,flash message,error message box,message,infobox,warning box','f4 12 56 16;A4 12 3 16;d14 20 3;l21 20 26;x53 20','Needs kind, title and subtitle. With a button inside, use ActionableNotification.');
add('toast','ToastNotification','r','ToastNotification','notification','Feedback',2,'notify','A brief system message that floats over the page.','toast,snackbar,snack bar,growl,toast notification,toaster,toast message','r2 2 60 36;f26 5 33 15;A26 5 3 15;l33 11 18;l33 16 12','Carbon gives you the toast but not a queue. You still place and stack them.');
add('callout','Callout','r','Callout','notification','Feedback',1,'notify','Important guidance that is always on the page.','callout,banner,info banner,announcement,notice,note,admonition,jumbotron alert,page alert','f4 8 56 24;A4 8 3 24;d14 16 3;l21 16 26;l21 24 32','Cannot be closed. It loads with the page and is not a reaction to an action.');
add('progress-bar','ProgressBar','r','ProgressBar','progress-bar','Feedback',1,'wait','Shows how far along a process is.','progress bar,progress,progressbar,linear progress,meter,loading bar,progress line','l6 12 20;u6 22 52;A6 22 30','A label is required. Leave out value for an unknown duration.');
add('loading','Loading','r','Loading','loading','Feedback',1,'wait','A spinner while a page or area loads.','loading,spinner,spin,loader,circular progress,preloader,busy indicator,progress spinner,activity indicator,loading overlay','c32 20 12;p32 8a12 12 0 0 1 12 12|b','Covers the page by default. Set withOverlay to false for one area.');
add('inline-loading','InlineLoading','r','InlineLoading','inline-loading','Feedback',1,'wait','Progress of a single action, such as saving.','inline loading,inline spinner,button spinner,saving indicator,loading button','c14 20 6;p14 14a6 6 0 0 1 6 6|b;l27 20 28','Has active, finished and error states. Swap it in for the button while saving.');
add('skeleton','SkeletonText','r','SkeletonText SkeletonPlaceholder','loading','Feedback',1,'wait','Grey shapes that hold the layout while content loads.','skeleton,placeholder,shimmer,skeleton loader,content loader,placeholder loader,skeleton text,ghost loader','f6 6 18 28;f29 8 29 5;f29 18 24 5;f29 28 27 5','Most components ship a matching skeleton, such as DataTableSkeleton.');
add('empty-state','EmptyState','p','EmptyState','','Feedback',2,'','Explains why an area has no content and what to do next.','empty state,empty,no data,no results,blank slate,zero state,nothing here,no records','c32 13 8;l18 27 28;a24 31 16 7','Variants exist for no data, no search results, errors and more.');
add('error-page','FullPageError','p','FullPageError','','Feedback',2,'','A whole page for 403, 404 and other errors.','error page,not found,page not found,result page,404','l8 12 24;l8 20 20;c46 20 10;x46 20','Pick the kind that fits the error code.');

add('data-table','DataTable','r','DataTable Table TableHead TableRow TableHeader TableBody TableCell TableContainer','data-table','Data',3,'data','Rows and columns to sort, filter, select or act on.','table,data table,datatable,data grid,datagrid,grid table,ag grid,react table,grid view,gridview,list table,tablesorter,pro table','r4 4 56 32;f4 4 56 8;u4 20 56;u4 28 56;l8 16 12;l28 16 12;l46 16 9;l8 24 12;l28 24 10;l8 32 12;l46 32 9','The largest single item in most migrations. Your code passes rows and headers through a render function.');
add('structured-list','StructuredListWrapper','r','StructuredListWrapper StructuredListHead StructuredListRow StructuredListCell StructuredListBody','structured-list','Data',2,'data','A short, simple set of label and value rows.','structured list,description list,descriptions,definition list,key value,key value list,property list,details list,summary list,attribute list','u6 10 52;u6 20 52;u6 30 52;l6 15 14;l30 15 24;l6 25 12;l30 25 20;l6 5 16','Meant for short, read-only content, with no sorting or paging.');
add('contained-list','ContainedList','r','ContainedList ContainedListItem','contained-list','Data',1,'data','A compact list inside a panel or tile.','contained list,list group,item list,list view,listview,action list,simple list,settings list','f4 4 56 8;u4 20 56;u4 29 56;l8 16 26;l8 25 22;l8 34 28','Rows can have an icon, an action or a click handler.');
add('list','UnorderedList','r','UnorderedList OrderedList ListItem','list','Data',1,'data','Plain bulleted or numbered text.','unordered list,ordered list,bullet list,bulleted list,numbered list,ul,ol','d10 10 2;l18 10 34;d10 20 2;l18 20 28;d10 30 2;l18 30 32','For text only.');
add('tile','Tile','r','Tile','tile','Data',1,'tile','A plain container that groups related content.','card,tile,panel,paper,box card,widget,well,info box,info card,stat card,dashboard card,kpi card,statistic,stat','f8 4 48 32;l13 12 22;l13 19 32;l13 26 26','Tiles have no shadow and no header or footer slots. Build those with Stack and Heading.');
add('clickable-tile','ClickableTile','r','ClickableTile','tile','Data',1,'tile','A tile where the whole area goes somewhere.','clickable card,link card,clickable tile,action card,card link,card action area,navigation card','f8 4 48 32;l13 12 22;l13 19 32;p42 29h8M47 26l3 3-3 3|b','Do not put buttons or links inside a clickable tile.');
add('selectable-tile','SelectableTile','r','SelectableTile RadioTile TileGroup','tile','Data',2,'tile','A tile people choose, one or many.','selectable card,radio card,checkbox card,selection card,choice card,option card,selectable tile,radio tile,plan card','R8 4 48 32|b;l13 12 20;l13 19 28;k44 12','Use RadioTile in a TileGroup for one choice, SelectableTile for many.');
add('expandable-tile','ExpandableTile','r','ExpandableTile TileAboveTheFoldContent TileBelowTheFoldContent','tile','Data',2,'tile','A tile that opens to show more.','expandable card,collapsible card,expandable tile,collapse card,show more card','f8 4 48 32;l13 12 22;u8 19 48;l13 26 26;v49 12','Split content into above and below the fold.');
add('tag','Tag','r','Tag DismissibleTag SelectableTag OperationalTag','tag','Data',1,'','A small label for category or status.','tag,chip,badge,label badge,pill,lozenge,status badge,token,status pill,status tag,status label,filter chip','a14 13 36 14 7;w21 20 22','Four versions: read-only, dismissible, selectable and operational. Pick by what a click does.');
add('badge-indicator','BadgeIndicator','r','IconButton','https://react.carbondesignsystem.com/','Data',2,'','A count or dot on an icon button.','badge indicator,notification badge,badge count,counter badge,unread count,notification count,dot badge','r18 10 22 22;A34 4 14 12 6','Comes from the badgeCount prop on a ghost, large IconButton. It is not a separate component.');
add('avatar','UserAvatar','p','UserAvatar','','Data',1,'','A person shown by photo, initials or icon.','avatar,user avatar,profile picture,profile image,user icon,avatar group,persona','c32 20 13;c32 16 4;p24 28c2-6 14-6 16 0','Lives in @carbon/ibm-products.');
add('code-snippet','CodeSnippet','r','CodeSnippet','code-snippet','Data',1,'','Code with a copy button.','code snippet,code block,pre,code,syntax highlighter,codeblock,copy code,code viewer','f4 8 56 24;p10 16l4 4-4 4|b;l19 20 24;s50 11 6','Set type to inline, single or multi. It is not a code editor.');
add('tree-view','TreeView','r','TreeView TreeNode','tree-view','Data',2,'','A hierarchy that opens and closes.','tree view,tree,treeview,file tree,directory tree,tree list,folder tree','v10 8;l17 8 20;v18 17;l25 17 20;l33 26 18;l25 34 18','Expansion and selection use node ids.');

add('accordion','Accordion','r','Accordion AccordionItem','accordion','Navigation',1,'','Stacked sections that open and close.','accordion,collapse,collapsible,expansion panel,expander,details,disclosure,expansion panels,expand panel,faq','u6 6 52;l6 12 24;v54 12;u6 18 52;l10 24 40;u6 31 52;l6 36 20;v54 36','Several sections can be open at once by default.');
add('tabs','Tabs','r','Tabs TabList Tab TabPanels TabPanel','tabs','Navigation',2,'switch','Moves between related views in the same place.','tabs,tab,tab list,tablist,tab bar,nav tabs,tabbar,tab group,tab strip,tab view,tabset','l6 12 14;l26 12 14;l46 12 12;u4 19 56;A4 19 18;l6 27 40;l6 34 30','Panels match tabs by order, not by key or value.');
add('content-switcher','ContentSwitcher','r','ContentSwitcher Switch','content-switcher','Navigation',1,'switch','Changes how the same content is shown, such as grid or list.','content switcher,segmented,segmented control,toggle button group,toggle group,button toggle group,view switcher,segment,radio button group solid,view toggle','r4 12 56 16;I4 12 28 16;w10 20 16;l39 20 14','Needs an onChange handler. Two or three short options work best.');
add('breadcrumb','Breadcrumb','r','Breadcrumb BreadcrumbItem','breadcrumb','Navigation',1,'','Shows where a page sits and links back up.','breadcrumb,breadcrumbs,bread crumb,crumbs,breadcrumb trail','l4 20 12;p20 25l4-10|;l28 20 12;p44 25l4-10|;l52 20 8','Slashes are added for you, so remove custom separators.');
add('pagination','Pagination','r','Pagination','pagination','Navigation',1,'pages','Pages through table data, with a page size control.','pagination,pager,paginator,table pagination,paging','r2 13 60 14;l6 20 14;v24 20;u32 20 8;p48 17l-3 3 3 3M55 17l3 3-3 3','Pages start at 1. Many libraries start at 0.');
add('pagination-nav','PaginationNav','r','PaginationNav','pagination','Navigation',1,'pages','Numbered page links for browsing content.','pagination nav,page numbers,numbered pagination,page nav,page navigation','p8 16l-4 4 4 4;l15 20 4;l25 20 4;A32 27 10;l35 20 4;l45 20 4;p56 16l4 4-4 4','The page prop starts at 0, unlike Pagination.');
add('progress-indicator','ProgressIndicator','r','ProgressIndicator ProgressStep','progress-indicator','Navigation',1,'','Shows the steps of a task and which one is current.','progress indicator,stepper,steps,wizard,wizard steps,step indicator,step progress,multi step,progress steps,step nav','A4 12 18;u22 12 18;u42 12 18;c8 21 4;c26 21 4;c46 21 4;l14 21 7;l32 21 7;l52 21 7','Shows progress only. Your code holds the steps and buttons.');
add('header','Header','r','Header HeaderName HeaderNavigation HeaderMenuItem HeaderGlobalBar HeaderGlobalAction SkipToContent','UI-shell-header','Navigation',3,'','The product’s top bar.','header,app bar,appbar,navbar,top bar,topbar,nav bar,top nav,masthead,app header,site header,page topbar,main header,topnav','I0 4 64 14;w5 11 12;w23 11 8;w35 11 8;p52 11h6|w;l6 28 40','Always 48px tall. Plan it with SideNav, because they share expand state.');
add('side-nav','SideNav','r','SideNav SideNavItems SideNavLink SideNavMenu SideNavMenuItem','UI-shell-left-panel','Navigation',3,'','The product’s left navigation.','side nav,sidebar,sidenav,side bar,left nav,navigation drawer,side navigation,nav menu,side menu,sider,left menu,navigation rail,main nav,vertical nav,left panel','r2 2 60 36;f2 2 20 36;A2 12 3 7;l7 8 10;l7 15 10;l7 23 10;l7 30 10','Two levels at most. A deeper menu needs new information architecture.');
add('page-header','PageHeader','r','PageHeader PageHeaderBreadcrumbBar PageHeaderContent PageHeaderTabBar','https://react.carbondesignsystem.com/','Navigation',2,'','Page title with breadcrumb, actions and tabs.','page header,page title,title bar,content header,page heading,page toolbar,hero header','l4 6 20;p4 16h28|b;l4 24 38;u0 34 64;a44 12 16 8','New in @carbon/react. Older products may still use the version in @carbon/ibm-products.');

add('chart','Carbon Charts','x','','https://charts.carbondesignsystem.com/','Outside the core set',2,'','Charts come from a separate package, @carbon/charts-react.','chart,graph,line chart,bar chart,pie chart,donut,sparkline,area chart,recharts,echarts,highcharts,gauge','p6 4v30h54;a12 20 8 14;a26 12 8 22;a40 16 8 18','Move charts as their own workstream. The data format is different.');
add('carousel','No direct match','x','','','Outside the core set',3,'','Carbon has no general carousel. Consider a grid of tiles, or Tabs.','carousel,slideshow,image slider,swiper,slick slider','r14 6 36 24;p8 14l-4 4 4 4M56 14l4 4-4 4;d28 35 2;d36 35 2','Ask whether every slide is needed. Most carousels become two or three tiles.');
add('rating','No direct match','x','','','Outside the core set',3,'','Carbon has no rating control. Use RadioButtonGroup or Slider.','rating,rate,star rating,stars','c12 20 5;c25 20 5;c38 20 5;c51 20 5','For a thumbs up or down, use two IconButtons.');
add('timeline','No direct match','x','','','Outside the core set',3,'','Carbon has no timeline. Try a vertical ProgressIndicator, or build one.','timeline,activity feed,event log,history list,activity log','p12 4v32;d12 8 3;d12 20 3;d12 32 3;l20 8 30;l20 20 24;l20 32 28','Build with Stack, Carbon icons and spacing tokens.');
add('calendar','No direct match','x','','','Outside the core set',3,'','Carbon has no full calendar view. Theme your current one with tokens.','calendar,full calendar,scheduler,month view,event calendar','r6 4 52 32;u6 12 52;p23 12v24M40 12v24;u6 24 52','If people only pick a date, use DatePicker.');
add('color-picker','No direct match','x','','','Outside the core set',3,'','Carbon has no colour picker. Keep yours and theme its fields.','color picker,colour picker,colorpicker,color input','a8 8 12 24;f24 8 12 24;I40 8 12 24','For a few set colours, use RadioTile.');
add('chat','Carbon AI Chat','x','','https://chat.carbondesignsystem.com/','Outside the core set',3,'','Chat comes from a separate package, @carbon/ai-chat.','chat,chatbot,chat window,chat widget,assistant panel,conversation,chat box','r6 4 36 14;l11 11 24;a24 22 34 14;w29 29 22','Includes the AI label and streaming states.');

/* Decision guides: each answer leads to a component id or, with >, to another question */
const GUIDES = {
  pick: { title: 'Lists people pick from', start: 'many', nodes: {
    many: ['How many options can people choose?', [['One', '>type'], ['Several', 'multi-select']]],
    type: ['Do people need to type to narrow the list?', [['Yes, it is long or they know the name', 'combo-box'], ['No, they can scan it', '>native'], ['Fewer than five, all worth showing', 'radio']]],
    native: ['Should the browser’s own list open?', [['Yes, mostly phones or a long form', 'select'], ['No, it should look like Carbon', 'dropdown'], ['The items are actions, not values', 'menu-button']]] } },
  overlay: { title: 'Dialogs, drawers and full-page tasks', start: 'ctx', nodes: {
    ctx: ['Do people need the page behind it while they work?', [['Yes, they compare or refer to it', 'side-panel'], ['No, this needs full attention', '>size']]],
    size: ['How big is the task?', [['One decision or a few fields', 'modal'], ['Several steps, or a long form', 'tearsheet'], ['Only explains something', '>small']]],
    small: ['Is it attached to something on the page?', [['Yes, it points at a control', 'toggletip'], ['No, it sits in the middle', 'modal']]] } },
  notify: { title: 'Alerts and messages', start: 'when', nodes: {
    when: ['When does the message appear?', [['It loads with the page and stays', 'callout'], ['After something happens', '>where']]],
    where: ['What is the message about?', [['The task in front of them', 'inline-notification'], ['Something in the background', 'toast'], ['It blocks everything until answered', 'modal']]] } },
  hint: { title: 'Hints and small pop-ups', start: 'content', nodes: {
    content: ['What is inside?', [['One short line of text', 'tooltip'], ['Longer help, or a link', 'toggletip'], ['Custom content, such as filters', 'popover'], ['A list of actions', 'menu-button']]] } },
  menu: { title: 'Menus and split buttons', start: 'trig', nodes: {
    trig: ['What opens the menu?', [['A three-dot icon', 'overflow-menu'], ['A button with a label', '>main'], ['A form field that keeps the choice', 'dropdown']]],
    main: ['Does the button also do something by itself?', [['Yes, the arrow opens the rest', 'combo-button'], ['No, it only opens the menu', 'menu-button']]] } },
  data: { title: 'Tables and lists', start: 'act', nodes: {
    act: ['What do people do with the rows?', [['Sort, filter, select or page through', 'data-table'], ['Only read them', '>cols'], ['Open or act on single items', 'contained-list']]],
    cols: ['What does each row hold?', [['Many columns, or many rows', 'data-table'], ['A label and a value or two', 'structured-list'], ['Just a sentence', 'list']]] } },
  tile: { title: 'Cards and tiles', start: 'click', nodes: {
    click: ['What happens when people click the card?', [['Nothing, or only its buttons work', 'tile'], ['It opens another page', 'clickable-tile'], ['It becomes selected', 'selectable-tile'], ['It opens to show more', 'expandable-tile']]] } },
  switch: { title: 'Tabs, switches and button groups', start: 'what', nodes: {
    what: ['What changes when people click?', [['Different content appears', 'tabs'], ['The same content, shown differently', 'content-switcher'], ['Each button runs its own action', 'button-set'], ['A value in a form changes', 'radio']]] } },
  binary: { title: 'On and off controls', start: 'when', nodes: {
    when: ['When does the change take effect?', [['Straight away', 'toggle'], ['After Save or Submit', 'checkbox']]] } },
  wait: { title: 'Loading and progress', start: 'know', nodes: {
    know: ['What is loading?', [['A page or panel whose layout is known', 'skeleton'], ['One action, such as Save', 'inline-loading'], ['A long process with known progress', 'progress-bar'], ['A whole area with unknown content', 'loading']]] } },
  pages: { title: 'Paging', start: 'what', nodes: {
    what: ['What are people paging through?', [['Rows in a table', 'pagination'], ['Search results, articles or tiles', 'pagination-nav']]] } }
};

/* ---------- names ---------- */
const NS = new Set('mui ant antd el v ng mat mdc chakra css js app ui p bp bp3 bp4 bp5 pf ds nz ion rc rs k md lib my custom base common styled wrapper x next old legacy shared bx cds bs react slds euiv eui fui ms oj dx jqx'.split(' '));
const MOD = new Set('root primary secondary tertiary default success danger warning info error neutral basic solid outline outlined contained filled ghost link small medium large sm md lg xl xs mini big tiny full width block inline active disabled selected checked open opened closed close show shown visible hidden hover focus focused current is has with sorted striped bordered borderless hover hoverable dark light blue red green gray grey yellow orange purple rounded round square circle flat raised elevated elevation outer inner main left right top bottom center horizontal vertical responsive fixed sticky static new custom component wrapper v variant color size positive negative standard variantprimary fade in item sm-down compact dense clickable elevation1 static indeterminate determinate dismissible closable expanded collapsed first last md-up shadow single multiple standalone animated interactive simple icononly loading1 processing required readonly editable'.split(' '));
const PHR = {};
for (const c of Object.values(C)) for (const n of c.names) PHR[n] = c.id;
Object.assign(PHR, { 'icon':null });
delete PHR.icon;
const words = s => String(s).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').split(/[^A-Za-z0-9]+/)
  .filter(w => w && !/^\d+$/.test(w) && !(w.length > 4 && /\d/.test(w) && /[a-z]/i.test(w) && !/^bp\d$/.test(w))).map(w => w.toLowerCase());
/* A name counts when it ends in a known term once namespaces and modifiers are removed: "user-card" yes, "card-title" no */
function named(token, strict) {
  let w = words(token); const all = w;
  while (w.length > 1 && NS.has(w[0])) w = w.slice(1);
  const tryIt = a => { for (let k = Math.min(4, a.length); k; k--) { const p = a.slice(-k).join(' '); if (PHR[p]) return { id: PHR[p], term: p, exact: k === a.length, all }; } };
  let hit = tryIt(w); if (hit) return hit;
  while (w.length > 1 && MOD.has(w[w.length - 1])) { w = w.slice(0, -1); hit = tryIt(w); if (hit) return hit; }
  while (w.length > 1 && MOD.has(w[0])) { w = w.slice(1); hit = tryIt(w); if (hit) return hit; }
  return null;
}
/* Library component names whose meaning differs from the plain term */
const LIB = {
  '*': { TextField:'text-input', FormControl:'', InputGroup:'', Drawer:'side-panel', Sheet:'side-panel', Offcanvas:'side-panel', Autocomplete:'combo-box', Combobox:'combo-box', Snackbar:'toast', Chip:'tag', Badge:'tag', Avatar:'avatar', Paper:'tile', CircularProgress:'loading', LinearProgress:'progress-bar', Stepper:'progress-indicator', Steps:'progress-indicator', ToggleButtonGroup:'content-switcher', ToggleGroup:'content-switcher', Segmented:'content-switcher', DataGrid:'data-table', AgGridReact:'data-table', AppBar:'header', Navbar:'header', Descriptions:'structured-list', Collapse:'accordion', Popconfirm:'modal', AlertDialog:'modal', Switch:'toggle', InputNumber:'number-input', TreeSelect:'multi-select', Upload:'file-uploader', Menu:'menu-button', DropdownMenu:'menu-button', Rate:'rating', Fab:'button', SpeedDial:'menu-button', ListGroup:'contained-list', Result:'error-page', Statistic:'tile', Textarea:'text-area', DatePicker:'date-picker', RangePicker:'date-picker', Tooltip:'tooltip', Input:'text-input', Anchor:'link', NavLink:'link', Sider:'side-nav', Sidebar:'side-nav', IconButton:'icon-button', ActionIcon:'icon-button', CloseButton:'icon-button', HoverCard:'popover', Loader:'loading', Pill:'tag', Transfer:'multi-select', NativeSelect:'select', Image:'', Icon:'', Text:'', Form:'form', Label:'', Message:'inline-notification', Card:'tile', Notification:'inline-notification' },
  antd: { Dropdown:'menu-button', List:'contained-list', Menu:'side-nav', Tag:'tag', Empty:'empty-state' },
  bootstrap: { Dropdown:'menu-button', Nav:'tabs', ListGroup:'contained-list', FormSelect:'select', FormControl:'text-input', FormCheck:'checkbox' },
  mui: { List:'contained-list', ButtonGroup:'button-set', Dialog:'modal', Skeleton:'skeleton', BottomNavigation:'side-nav' },
  radix: { Sheet:'side-panel', Separator:'' }, chakra: { Tag:'tag', List:'list', Stat:'tile' }
};
const libOf = m => /antd|ant-design/.test(m) ? 'antd' : /bootstrap|reactstrap/.test(m) ? 'bootstrap' : /@mui|material-ui/.test(m) ? 'mui' : /chakra/.test(m) ? 'chakra' : /radix|components\/ui/.test(m) ? 'radix' : /^@carbon|carbon-components/.test(m) ? 'carbon' : '';
const LIBNAME = { antd:'Ant Design', bootstrap:'Bootstrap', mui:'MUI', chakra:'Chakra', radix:'shadcn/Radix', carbon:'Carbon' };
/* Sub-parts, layout and plumbing: never reported */
const PART = /(Item|Items|Title|Content|Header|Body|Footer|Trigger|Actions|Action|Panel|Panels|Tab|Step|StepLabel|Row|Cell|Head|Option|Group|Label|Text|Icon|Provider|Context|Container|Wrapper|Separator|Divider|Description|Overlay|Portal|Close|Value|Route|Routes|Router|Fragment|Suspense|Layout|Media|Summary|Details|Column|Col|Toggle|Brand|Collapse|Viewport|Root|List|Section)$/;
const PLUMB = /^(Box|Stack|HStack|VStack|Flex|Grid|Grid2|Row|Col|Container|Typography|Heading|Space|Center|Fragment|React|Suspense|Image|Img|Spacer|Divider|Trans|Outlet|Navigate|Switch\.Route|Helmet|View|Main|Page|App|Route|Routes|Router|BrowserRouter|SimpleGrid|Group|Title|Text|Icon|FormattedMessage|ThemeProvider|CssBaseline|ErrorBoundary|Layout|Content|Label|FormLabel|FormControl|InputLabel|InputGroup|InputAdornment|FormControlLabel|FormGroup|FormHelperText|ScrollArea|Separator)$/;

/* What a matched component already covers inside itself */
const OWN = {
  'data-table':'checkbox data-table list','modal':'','tabs':'tabs','header':'link icon-button header list menu-button button side-nav badge-indicator avatar tabs','card':'',
  'tile':'','form':'','clickable-tile':'link tile button','selectable-tile':'checkbox radio tile','structured-list':'list structured-list','contained-list':'list contained-list icon-button link button','page-header':'page-header','side-panel':'side-panel','tearsheet':'','error-page':'empty-state','empty-state':'empty-state','accordion':'accordion','popover':'popover','button-set':'button-set','chart':'*','chat':'*'
};
const owns = (id, sub) => { const o = OWN[id]; return o === undefined || o === '*' || o.split(' ').includes(sub); };

/* ---------- reading an element ---------- */
const attr = (e, n) => (e.getAttribute && e.getAttribute(n)) || '';
const cls = e => attr(e, 'class');
const kids = e => Array.from(e.children || []).concat(e.shadowRoot ? Array.from(e.shadowRoot.children) : []);
const txt = e => (e.textContent || '').replace(/\s+/g, ' ').trim();
const spaced = e => { const o = []; (function w(n) { for (const c of Array.from(n.childNodes || [])) { if (c.nodeType === 3) { const t = c.data.replace(/\s+/g, ' ').trim(); if (t) o.push(t); } else w(c); } })(e); return o.join(' | '); };
const q = (e, s) => { try { return e.querySelector(s); } catch (_) { return null; } };
const qa = (e, s) => { try { return Array.from(e.querySelectorAll(s)); } catch (_) { return []; } };
const clip = (s, n) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
const nameOf = e => e.__name || attr(e, 'data-cm-name') || '';
const CLICK = '[onclick],[onClick]';
const isCarbon = e => { const m = cls(e).match(/(?:^|\s)(bx|cds)--/); return m ? (m[1] === 'bx' ? 'v10' : 'v11') : /^(cds|bx)-/i.test(e.tagName) ? (/^bx/i.test(e.tagName) ? 'v10' : 'v11') : ''; };

function labelFor(e, id) {
  if (/^(side-nav|breadcrumb|pagination|pagination-nav|button-set|content-switcher|tabs|progress-indicator|rating)$/.test(id)) return clip(attr(e, 'aria-label') || attr(e, 'label'), 48);
  if (id === 'header') return clip(spaced(e).split(' | ')[0], 48);
  const p = n => attr(e, n);
  let s = p('labeltext') || p('label') || p('titletext') || p('aria-label');
  const formy = C[id].group === 'Forms' && id !== 'form';
  if (!s && formy) {
    if (e.id) { const l = (e.ownerDocument ? qa(e.getRootNode(), 'label') : []).find(l => attr(l, 'for') === e.id || attr(l, 'htmlfor') === e.id); if (l) s = txt(l); }
    if (!s) { const l = e.closest && e.closest('label'); if (l) s = txt(l); }
    if (!s) { const l = q(e, 'label,legend'); if (l) s = txt(l); }
    for (let n = e, i = 0; !s && n && i < 3; i++, n = n.parentElement) { let b = n.previousElementSibling; if (b && (b.localName === 'label' || nameOf(b) === 'InputLabel' || /label/i.test(cls(b)))) s = txt(b); }
    if (!s) for (let n = e.parentElement, i = 0; !s && n && i < 2; i++, n = n.parentElement) if (/FormControlLabel|FormItem|Form\.Item|FormField|^Field$|FormGroup/.test(nameOf(n))) s = attr(n, 'label');
    if (!s) { const k = qa(e, '[label]')[0]; if (k) s = attr(k, 'label'); }
    if (!s) s = p('placeholder') || p('name');
  }
  if (!s && /modal|panel|tearsheet|tile|accordion|page-header|notification|toast|callout|empty|chart/.test(id)) { s = p('title') || p('message') || p('modalheading'); if (!s) { const h = q(e, 'h1,h2,h3,h4,h5,h6,strong,summary,[class*=title i],[class*=heading i]') || kids(e).find(k => /Title|Header/.test(nameOf(k))); if (h) s = txt(h); } }
  if (!s && id === 'data-table') { const c = q(e, 'caption') || q(e, 'th'); if (c) s = c.localName === 'th' ? 'Table: ' + qa(e, 'th').map(txt).filter(Boolean).slice(0, 3).join(', ') : txt(c); }
  if (!s && !/data-table|tree|form$/.test(id)) s = id === 'tooltip' && p('title') || spaced(e).replace(/ \| /g, ' ') || p('title') || p('value') || p('placeholder') || p('alt');
  return clip((s || '').replace(/[{}*]/g, '').replace(/\s+/g, ' ').trim(), 48);
}
function itemsOf(e, id) {
  const T = s => qa(e, s).map(txt).filter(Boolean).map(t => clip(t, 28));
  let r = [];
  if (/select|dropdown|combo-box/.test(id)) r = T('option,[role=option],li');
  else if (id === 'tabs' || id === 'content-switcher') { r = T('[role=tab],.nav-link,li,button'); if (!r.length) r = qa(e, '*').filter(k => /Tab$|Tab\.|ToggleButton$|Item$/.test(nameOf(k))).map(k => attr(k, 'label') || txt(k)).filter(Boolean); }
  else if (id === 'data-table') r = T('th').length ? T('th') : qa(e, 'tr:first-child > *').map(txt).filter(Boolean);
  else if (/breadcrumb|progress-indicator|side-nav|menu|header/.test(id)) { r = T('li,[role=menuitem]'); if (!r.length) r = T('a'); if (!r.length) r = kids(e).map(k => attr(k, 'label') || txt(k)).filter(Boolean); }
  else if (id === 'accordion') r = T('summary,[aria-expanded],.accordion-header');
  return Array.from(new Set(r)).slice(0, 5);
}
const RED = c => c && c[0] > 150 && c[1] < 90 && c[2] < 100, GREY = c => c && Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) < 18;
const seen = c => c && c[3] > .15;
function kindOf(e, id, ws, st) {
  const has = (...a) => a.some(x => ws.has(x)), v = (attr(e, 'variant') + ' ' + attr(e, 'type') + ' ' + attr(e, 'kind') + ' ' + attr(e, 'color') + ' ' + attr(e, 'severity') + ' ' + attr(e, 'status') + ' ' + attr(e, 'appearance')).toLowerCase(), V = r => r.test(v);
  if (/^(button|icon-button|menu-button|combo-button)$/.test(id)) {
    if (has('danger', 'delete', 'destructive', 'negative', 'remove') || V(/danger|destructive|error/) || e.hasAttribute && e.hasAttribute('danger') || /^(delete|remove|destroy|terminate)\b/i.test(txt(e))) return 'danger';
    if (has('ghost', 'link', 'subtle', 'borderless', 'text', 'close') || V(/\b(text|ghost|link|plain|subtle|quiet)\b/)) return 'ghost';
    if (has('outline', 'outlined', 'tertiary') || V(/outline|tertiary|dashed/)) return 'tertiary';
    if (has('secondary', 'default', 'light', 'cancel') || V(/secondary|default/)) return 'secondary';
    if (has('primary', 'contained', 'cta', 'submit', 'solid') || V(/primary|contained|submit|solid|filled/)) return 'primary';
    if (st) return !seen(st.bg) ? (st.border ? 'tertiary' : 'ghost') : RED(st.bg) ? 'danger' : GREY(st.bg) ? (st.border ? 'tertiary' : 'secondary') : 'primary';
    return id === 'icon-button' ? 'ghost' : /^(cancel|back|close|reset|skip)\b/i.test(txt(e)) ? 'secondary' : 'primary';
  }
  if (/notification|toast|callout/.test(id)) return has('danger', 'error', 'negative') || V(/error|danger|destructive/) ? 'error' : has('success', 'positive') || V(/success/) ? 'success' : has('warning', 'warn') || V(/warn/) ? 'warning' : 'info';
  if (id === 'tag') return has('danger', 'error', 'red', 'critical', 'failed', 'offline') || V(/error|danger|red|destructive/) ? 'red' : has('success', 'green', 'active', 'online') || V(/success|green/) ? 'green' : has('primary', 'info', 'blue', 'processing') || V(/primary|info|blue|processing/) ? 'blue' : has('warning', 'yellow', 'orange') || V(/warn|orange|gold/) ? 'magenta' : 'gray';
  return '';
}

/* ---------- scoring one element ---------- */
function judge(e, ctx) {
  const tag = (e.localName || '').toLowerCase(), role = attr(e, 'role').toLowerCase(), type = attr(e, 'type').toLowerCase(), comp = nameOf(e), st = ctx.css && ctx.css(e), box = ctx.box && ctx.box(e);
  const why = {}, S = {};
  const add = (id, s, w) => { if (!id || !C[id]) return; S[id] = S[id] ? Math.min(98, Math.max(S[id], s) + 6) : s; (why[id] = why[id] || []).push(w); };
  const ws = new Set(); cls(e).split(/\s+/).forEach(c => words(c).forEach(w => ws.add(w))); if (comp) words(comp).forEach(w => ws.add(w)); if (ctx.figma) words(attr(e, 'data-props')).forEach(w => ws.add(w));
  const aria = attr(e, 'aria-label').toLowerCase(), has = n => e.hasAttribute && e.hasAttribute(n);

  /* parts that belong to a component the parent already reports */
  if (/^(tab|tabpanel|option|menuitem|menuitemcheckbox|menuitemradio|row|cell|gridcell|columnheader|rowgroup|treeitem|presentation|none|separator|img)$/.test(role)) return null;
  if (/^(script|style|template|path|g|noscript|option|optgroup|td|th|tr|thead|tbody|label|legend|head|html|body|br|hr|title|meta|circle|rect)$/.test(tag)) return null;

  if (/^(input|textarea)$/.test(tag) && attr(e, 'aria-hidden') === 'true') return null;

  if (comp) {
    const base = comp.split('.')[0], last = comp.split('.').pop(), from = ctx.imports[base], lib = from ? libOf(from) : ctx.lib;
    const flat = comp.replace(/\./g, '');
    let id; const own = k => { const t = LIB[lib] || {}; return k in t ? t[k] : LIB['*'][k]; };
    if (lib === 'carbon') { const hit = Object.values(C).find(c => c.imp[0] === base || c.name === base) || Object.values(C).find(c => c.imp.includes(base)); if (!hit || (hit.imp[0] !== base && hit.name !== base && !/^(FilterableMultiSelect|DismissibleTag|SelectableTag|OperationalTag|RadioTile|OrderedList|ComposedModal|RadioButton)$/.test(base))) return null; add(hit.id, 97, 'Imported from ' + from); }
    else {
      for (const k of [flat, comp, last !== comp ? last : '', comp.replace(/^(Mat|El|V|Ion|P|Nz|B)(?=[A-Z])/, '')]) if (k && id === undefined) id = own(k);
      if (comp.includes('.') && id === undefined && own(base) !== undefined && !PART.test(last)) id = own(base);
      if (id === '') return null;
      if (id) add(id, lib ? 94 : 88, (lib ? LIBNAME[lib] + ' ' : 'Component ') + comp);
      else if (PLUMB.test(comp)) return null;
      else { const h = named(comp); if (h && !(PART.test(comp) && !h.exact) && !(comp.includes('.') && PART.test(last))) add(h.id, h.exact ? 86 : 64, 'Component name ' + comp + ' ends in “' + h.term + '”'); else if (!PART.test(comp)) { ctx.unknown[comp] = (ctx.unknown[comp] || 0) + 1; return null; } else return null; }
    }
  }
  /* native elements and roles */
  if (tag === 'input') {
    const m = { checkbox:'checkbox', radio:'radio', range:'slider', number:'number-input', password:'password-input', search:'search', file:'file-uploader', date:'date-picker', 'datetime-local':'date-picker', month:'date-picker', time:'time-picker', color:'color-picker', submit:'button', button:'button', reset:'button' };
    if (type === 'hidden') return null; add(m[type] || 'text-input', m[type] ? 90 : 78, '<input' + (type ? ' type="' + type + '"' : '') + '>');
    if (!m[type]) { const ph = (attr(e, 'placeholder') + ' ' + attr(e, 'name') + ' ' + aria + ' ' + e.id).toLowerCase(); if (/\bsearch|\bfilter by|^find\b/.test(ph)) add('search', 86, 'The label or placeholder says search'); if (has('list') || role === 'combobox') add('combo-box', 90, 'Suggests options while typing'); if (/date|dd.mm|mm.dd|yyyy/.test(ph)) add('date-picker', 82, 'The placeholder is a date'); }
  }
  const nat = { button:'button', select:'select', textarea:'text-area', table:'data-table', dialog:'modal', details:'accordion', progress:'progress-bar', meter:'progress-bar', form:'form', pre:'code-snippet', dl:'structured-list', nav:'', aside:'' }[tag];
  if (nat) add(nat, { form:60, pre:80, dl:78, table:84 }[tag] || 86, '<' + tag + '> element');
  if (tag === 'a' && !comp) add('link', has('href') ? 82 : 66, has('href') ? '<a href> element' : '<a> element');
  const R = { button:'button', dialog:'modal', alertdialog:'modal', alert:'inline-notification', status:'', switch:'toggle', checkbox:'checkbox', radio:'radio', radiogroup:'radio', slider:'slider', spinbutton:'number-input', combobox:'dropdown', listbox:'dropdown', searchbox:'search', tablist:'tabs', table:'data-table', grid:'data-table', treegrid:'data-table', tree:'tree-view', tooltip:'tooltip', progressbar:'progress-bar', menu:'menu-button', menubar:'header', textbox:'text-input', feed:'timeline' }[role];
  if (R) add(R, 87, 'role="' + role + '"');
  if ((tag === 'nav' || role === 'navigation') && !comp) { if (/breadcrumb/.test(aria)) add('breadcrumb', 93, 'Navigation labelled “breadcrumb”'); else if (/pagina/.test(aria)) add('pagination-nav', 90, 'Navigation labelled “pagination”'); else if (!cls(e)) add(e.closest('header') ? 'header' : 'side-nav', 58, 'A <nav> with a list of links'); }
  if (tag === 'header' && !comp && (q(e, 'nav,a') || (box && box.y < 10 && box.w > 700))) add('header', 70, 'A <header> with navigation');
  if ((tag === 'ul' || tag === 'ol') && !comp && !cls(e) && !attr(e, 'role') && !e.closest('nav,header') && txt(e)) add('list', 62, 'A plain <' + tag + '>');

  /* class names that mean something different from how they read */
  const known = (cls(e).match(/(?:^|\s)(MuiSnackbar|MuiCircularProgress|MuiAppBar|MuiCheckbox|MuiRadio|ant-picker|ant-segmented|ant-spin|spinner-border|spinner-grow|mantine-Paper)(?=[-\s]|Content|$)/) || [])[1];
  if (known) { const t = known === 'ant-picker' && /time/i.test(attr(q(e, 'input') || e, 'placeholder')); add({ MuiSnackbar:'toast', MuiCircularProgress:'loading', MuiAppBar:'header', MuiCheckbox:'checkbox', MuiRadio:'radio', 'ant-picker': t ? 'time-picker' : 'date-picker', 'ant-segmented':'content-switcher', 'ant-spin':'loading', 'spinner-border':'loading', 'spinner-grow':'loading' }[known], 93, 'Class name “' + known + '”'); }

  /* class and layer names */
  let best = null;
  if (!comp || !Object.keys(S).length) cls(e).split(/\s+/).concat(attr(e, 'data-testid') || [], tag.includes('-') ? tag : []).forEach(c => {
    if (!c || c.length > 80 || /^(d|m|p|mt|mb|ml|mr|mx|my|px|py|w|h|text|bg|border|flex|grid|col|row|justify|align|items|font|sr|float|position|overflow|gap|space|hover|focus|md|sm|lg|xl)[-:]/.test(c)) return;
    const h = named(c.replace(/^(bx|cds)--/, '')); if (h && (!best || (h.exact && !best.exact) || (h.exact === best.exact && h.term.length > best.term.length))) best = Object.assign({ c }, h); });
  if (best) { const generic = /^(menu|label|check|input|note|message|progress|select|tab|panel|header|box card|code|list view|widget|notification|placeholder|check|range|link|details|form|switch|badge)$/.test(best.term); add(best.id, best.exact ? (generic ? 72 : 82) : (generic ? 56 : 68), (ctx.figma ? 'Layer or component name “' : 'Class name “') + best.c + '”'); }
  if (ctx.figma && attr(e, 'data-set')) { const h = named(attr(e, 'data-set').split('/').pop()) || named(attr(e, 'data-set').split('/')[0]); if (h) add(h.id, 90, 'Main component “' + attr(e, 'data-set') + '”'); }

  /* shape, when we can see it */
  if (!Object.keys(S).length && box && st && !comp) {
    const t = txt(e), n = qa(e, '*').length, short = t && t.length < 28, lone = n <= 4, right = ctx.lastIcon && ctx.lastIcon(e);
    if (lone && short && box.h >= 14 && box.h <= 28 && box.w < 160 && seen(st.bg) && st.radius >= box.h / 3) add('tag', 52, 'Small rounded label with a fill');
    else if (lone && short && box.h >= 26 && box.h <= 64 && box.w >= 48 && box.w <= 320 && (seen(st.bg) || st.border) && (st.cursor === 'pointer' || ctx.figma)) {
      if (right && box.w > 110) add('dropdown', 50, 'A bordered box with text and an icon at the end');
      else if (ctx.figma && st.border && !seen(st.bg, 1) && box.w >= 200) add('text-input', 48, 'A wide bordered box holding one line of text');
      else add('button', 54, 'A small filled or bordered box with a short label' + (st.cursor === 'pointer' ? ' that is clickable' : ''));
    } else if (st.pos === 'fixed' && st.z > 100 && box.w > 240 && box.h > 120 && box.w < ctx.vw * .8 && t) add('modal', 50, 'A fixed panel above the page');
    else if (n > 2 && box.w > 160 && box.w < 640 && box.h > 90 && box.h < 520 && t && (st.border || st.shadow) && !ctx.inCard) add('tile', 46, 'A bordered or raised box that groups content');
  }
  if (!Object.keys(S).length) return null;

  /* refinements: same family, better member */
  let id = Object.keys(S).sort((a, b) => S[b] - S[a])[0]; const notes = [];
  const to = (n, w, d) => { if (n === id) { why[id].push(w); return; } S[n] = Math.max(S[n] || 0, Math.min(97, S[id] + (d || 1))); why[n] = (why[n] || []).concat(why[id], w); S[id] -= 15; id = n; };
  const text = txt(e), icon = !!q(e, 'svg,i,img,[class*=icon i]') || /[⋮⋯…×✕☰]/.test(text) || qa(e, '*').some(k => /Icon$/.test(nameOf(k))), bare = text.replace(/[^\p{L}\p{N}]/gu, ''), popup = attr(e, 'aria-haspopup');
  const more = /[⋮⋯]|^…$|^\.\.\.$/.test(text) || /\b(more|overflow|kebab|row actions?|options)\b/.test(aria) || !!q(e, '[class*=ellipsis i],[class*=kebab i],[data-icon*=ellipsis],[data-testid*=MoreVert],[data-testid*=MoreHoriz]') || qa(e, '*').some(k => /MoreVert|MoreHoriz|Ellipsis|Kebab/.test(nameOf(k)));
  if (S.button && S.link && id !== 'button') to('button', 'A link styled as a button', 6);
  if (id === 'link' && best && best.id !== 'link' && S[best.id] >= 56) to(best.id, 'A link inside or styled as this', 4);
  if (/^(modal|side-panel)$/.test(id) && (ws.has('wizard') || q(e, '[class*=stepper i],[class*=ant-steps],[class*=wizard i]') || qa(e, '*').some(k => /^(Stepper|Steps)$/.test(nameOf(k))) || has('fullscreen'))) to('tearsheet', 'It holds a multi-step or full-screen task');
  if (id === 'modal' && S['side-panel']) to('side-panel', 'It opens from the side', 4);
  if (id === 'modal' && (attr(e, 'popper-placement') || ws.has('popover'))) to('popover', 'It is attached to a trigger', 2);
  if (id === 'button' || id === 'icon-button' || id === 'link') {
    if (popup && popup !== 'dialog' && popup !== 'false' && popup !== 'listbox' || ws.has('dropdown') || S['menu-button']) to(more && !bare ? 'overflow-menu' : 'menu-button', 'It opens a menu');
    else if (id !== 'link' && more && !bare) to('overflow-menu', 'It has a three-dot icon');
    else if (popup === 'listbox') to('dropdown', 'It opens a list of options');
    else if (id === 'button' && !bare && (icon || aria) && !comp) to('icon-button', 'It has an icon and no visible text');
    else if (id === 'button' && comp && !text && (has('icon') || has('starticon')) ) to('icon-button', 'It has an icon and no visible text');
    if (id === 'button' && /upload|browse files|choose file/i.test(text)) notes.push('If this opens a file picker, use FileUploaderButton.');
    if (id === 'button' && (q(e, '[class*=spin i]') || has('loading'))) notes.push('Swap in InlineLoading while the action runs.');
    if (id === 'button' && tag === 'a' && has('href')) notes.push('It navigates, so pass href to Button. If it reads as plain text, use Link.');
  }
  if (id === 'menu-button' && more && !bare) to('overflow-menu', 'Opened by a three-dot icon');
  if (id === 'menu-button' && role === 'menu') notes.push('Pair this menu with the button that opens it.');
  if (id === 'dropdown' || id === 'select') {
    if (has('multiple') || attr(e, 'aria-multiselectable') === 'true' || ws.has('multiple') || /multiple|tags/.test(attr(e, 'mode'))) to('multi-select', 'Several options can be chosen');
    else if (has('showsearch') || has('searchable') || (role === 'combobox' && tag === 'input') || (S.dropdown && !ctx.figma && tag !== 'select' && q(e, 'input[type=text]:not([readonly]),input[type=search]:not([readonly])') && ws.has('show') && ws.has('search'))) to('combo-box', 'People can type to filter');
    else if (tag === 'select') { if (id !== 'select') to('select', '<select> element', 2); }
    else if (id === 'dropdown' && best && best.id === 'dropdown' && !comp && (q(e, '.dropdown-menu a,.dropdown-item,[role=menuitem],[class*=dropdown-menu] button') && !q(e, '[role=option],[aria-selected]'))) to(more && !txt(q(e, 'button,a') || e).replace(/[^\p{L}]/gu, '') ? 'overflow-menu' : 'menu-button', 'The items look like actions or links, not values');
  }
  if (id === 'checkbox' || id === 'radio') { if (id === 'checkbox' && tag !== 'input' && !comp && q(e, 'input[type=radio]')) to('radio', 'It holds a radio input', 4); if (role === 'switch' || (ws.has('switch') || ws.has('toggle')) && !ws.has('private')) to('toggle', 'Styled as a switch', 4); }
  if (id === 'text-input') { if (S.search) to('search', 'Used for search', 3); if (has('multiline') || has('rows') && tag !== 'input') to('text-area', 'Set to several lines', 2); if (has('select')) to('dropdown', 'The select prop is set', 2); const ct = attr(e, 'type'); if (comp && ct === 'number') to('number-input', 'type is number', 1); if (comp && ct === 'password') to('password-input', 'type is password', 1); if (comp && /^(date|datetime-local)$/.test(ct)) to('date-picker', 'type is date', 1); if (comp && /^search|\bsearch\b/i.test(attr(e, 'placeholder'))) to('search', 'The placeholder says search', 1); if (comp && ct === 'checkbox') to('checkbox', 'type is checkbox', 1); if (comp && ct === 'file') to('file-uploader', 'type is file', 1); if (tag !== 'input' && !comp && !ctx.figma) { if (q(e, 'input,textarea,select')) return { pass: 1 }; } }
  if (/^(inline-notification|callout)$/.test(id)) { if (S.toast || st && st.pos === 'fixed') to('toast', 'It floats over the page'); if (qa(e, 'button,a').some(b => txt(b).replace(/[^\p{L}]/gu, '').length > 1)) notes.push('It holds an action, so use ActionableNotification.'); }
  if (id === 'toast' && st && st.pos !== 'fixed' && ctx.live && !(ctx.fixedIn && ctx.fixedIn(e))) { }
  if (id === 'tile') {
    const act = has('onclick') || st && st.cursor === 'pointer' || tag === 'a' || role === 'button' || kids(e).some(k => /CardActionArea/.test(nameOf(k) + cls(k))) || ws.has('clickable');
    if (qa(e, 'input[type=radio],input[type=checkbox]').length === 1 && qa(e, 'input,select,textarea').length === 1 || attr(e, 'aria-checked') || ws.has('selectable')) to('selectable-tile', 'It holds a single choice');
    else if (act) to('clickable-tile', 'The whole card is clickable');
    if (q(e, 'canvas,svg[class*=chart i]')) notes.push('The chart inside comes from @carbon/charts-react.');
  }
  if (id === 'data-table') {
    if (role === 'presentation' || (tag === 'table' && !q(e, 'th') && qa(e, 'tr').length && Math.max(...qa(e, 'tr').slice(0, 5).map(r => r.children.length)) <= 2)) { to('structured-list', 'Two columns of labels and values, with no headers', 1); }
    else {
      if (qa(e, 'th').filter(t => txt(t)).length > 2) { S[id] = Math.max(S[id], 93); why[id].push('It has several column headers'); }
      if (q(e, 'input[type=checkbox]') || has('checkboxselection') || has('rowselection')) notes.push('Rows can be selected: add TableSelectRow and TableBatchActions.');
      if (q(e, '[aria-sort],[class*=sort i]') || has('sortable') || qa(e, '*').some(k => /SortLabel/.test(nameOf(k)))) notes.push('Columns sort: set isSortable on DataTable.');
      if (qa(e, 'tbody tr').some(r => /[⋮⋯]/.test(txt(r)))) notes.push('Row menus become OverflowMenu in the last cell.');
      if (comp && /^(DataGrid|AgGridReact|Table)$/.test(comp) && has('columns')) notes.push('Your columns prop becomes headers: field to key, headerName or title to header.');
    }
  }
  if (id === 'radio' && S['content-switcher']) to('content-switcher', 'Styled as one joined control', 2);
  if (id === 'button-set') { const b = qa(e, 'button,a'); if (attr(e, 'data-toggle') === 'buttons' || b.some(x => attr(x, 'aria-pressed') || /\b(active|selected)\b/.test(cls(x)))) to('content-switcher', 'One option stays pressed', 3); if (e.closest('table')) return null; }
  if (id === 'pagination' || id === 'pagination-nav') { const size = q(e, 'select,[class*=page-size i],[class*=options-size i]') || /per page|rows/i.test(text) || has('rowsperpage') || has('pagesizeoptions') || has('showsizechanger') || ws.has('table'); if (id === 'pagination' && !size) to('pagination-nav', 'Numbered pages, with no page size control', -4); else if (id === 'pagination-nav' && size) to('pagination', 'It has a page size control'); }
  if (id === 'tag') { if (/^\d+\+?$/.test(text) || (comp === 'Badge' && (has('badgecontent') || has('count') || has('dot')))) to('badge-indicator', 'It shows a count', -6); else if (q(e, 'button,[class*=close i],[class*=delete i]') || has('ondelete') || has('closable') || has('onclose') || /[×✕]/.test(text)) notes.push('People can remove it, so use DismissibleTag.'); else if (has('onclick')) notes.push('It is clickable, so use OperationalTag or SelectableTag.'); }
  if (id === 'side-nav' && e.closest('header')) return null;
  if (id === 'header' && (/^h[1-6]$/.test(tag) || ctx.figma && box && (box.w < 640 || box.y > 60))) return null;
  if (id === 'header' && best && best.term === 'header' && box && ctx.live && (box.w < ctx.vw * .8 || box.y > 80)) return null;
  if (id === 'code-snippet' && tag === 'code' && text.length < 60) notes.push('Set type="inline".');
  if (id === 'link' && !bare && !aria && !icon) return null;
  if (id === 'form' && tag !== 'form' && !comp) return null;
  if (id === 'tooltip' && comp && comp === 'Tooltip') { const k = kids(e)[0]; if (k && /IconButton|ActionIcon/.test(nameOf(k))) notes.push('Carbon’s IconButton has this tooltip built in. Remove the wrapper.'); }
  if (S[id] < 45) return null;

  const carbon = isCarbon(e) || (comp && libOf(ctx.imports[comp.split('.')[0]] || '') === 'carbon' ? (/carbon-components/.test(ctx.imports[comp.split('.')[0]]) ? 'v10' : 'v11') : '');
  const kind = kindOf(e, id, ws, st), g = GUIDES[C[id].guide];
  const alts = Object.keys(S).filter(k => k !== id && S[k] >= 30).sort((a, b) => S[b] - S[a]);
  if (g) for (const n of Object.values(g.nodes)) for (const o of n[1]) if (o[1][0] !== '>' && o[1] !== id && !alts.includes(o[1])) alts.push(o[1]);
  let from = comp || (ctx.figma ? (attr(e, 'data-set') || attr(e, 'data-name') || 'layer') : tag + cls(e).split(/\s+/).filter(c => c && !/^(active|show|open|selected|disabled|is-|css-|sc-|jss|[a-z]{1,3}-\d)/.test(c) && words(c).length).slice(0, 3).map(c => '.' + c.replace(/[_-]+[A-Za-z]*\d[\w-]*$/, '')).join(''));
  return { id, conf: Math.round(S[id]), why: Array.from(new Set(why[id])).slice(0, 4), alts: alts.slice(0, 4), kind, notes, from: clip(from, 60), label: labelFor(e, id), items: itemsOf(e, id), carbon };
}

/* ---------- walking a tree ---------- */
function scan(root, opt) {
  const ctx = Object.assign({ imports: {}, lib: '', unknown: {}, vw: 1280 }, opt || {}), out = [];
  const skip = ctx.skip || (() => false);
  (function walk(e, stack, depth) {
    if (depth > 400 || out.length > 3000 || skip(e)) return;
    let m = null; try { m = judge(e, Object.assign(ctx, { inCard: stack.includes('tile') })); } catch (err) { ctx.err = err; }
    let next = stack;
    if (m && !m.pass) {
      const blocked = stack.some(s => owns(s, m.id)) || (/^(button|icon-button|link)$/.test(m.id) && inPart(e, stack));
      if (!blocked) { const b = ctx.box && ctx.box(e); if (b) m.box = [b.x, b.y, b.w, b.h].map(Math.round); if (ctx.where) m.where = ctx.where(e); out.push(m); next = stack.concat(m.id); if (ctx.each) ctx.each(m, e); }
    }
    for (const k of kids(e)) walk(k, next, depth + 1);
  })(root, [], 0);
  return { items: out, unknown: ctx.unknown, err: ctx.err };
}
/* Buttons and links that a parent provides through its own props */
function inPart(e, stack) {
  const c = s => e.closest && e.closest(s);
  if (stack.some(s => /modal|tearsheet|side-panel/.test(s)) && (c('[class*=modal-footer i],[class*=dialog-footer i],[class*=DialogActions],[class*=modal-header i],[class*=drawer-header i],[class*=offcanvas-header i],footer') || /close/i.test(cls(e) + attr(e, 'aria-label')) || c('[data-cm-name=DialogActions],[data-cm-name="Modal.Footer"],[data-cm-name=ModalFooter],[data-cm-name=DialogFooter]'))) return true;
  if (stack.includes('tabs') && c('[role=tab],[role=tablist],.nav-tabs,[class*=tab-list i],[class*=tabs-nav i]')) return true;
  if (stack.includes('accordion') && (attr(e, 'aria-expanded') || c('summary,[class*=accordion-header i]'))) return true;
  if (stack.includes('data-table') && c('th')) return true;
  return false;
}

/* ---------- reading pasted code (HTML, JSX, TSX, Vue, Angular) ---------- */
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
function parse(src, doc) {
  const DOC0 = doc; doc = doc.implementation.createHTMLDocument('');
  const root = doc.createElement('div'), stack = [root], lines = new WeakMap(), imports = {};
  src.replace(/import\s+(?:type\s+)?([^'"]*?)\s+from\s*['"]([^'"]+)['"]/g, (_, w, m) => { const sub = /^[\w]+$/.test(w.trim()) ? w.trim() : ''; if (sub) imports[sub] = m; else w.replace(/[{}]/g, ',').split(',').forEach(x => { const a = x.trim().split(/\s+as\s+/).pop(); if (a) imports[a] = m; }); return ''; });
  const isJsx = /className=|=\{|\bimport\b[^;]*from|<[A-Z]\w*[\s/>]/.test(src) && !/^\s*<!doctype/i.test(src);
  let i = 0, line = 1, depth = 0, N = src.length, buf = ''; const flush = () => { const t = buf.replace(/\s+/g, ' '); if (t.trim() && stack.length > 1) stack[stack.length - 1].appendChild(doc.createTextNode(t)); buf = ''; };
  const adv = n => { for (let k = 0; k < n; k++) if (src[i++] === '\n') line++; };
  const braces = []; /* brace depth at each open tag */
  while (i < N) {
    const ch = src[i];
    if (src.startsWith('<!--', i)) { const e = src.indexOf('-->', i); adv((e < 0 ? N : e + 3) - i); continue; }
    if (isJsx && src.startsWith('/*', i)) { const e = src.indexOf('*/', i); adv((e < 0 ? N : e + 2) - i); continue; }
    if (isJsx && stack.length === 1 && src.startsWith('//', i) && src[i - 1] !== ':') { const e = src.indexOf('\n', i); adv((e < 0 ? N : e) - i); continue; }
    if (isJsx && (stack.length === 1 || depth > (braces[braces.length - 1] || 0)) && (ch === '"' || ch === "'")) { let j = i + 1; while (j < N && src[j] !== ch && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1; const lit = src.slice(i + 1, j); if (stack.length > 1 && /^[A-Z][\w ]{1,30}$/.test(lit)) buf += ' ' + lit; adv(j + 1 - i); continue; }
    if (isJsx && ch === '{') { depth++; adv(1); continue; }
    if (isJsx && ch === '}') { depth--; adv(1); continue; }
    if (ch === '<') {
      let m = /^<\/\s*([\w.:-]*)\s*>/.exec(src.slice(i, i + 120));
      if (m) { flush(); const n = m[1]; let k = stack.length - 1; while (k > 0 && stack[k].__n !== n) k--; if (k > 0) { stack.length = k; depth = braces[k - 1]; braces.length = k - 1; } adv(m[0].length); continue; }
      m = /^<([A-Za-z][\w.:-]*)(?=[\s/>])/.exec(src.slice(i, i + 120));
      if (!m && src.startsWith('<>', i)) { adv(2); continue; }
      if (m && !(isJsx && stack.length === 1 && /[\w)\]]/.test(src[i - 1] || ' '))) {
        flush(); const n = m[1], at = line; adv(m[0].length);
        const A = {}; let self = false, bad = 0;
        while (i < N && bad++ < 400) {
          while (/\s/.test(src[i] || '')) adv(1);
          if (src.startsWith('/>', i)) { self = true; adv(2); break; } if (src[i] === '>') { adv(1); break; }
          if (src[i] === '{') { adv(skipB(src, i) - i); continue; }
          const a = /^[^\s=>\/{]+/.exec(src.slice(i, i + 200)); if (!a) { adv(1); continue; }
          adv(a[0].length); let v = ''; const sv = i; while (/\s/.test(src[i] || '') && i - sv < 40) adv(1);
          if (src[i] === '=') { adv(1); while (/\s/.test(src[i] || '')) adv(1); const c = src[i]; if (c === '"' || c === "'") { const e = src.indexOf(c, i + 1); v = src.slice(i + 1, e < 0 ? N : e); adv((e < 0 ? N : e + 1) - i); } else if (c === '{') { const e = skipB(src, i); v = src.slice(i + 1, e - 1).trim(); const s = v.match(/^['"`]([^'"`$]*)['"`]$/); const cm = /^class/i.test(a[0]) && !s; v = s ? s[1] : cm ? (v.match(/['"`]([^'"`]*)['"`]/g) || []).map(x => x.slice(1, -1).replace(/\$\{[^}]*\}/g, ' ')).join(' ') + ' ' + (v.match(/styles?\.(\w+)/g) || []).map(x => x.split('.')[1]).join(' ') : v; if (v === 'false') { adv(e - i); continue; } adv(e - i); } else { const w = /^[^\s>]+/.exec(src.slice(i, i + 300)); v = w ? w[0] : ''; adv(v.length); } }
          A[a[0]] = v;
        }
        const cap = /^[A-Z]/.test(n) || /\.[A-Z]/.test(n), kebab = /^(mat|el|v|ion|p|nz|b|a|q|ng|clr|kendo)-/.test(n), ln = n.toLowerCase();
        if (/^(script|style)$/.test(ln)) { const e = src.toLowerCase().indexOf('</' + ln, i); if (!self && /<template|<div|<main/i.test(src)) adv((e < 0 ? N : e) - i); if (!isJsx) continue; }
        let el; try { el = doc.createElement(cap || kebab ? 'x-c' : ln === 'template' ? 'div' : ln); } catch (_) { el = doc.createElement('div'); }
        if (cap || kebab) { el.__name = cap ? n : n.replace(/^[a-z]+-/, '').split('-').map(w => w[0] ? w[0].toUpperCase() + w.slice(1) : '').join(''); el.setAttribute('data-cm-name', el.__name); }
        for (const k in A) { let nm = k.toLowerCase().replace(/^[:@]|^v-bind:|^\[|^\(|[\])]$/g, ''); if (/^(@click|\(click\)|v-on:click)$/.test(k)) nm = 'onclick'; if (nm === 'classname' || nm === 'ngclass') nm = 'class'; if (nm === 'style' || nm === 'srcdoc') continue; try { el.setAttribute(nm, nm === 'class' && el.getAttribute('class') ? el.getAttribute('class') + ' ' + A[k] : A[k]); } catch (_) {} if (/^mat-(raised|flat|stroked|icon|fab)?-?button$/.test(nm)) el.setAttribute('class', 'button ' + nm); }
        el.__n = n; lines.set(el, at);
        if (/^(li|option|tr|td|th)$/.test(ln)) { const top = stack[stack.length - 1]; if (top.__n === n) { stack.pop(); braces.pop(); } }
        stack[stack.length - 1].appendChild(el);
        if (isJsx) for (const k in A) if (/<[A-Z][\w.]*[\s/>]/.test(A[k]) && A[k].length < 2e5) { const sub = parse(A[k], DOC0); for (const c of Array.from(sub.root.children)) { [c].concat(Array.from(c.querySelectorAll('*'))).forEach(x => lines.set(x, at)); el.appendChild(c); } }
        if (!self && !(VOID.test(ln) && !cap)) { stack.push(el); braces.push(depth); }
        continue;
      }
    }
    if (!isJsx || (stack.length > 1 && depth === (braces[braces.length - 1] || 0))) buf += ch;
    adv(1);
  }
  flush();
  const dec = { '&nbsp;':' ', '&amp;':'&', '&lt;':'<', '&gt;':'>', '&times;':'×', '&hellip;':'…', '&vellip;':'⋮', '&#8942;':'⋮' }, tw = doc.createTreeWalker(root, 4); for (let n; (n = tw.nextNode());) if (n.data.includes('&')) n.data = n.data.replace(/&[#\w]+;/g, x => dec[x] || ' ');
  return { root, lines, imports };
}
function skipB(s, i) { let d = 0, qt = ''; for (; i < s.length; i++) { const c = s[i]; if (qt) { if (c === '\\') i++; else if (c === qt) qt = ''; continue; } if (c === '"' || c === "'" || c === '`') qt = c; else if (c === '{') d++; else if (c === '}' && !--d) return i + 1; } return s.length; }
function scanCode(src, doc) {
  const p = parse(src, doc), libs = Object.values(p.imports).map(libOf).filter(x => x && x !== 'carbon');
  const r = scan(p.root, { imports: p.imports, lib: libs[0] || '', where: e => 'line ' + (p.lines.get(e) || '?') });
  for (const k in r.unknown) if (libOf(p.imports[k] || '') === 'carbon' || /^(lucide|react-icons|@mui\/icons|@ant-design\/icons|@carbon\/icons)/.test(p.imports[k] || '') || /Icon$/.test(k)) delete r.unknown[k];
  return r;
}
/* Live pages: computed style and position */
function liveOpts(win, skip) {
  const rgb = s => { const m = (s || '').match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]] : null; };
  return { live: 1, vw: win.innerWidth, skip,
    css: e => { const s = win.getComputedStyle(e); return { bg: rgb(s.backgroundColor), border: parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && (rgb(s.borderTopColor) || [0,0,0,0])[3] > .1, radius: parseFloat(s.borderTopLeftRadius) || 0, pos: s.position, z: +s.zIndex || 0, cursor: s.cursor, shadow: s.boxShadow !== 'none' }; },
    box: e => { const r = e.getBoundingClientRect(); return { x: r.left + win.scrollX, y: r.top + win.scrollY, w: r.width, h: r.height }; },
    lastIcon: e => { const k = e.lastElementChild; return !!k && !txt(k) && !!(k.matches('svg,i,img') || k.querySelector('svg,i,img')); } };
}

/* ---------- grouping ---------- */
const VAR = { button: k => k + ' button', 'icon-button': k => k + ' icon button', tag: k => k + ' tag', 'inline-notification': k => k + ' notification', toast: k => k + ' toast', callout: k => k + ' callout' };
function group(items) {
  const m = new Map();
  for (const it of items) { const key = [it.id, it.kind, it.from, it.carbon].join('|'); let g = m.get(key); if (!g) m.set(key, g = Object.assign({}, it, { key, n: 0, where: [], labels: [], idx: [] })); g.n++; g.idx.push(it.i); if (it.where && g.where.length < 30) g.where.push(it.where); if (it.label && !g.labels.includes(it.label) && g.labels.length < 12) g.labels.push(it.label); for (const x of it.notes || []) if (!g.notes.includes(x)) g.notes = g.notes.concat(x); g.conf = Math.min(g.conf, it.conf); }
  return Array.from(m.values());
}

/* ---------- starter code ---------- */
const J = s => JSON.stringify(s || ''), X = s => String(s || '').replace(/[{}<>]/g, '');
function snippet(id, m) {
  m = m || {}; const c = C[id], L = X(m.label) || '', l = d => J(L || d), slug = d => J((L || d).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || d);
  const K = /^(primary|secondary|tertiary|ghost|danger)$/.test(m.kind) ? m.kind : 'primary', N = /^(error|success|warning|info)$/.test(m.kind) ? m.kind : 'info', it = (d => (m.items && m.items.length ? m.items : d).map(X));
  const opt = it(['Option one', 'Option two']).map((t, i) => `{ id: 'opt-${i + 1}', text: ${J(t)} }`).join(', ');
  const each = (d, f) => it(d).map(f).join('\n');
  const T = {
    button: `<Button kind="${K}">${L || 'Save'}</Button>`,
    'icon-button': `<IconButton kind="${K}" label=${l('Edit')}>\n  <Edit />\n</IconButton>`,
    'button-set': `<ButtonSet>\n  <Button kind="secondary">Cancel</Button>\n  <Button kind="primary">Save</Button>\n</ButtonSet>`,
    link: `<Link href="#">${L || 'View details'}</Link>`,
    'menu-button': `<MenuButton label=${l('Actions')}>\n${each(['Edit', 'Duplicate'], t => `  <MenuItem label=${J(t)} />`)}\n</MenuButton>`,
    'overflow-menu': `<OverflowMenu aria-label=${l('More actions')} flipped>\n${each(['Edit', 'Duplicate'], t => `  <OverflowMenuItem itemText=${J(t)} />`)}\n  <OverflowMenuItem itemText="Delete" hasDivider isDelete />\n</OverflowMenu>`,
    'combo-button': `<ComboButton label=${l('Deploy')}>\n  <MenuItem label="Deploy later" />\n  <MenuItem label="Save as draft" />\n</ComboButton>`,
    'text-input': `<TextInput id=${slug('name')} labelText=${l('Name')} />`,
    'password-input': `<PasswordInput id=${slug('password')} labelText=${l('Password')} />`,
    'text-area': `<TextArea id=${slug('notes')} labelText=${l('Notes')} rows={4} />`,
    'number-input': `<NumberInput id=${slug('amount')} label=${l('Amount')} min={0} max={100} step={1} defaultValue={1} />`,
    search: `<Search id="search" size="lg" labelText=${l('Search')} placeholder=${l('Search')} />`,
    select: `<Select id=${slug('region')} labelText=${l('Region')}>\n${each(['Option one', 'Option two'], (t, i) => `  <SelectItem value="opt-${i + 1}" text=${J(t)} />`)}\n</Select>`,
    dropdown: `<Dropdown\n  id=${slug('region')}\n  titleText=${l('Region')}\n  label="Choose an option"\n  items={[${opt}]}\n  itemToString={(item) => item?.text ?? ''}\n/>`,
    'combo-box': `<ComboBox\n  id=${slug('region')}\n  titleText=${l('Region')}\n  items={[${opt}]}\n  itemToString={(item) => item?.text ?? ''}\n  shouldFilterItem={({ item, inputValue }) =>\n    !inputValue || item.text.toLowerCase().includes(inputValue.toLowerCase())}\n/>`,
    'multi-select': `<MultiSelect\n  id=${slug('regions')}\n  titleText=${l('Regions')}\n  label="Choose options"\n  items={[${opt}]}\n  itemToString={(item) => item?.text ?? ''}\n/>`,
    'date-picker': `<DatePicker datePickerType="single">\n  <DatePickerInput id=${slug('date')} labelText=${l('Date')} placeholder="mm/dd/yyyy" />\n</DatePicker>`,
    'time-picker': `<TimePicker id=${slug('time')} labelText=${l('Time')}>\n  <TimePickerSelect id="am-pm" aria-label="AM or PM">\n    <SelectItem value="AM" text="AM" />\n    <SelectItem value="PM" text="PM" />\n  </TimePickerSelect>\n</TimePicker>`,
    checkbox: `<Checkbox id=${slug('agree')} labelText=${l('I agree')} />`,
    radio: `<RadioButtonGroup legendText=${l('Choose one')} name=${slug('choice')} defaultSelected="a">\n  <RadioButton id="a" value="a" labelText="Option one" />\n  <RadioButton id="b" value="b" labelText="Option two" />\n</RadioButtonGroup>`,
    toggle: `<Toggle id=${slug('alerts')} labelText=${l('Alerts')} labelA="Off" labelB="On" />`,
    slider: `<Slider id=${slug('level')} labelText=${l('Level')} min={0} max={100} value={50} />`,
    'file-uploader': `<FileUploader\n  labelTitle=${l('Upload files')}\n  labelDescription="Max file size is 500 MB."\n  buttonLabel="Add file"\n  filenameStatus="edit"\n/>`,
    form: `<Form>\n  <Stack gap={7}>\n    <TextInput id="field" labelText="Field" />\n    <Button type="submit">Save</Button>\n  </Stack>\n</Form>`,
    modal: `<Modal\n  open={open}\n  modalHeading=${l('Delete item?')}\n  primaryButtonText="Confirm"\n  secondaryButtonText="Cancel"\n  onRequestClose={() => setOpen(false)}\n>\n  <p>Explain what will happen.</p>\n</Modal>`,
    tearsheet: `<Tearsheet open={open} onClose={() => setOpen(false)} aria-label=${l('Create item')}>\n  {/* header, body and footer: see the Tearsheet stories */}\n</Tearsheet>`,
    'side-panel': `<SidePanel\n  open={open}\n  title=${l('Details')}\n  onRequestClose={() => setOpen(false)}\n  slideIn\n  selectorPageContent="#main"\n>\n  <p>Details go here.</p>\n</SidePanel>`,
    tooltip: `<Tooltip label=${l('Short hint')} align="top">\n  <button type="button">Trigger</button>\n</Tooltip>`,
    toggletip: `<Toggletip>\n  <ToggletipButton label="More information">\n    <Information />\n  </ToggletipButton>\n  <ToggletipContent>\n    <p>${L || 'Longer help text.'}</p>\n  </ToggletipContent>\n</Toggletip>`,
    popover: `<Popover open={open} align="bottom">\n  <button type="button" onClick={() => setOpen(!open)}>Filters</button>\n  <PopoverContent>Custom content</PopoverContent>\n</Popover>`,
    'inline-notification': `<InlineNotification kind="${N}" title=${l('Something happened')} subtitle="Say what to do next." />`,
    toast: `<ToastNotification kind="${N}" title=${l('Saved')} subtitle="Your changes are live." timeout={5000} />`,
    callout: `<Callout kind="${N === 'warning' ? 'warning' : 'info'}" title=${l('Before you start')} subtitle="Guidance that stays on the page." />`,
    'progress-bar': `<ProgressBar label=${l('Uploading')} value={40} max={100} />`,
    loading: `<Loading description=${l('Loading')} withOverlay={false} />`,
    'inline-loading': `<InlineLoading status="active" description=${l('Saving')} />`,
    skeleton: `<SkeletonText heading />\n<SkeletonText paragraph lineCount={3} />`,
    'empty-state': `<EmptyState title=${l('No items yet')} subtitle="Create one to get started." />`,
    'error-page': `<FullPageError kind="404" title=${l('Page not found')} label="Error 404" />`,
    'data-table': (() => { const h = it(['Name', 'Status']); return `const headers = [\n${h.map((t, i) => `  { key: 'col${i + 1}', header: ${J(t)} },`).join('\n')}\n];\n// each row needs an id: { id: '1', col1: '…' }\n<DataTable rows={rows} headers={headers} isSortable>\n  {({ rows, headers, getHeaderProps, getRowProps, getTableProps, getCellProps }) => (\n    <TableContainer>\n      <Table {...getTableProps()}>\n        <TableHead>\n          <TableRow>\n            {headers.map((header) => {\n              const { key, ...rest } = getHeaderProps({ header });\n              return <TableHeader key={key} {...rest}>{header.header}</TableHeader>;\n            })}\n          </TableRow>\n        </TableHead>\n        <TableBody>\n          {rows.map((row) => {\n            const { key, ...rest } = getRowProps({ row });\n            return (\n              <TableRow key={key} {...rest}>\n                {row.cells.map((cell) => <TableCell key={cell.id}>{cell.value}</TableCell>)}\n              </TableRow>\n            );\n          })}\n        </TableBody>\n      </Table>\n    </TableContainer>\n  )}\n</DataTable>`; })(),
    'structured-list': `<StructuredListWrapper aria-label=${l('Details')}>\n  <StructuredListBody>\n    <StructuredListRow>\n      <StructuredListCell noWrap>Label</StructuredListCell>\n      <StructuredListCell>Value</StructuredListCell>\n    </StructuredListRow>\n  </StructuredListBody>\n</StructuredListWrapper>`,
    'contained-list': `<ContainedList label=${l('Items')} kind="on-page">\n  <ContainedListItem>Item one</ContainedListItem>\n  <ContainedListItem>Item two</ContainedListItem>\n</ContainedList>`,
    list: `<UnorderedList>\n  <ListItem>Item one</ListItem>\n  <ListItem>Item two</ListItem>\n</UnorderedList>`,
    tile: `<Tile>\n  <h3>${L || 'Title'}</h3>\n  <p>Content</p>\n</Tile>`,
    'clickable-tile': `<ClickableTile href="#">\n  <h3>${L || 'Title'}</h3>\n  <p>Content</p>\n</ClickableTile>`,
    'selectable-tile': `<TileGroup legend="Choose one" name="plan" defaultSelected="a">\n  <RadioTile id="a" value="a">${L || 'Option one'}</RadioTile>\n  <RadioTile id="b" value="b">Option two</RadioTile>\n</TileGroup>`,
    'expandable-tile': `<ExpandableTile tileCollapsedIconText="Show more" tileExpandedIconText="Show less">\n  <TileAboveTheFoldContent>${L || 'Summary'}</TileAboveTheFoldContent>\n  <TileBelowTheFoldContent>More detail</TileBelowTheFoldContent>\n</ExpandableTile>`,
    tag: `<Tag type="${/^(red|green|blue|magenta|gray)$/.test(m.kind) ? m.kind : 'gray'}">${L || 'Active'}</Tag>`,
    'badge-indicator': `<IconButton kind="ghost" size="lg" label="Notifications" badgeCount={4}>\n  <Notification />\n</IconButton>`,
    avatar: `<UserAvatar name=${l('Ana Lopez')} size="md" />`,
    'code-snippet': `<CodeSnippet type="multi">{code}</CodeSnippet>`,
    'tree-view': `<TreeView label=${l('Folders')}>\n  <TreeNode id="a" label="Parent" isExpanded>\n    <TreeNode id="a-1" label="Child" />\n  </TreeNode>\n</TreeView>`,
    accordion: `<Accordion>\n${each(['Section one', 'Section two'], t => `  <AccordionItem title=${J(t)}>Content</AccordionItem>`)}\n</Accordion>`,
    tabs: `<Tabs>\n  <TabList aria-label=${J('Page sections')}>\n${each(['Overview', 'Details'], t => `    <Tab>${t}</Tab>`)}\n  </TabList>\n  <TabPanels>\n${each(['Overview', 'Details'], t => `    <TabPanel>${t} content</TabPanel>`)}\n  </TabPanels>\n</Tabs>`,
    'content-switcher': `<ContentSwitcher onChange={({ name }) => setView(name)}>\n${each(['Grid', 'List'], (t, i) => `  <Switch name="view-${i + 1}" text=${J(t)} />`)}\n</ContentSwitcher>`,
    breadcrumb: `<Breadcrumb noTrailingSlash>\n${it(['Home', 'Projects', 'Current page']).map((t, i, a) => i === a.length - 1 ? `  <BreadcrumbItem isCurrentPage>${t}</BreadcrumbItem>` : `  <BreadcrumbItem href="#">${t}</BreadcrumbItem>`).join('\n')}\n</Breadcrumb>`,
    pagination: `<Pagination page={1} pageSize={10} pageSizes={[10, 25, 50]} totalItems={103} onChange={({ page, pageSize }) => load(page, pageSize)} />`,
    'pagination-nav': `<PaginationNav page={0} totalItems={12} itemsShown={5} onChange={(page) => load(page)} />`,
    'progress-indicator': `<ProgressIndicator currentIndex={1}>\n${each(['Details', 'Access', 'Review'], t => `  <ProgressStep label=${J(t)} />`)}\n</ProgressIndicator>`,
    header: `<Header aria-label="Product name">\n  <SkipToContent />\n  <HeaderName href="#" prefix="">Product name</HeaderName>\n  <HeaderNavigation aria-label="Main">\n${each(['Overview', 'Reports'], t => `    <HeaderMenuItem href="#">${t}</HeaderMenuItem>`)}\n  </HeaderNavigation>\n  <HeaderGlobalBar>\n    <HeaderGlobalAction aria-label="Notifications">\n      <Notification size={20} />\n    </HeaderGlobalAction>\n  </HeaderGlobalBar>\n</Header>`,
    'side-nav': `<SideNav aria-label="Side navigation" expanded isPersistent>\n  <SideNavItems>\n${each(['Dashboard', 'Settings'], t => `    <SideNavLink href="#">${t}</SideNavLink>`)}\n  </SideNavItems>\n</SideNav>`,
    'page-header': `<PageHeader>\n  <PageHeaderContent title=${l('Page title')} />\n</PageHeader>`
  };
  if (!T[id]) return '';
  const icons = Array.from(new Set((T[id].match(/<(Edit|Information|Notification)\b/g) || []).map(s => s.slice(1)))), used = new Set((T[id].match(/<([A-Z]\w+)/g) || []).map(s => s.slice(1)));
  const imp = Array.from(used).filter(n => !icons.includes(n));
  return `import { ${imp.join(', ')} } from '${c.pkg === 'p' ? '@carbon/ibm-products' : '@carbon/react'}';\n` + (icons.length ? `import { ${icons.join(', ')} } from '@carbon/icons-react';\n` : '') + '\n' + T[id];
}

/* ---------- drawing a component's outline ---------- */
function glyph(id) {
  const g = (C[id] || {}).glyph || ''; let o = '';
  for (const s of g.split(';')) {
    const [body, mod] = s.split('|'), t = body[0], a = body.slice(1).split(' ').map(Number), on = mod === 'w' ? 'gw' : mod === 'b' ? 'gb' : 'gs';
    const rect = (c, r) => `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="${a[4] || r || 0}" class="${c}"/>`;
    if (t === 'p') o += `<path d="M${body.slice(1)}" class="${mod === 'k' ? 'gi' : mod === 'dash' ? 'gs gd' : on}"/>`;
    else if (t === 'r') o += rect('gs'); else if (t === 'R') o += rect(mod === 'b' ? 'gp gb' : 'gp gs'); else if (t === 'f') o += rect('gf'); else if (t === 'F') o += rect('gx'); else if (t === 'a') o += rect('ga'); else if (t === 'I') o += rect('gi');
    else if (t === 'A') o += a.length > 3 ? rect('ga') : `<path d="M${a[0]} ${a[1]}h${a[2]}" class="gb g3"/>`;
    else if (t === 'l') o += `<rect x="${a[0]}" y="${a[1] - 1.25}" width="${a[2]}" height="2.5" class="gl"/>`; else if (t === 'w') o += `<rect x="${a[0]}" y="${a[1] - 1.25}" width="${a[2]}" height="2.5" class="gW"/>`;
    else if (t === 'u') o += `<path d="M${a[0]} ${a[1]}h${a[2]}" class="gs"/>`; else if (t === 'c') o += `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" class="gs"/>`;
    else if (t === 'd') o += `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" class="ga"/>`; else if (t === 'D') o += `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" class="gW"/>`;
    else if (t === 'v') o += `<path d="M${a[0] - 3} ${a[1] - 1.5}l3 3 3-3" class="${on}"/>`; else if (t === 'x') o += `<path d="M${a[0] - 3} ${a[1] - 3}l6 6m0-6l-6 6" class="gs"/>`;
    else if (t === 'k') o += `<path d="M${a[0]} ${a[1]}l3 3 5-6" class="gb"/>`; else if (t === 's') o += `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[2]}" class="gs"/>`;
  }
  return `<svg viewBox="0 0 64 40" class="glyph" aria-hidden="true">${o}</svg>`;
}
const GLYPHCSS = '.glyph{fill:none;stroke-width:1.5;display:block}.gs{stroke:var(--g-line,#8d8d8d);fill:none}.gd{stroke-dasharray:3 2}.gf{fill:var(--g-fill,#e0e0e0)}.gx{fill:var(--g-fill,#e0e0e0);opacity:.6}.gp{fill:var(--g-paper,#fff);stroke:var(--g-line,#8d8d8d)}.ga{fill:var(--g-accent,#0f62fe)}.gi{fill:var(--g-ink,#161616)}.gl{fill:var(--g-line,#8d8d8d)}.gW{fill:var(--g-on,#fff)}.gw{stroke:var(--g-on,#fff)}.gb{stroke:var(--g-accent,#0f62fe)}.g3{stroke-width:3}';

/* status of a group: ready, decide, product (needs the IBM Products package), custom (nothing direct), carbon (done) */
const status = g => g.carbon === 'v11' ? 'carbon' : C[g.id].pkg === 'x' ? 'custom' : g.conf >= 78 && !(C[g.id].guide && g.conf < 90 && !/^(select|toggle|checkbox|progress-bar|pagination|combo-box|multi-select|overflow-menu|skeleton)$/.test(g.id)) ? 'ready' : 'decide';

const API = { C, GUIDES, scan, scanCode, parse, liveOpts, group, snippet, glyph, GLYPHCSS, status, named, words, VAR, version: '1.0' };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.CarbonMap = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
