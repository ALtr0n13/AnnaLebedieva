# Anna Lebedieva, portfolio

- **Change text:** open `projects.js`. All projects, captions and connections are there.
- **Change colours, text sizes, spacing or speed:** the block called THE SYSTEM at the top of `style.css`.
- **Preview on the map:** it shows the first picture of a project, from `img/small/`. If you change the first picture, put a small copy (about 420 wide) there with the same name.
- **Add a picture:** put it in `img/` as `name.webp`, add it to `images` in the project and add its size at the end of `projects.js`.
- **The sentence on the map:** `about` in each project. One short sentence, about 80 letters.
- **Home page:** `home` (map with icons, map with photos, or slide show) and `words` (the font of the seven map words) at the top of `projects.js`.
- **The squares under the map:** `squares` in a project, with pictures from `img/sq/` (640 × 640). Four squares fill one row. On a phone there is no map, only the squares.
- **Groups:** each project has a `group`. The order of the groups is `GROUPS` in `projects.js`. The order inside a group is the order of the projects.
- **Slide show:** `PER_PROJECT` (pictures per project) and `SECONDS` in `app.js`.
- **Direct links:** `#/p/nest-atlas` opens one project, `#/p/protest/bricks` a part of it, `#/g/books` one group, `#/w/body` one word, `#/about` the About page.

Fonts: AUTHENTIC Sans Condensed by Christina Janus and Desmond Wong (WTFPL; for commercial work and web fonts the makers advise a licence for AUTHENTIC Sans Pro, authentic.website). TikTok Sans (only the Ukrainian letters) and Redaction (MCKL), both SIL Open Font License. PROTEST, Las Vagus and dots.ttf are by Anna Lebedieva.

## The system

- **Type:** AUTHENTIC Sans Condensed for all text, TikTok Sans for the Ukrainian. Redaction only for the seven words on the map, worn like a photocopy until you come close.
- **The seven words** are worn like a photocopy and get clear when the mouse comes close.
- **Layout:** a grid of 12 columns, set at the top of `style.css` (`--edge` margin, `--top` margin above and below, `--gut` space between). On the home page the map uses all 12, and each square 3. On the other pages, columns 1 to 4: project text, statement. Columns 5 to 12: pictures, CV. On a phone everything is one column.
- **CV:** `CV` in `projects.js`.
- **Colour:** red means "this is an icon, a word or what you chose". Links inside text are also underlined.
- **Lines:** solid for the main connection, dotted for the others.
- **Movement:** the map hangs on springs. Change the numbers in `SPRING` in `app.js`: lower `swing` bounces longer, higher `home` pulls back faster. People who switch off motion on their computer see it without bouncing.
- **Sound** is switched off: there is no sound button at the moment. The sounds are still in `sound.js`, one per material.
- **PROTEST** is used only for the protest project, **Las Vagus** only on the Las Vagus page.
