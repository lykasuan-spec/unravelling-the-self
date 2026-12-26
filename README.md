# Unravelling the Self: easy code guide

## Run it
Unzip, open the folder in VS Code, then double-click index.html.

## Live link
https://lykasuan-spec.github.io/unravelling-the-self/

The page works on phones and computers. Share the live link; no login or local server is needed.

## The files
- index.html (Home), one page per topic, about.html, references.html: words and pictures (HTML)
- css/style.css: colors, sizes and layout (CSS)
- js/script.js: budget, poll and wellness buttons (JavaScript)
- images/: the pictures

## HTML words
- header, footer, section: top, bottom, one topic
- h1 to h3: headings. p: paragraph. ul and li: a list
- img: picture (src = which file, alt = description)
- a: link (href = where it goes)
- details and summary: a card that opens
- label and input: choices and boxes to type in
- class: a style name. id: a unique name

## CSS words
`selector { property: value; }`
- padding: space inside. margin: space outside
- border-radius: round corners
- display: flex with flex-wrap: cards side by side that move down on phones

## Questions your teacher may ask
1. How does it fit a phone? flex-wrap, and max-width: 100% on images.
2. How do quizzes work? CSS hides the mark, and `input:checked ~ .right` shows it.
3. What is onclick? It runs a function when a button is pressed.
4. Why are sections different colors? Each has its own class.

## Edit
Change the words between tags. Members are in about.html. Theme colors are used throughout of style.css.

## Backgrounds and buttons
- background-image puts a picture behind a section (part 5 of style.css).
- The Previous and Next buttons are links inside <div class="pager">.

## Menu and pages
- The menu is a details tag holding links to every page.
- Each page has its own copy of the menu, so change it in every .html file.

## Real photos
See images/photos/PUT-PHOTOS-HERE.txt. A drawing shows until the photo is added. onerror is what switches to the drawing.

## Publish (GitHub Pages)
1. github.com > New repository > Public.
2. Upload the contents of this folder (index.html at the top) > Commit.
3. Settings > Pages > Deploy from a branch > main, /(root) > Save.
4. Open the link in a private window to check it needs no login.
