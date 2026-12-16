# Madame Moston

French and Latin teaching resources. One folder per lesson.

## Lessons

- [Year 8 Scholars Practice Hub: the practice apps on one page](year8-scholars-practice-hub/)
- [Year 8 Christmas Vocab and Verbs Escape Game](year8-christmas-vocab-verbs-escape-game/)
- [Year 8 Scholars Christmas Escape Game (Two Rooms)](year8-scholars-christmas-escape-game-two-rooms/)
- [Year 8 Scholars Verb Vocabulary Practice: Flocons de verbes](year8-scholars-verb-vocab-practice/)
- [Year 8 Scholars Vocabulary Booklet Practice: Le Tour des mots](year8-scholars-vocab-booklet-practice/)
- [Year 6 Latin Pompeii Escape Game (Two Rooms)](year6-latin-pompeii-escape-game-two-rooms/)
- [Year 5–6 Operation Save Christmas Escape Game](year5-6-operation-save-christmas-escape-game/)
- [Year 5–6 Operation Save Christmas Escape Game (No Audio)](year5-6-operation-save-christmas-no-audio-escape-game/)
- [Year 5–6 Christmas Vocab Practice: Light up the Market](year5-6-christmas-vocab-practice/)

## The home page

https://adelinemoston.github.io/Madame-Moston/ shows each lesson as a tile (`index.html`). The headers, order, wording, colours and icons come from `tiles.js`.

- **Add a lesson:** add its folder to the repo. A tile appears at the front of its section once the site rebuilds (`folders.js` lists the folders). The year group comes from the folder name (`year8-scholars-...`) and the wording from the page's `<title>` (`Name – short description`).
- **Which section a new tile goes in:** the folder name decides. *latin* or *roman* goes in Latin; *french*, *verb*, *vocab*, *grammar*, *scholars* and similar go in French; *classroom*, *timer* and similar go in Classroom; anything else goes in Misc.
- **Change the headers:** edit `SECTIONS` at the top of `tiles.js`.
- **Choose a tile's wording, colour or icon:** add or edit its block in `tiles.js`.
- **Add something from another repo:** add a block to `tiles.js` with a `link` line giving its web address.
- **Change the order on one device:** drag the tiles. The browser remembers the order.
- **Change the order for everyone:** open https://adelinemoston.github.io/Madame-Moston/?teacher, drag the tiles, choose *Copy order for everyone*, then paste over `tiles.js` on GitHub and commit.

`home/` holds the font (Bricolage Grotesque, SIL Open Font License) and the drag-and-drop script (SortableJS, MIT licence).
