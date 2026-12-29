/* ------------------------------------------------------------------
   ALL TEXT ON THE WEBSITE IS HERE. Change words between the "quotes".
   ------------------------------------------------------------------ */

const SITE = {
  showGaps: false,          // true = red dashed notes for missing facts. Set to false before you share the site.
  home: "icon",            // the square on the home page: "icon" = map with icons, "photo" = map with photos, "slides" = slide show
  words: "worn",           // the seven words on the map: "worn" = Redaction like a photocopy, "clear" = clean Redaction, "plain" = like all other text
  // artist statement, on the About page. One "..." is one paragraph
  statement: [
    "I am a visual researcher and designer, and I work with <a href='#/g/experimental-typography'>typography</a>, <a href='#/w/machine'>creative coding</a>, and <a href='#/w/material'>objects</a> I build by hand.",
    "I like to investigate systems that take something in and make something out of it, while the process stays hidden. An algorithm, an archive and a human body are very different, but each one filters what passes through it. I am interested in how words and images change and get lost inside these systems.",
    "I create images, text, and small-scale systems of my own. Most of the time somebody decides what enters a system and what comes out of it, so I like to examine which stories stay and which stories get lost."
  ],
  email: "photogenicswan@gmail.com",
  instagram: "photogenic_swan"
};

/* What the work is about: four systems that filter (body, nature, machine, archive)
   and three things that pass through them (language, sound, material).
   x and y = position on the map, in %. */
const WORDS = {
  body: { name: "Body", x: 52.5, y: 89.4 },
  nature: { name: "Nature", x: 10.6, y: 63.7 },
  machine: { name: "Machine", x: 39.6, y: 60.7 },
  archive: { name: "Archive", x: 46.4, y: 25.3 },
  language: { name: "Language", x: 67.1, y: 52.8 },
  sound: { name: "Sound", x: 21.8, y: 30.5 },
  material: { name: "Material", x: 79.1, y: 25 }
};

/* CV on the About page: [title, [[when, what], ...]]. <br> starts a new line. "?" = the year is still missing */
const CV = [
  ["Education", [
    ["2025-now", "Master Non Linear Narrative<br>Royal Academy of Art (KABK), The Hague"],
    ["2024", "Master of Arts in Fine Art and Design, MAPS (Materials in Artistic Practices), unfinished<br>Frank Mohr Institute, Groningen"],
    ["2019-2023", "Bachelor of Arts, Graphic Design<br>Minerva Art Academy, Groningen"],
  ]],
  ["Awards and jury", [
    ["2024", "Winner, <a href='https://www.rug.nl/research/openscience/open-research-award/van-hoven' target='_blank' rel='noopener'>Open Research Award</a>, University of Groningen<br>As part of the research team of This Abled City"],
    ["2023", "Winner, Minerva Award for Design<br>For <a href='#/p/las-vagus'>Las Vagus</a>"],
    ["2023", "Nominee, Minerva Award for Research in Art and Design<br>For the thesis <a href='#/p/las-vagus'>Las Vagus</a>"],
    ["2023", "Member of the <a href='https://debestverzorgdeboeken.nl/en/news/student-jury-selects-30-books/' target='_blank' rel='noopener'>student jury</a>, The Best Dutch Book Designs (De Best Verzorgde Boeken)"],
  ]],
  ["Exhibitions and performances", [
    ["2026", "Machine Acquiring Speech, live performance<br><a href='https://www.rewirefestival.nl/artist/the-aurality--orality-sessions-1' target='_blank' rel='noopener'>The Aurality &amp; Orality Sessions #1</a>, Rewire festival, West Den Haag"],
    ["2026", "Sonic Postcards from Groningen, sound installation with Georgina Baker<br><a href='https://www.groningermuseum.nl/en/art/exhibitions/baksteen' target='_blank' rel='noopener'>Bakstain</a>, Groninger Museum, Groningen"],
  ]],
  ["Work", [
    ["Since 2022", "Freelance graphic designer"],
    ["2026", "Graphic design of the book <a href='https://books.ugp.rug.nl/ugp/catalog/book/306' target='_blank' rel='noopener'>Break Out: Laat je zien</a>, University of Groningen Press"],
    ["2024", "Design, typeface and part of the photography for the book <a href='https://books.ugp.rug.nl/ugp/catalog/book/199' target='_blank' rel='noopener'>This Abled City</a>, University of Groningen Press"],
    ["Since 2022", "Designer, <a href='https://www.instagram.com/willowartspace/' target='_blank' rel='noopener'>WILLOW Online Art Space</a>, Groningen<br>Visual content for exhibitions and online platforms, layouts and branding"],
  ]],
];

/* The squares under the map: groups, in this order. Four squares fill one row, so WILLOW (2 reels) and Publications (2) share a row, and Sound (2) and Letterpress (2). Map is one wide picture */
const GROUPS = ["Experimental Typography", "Map", "PROTEST", "WILLOW", "Publications", "Sound", "Letterpress", "Film"];
/* Only for the slide show: these groups start closed in its list */
const CLOSED = ["Film"];

/* One block per project.
   text and year are on the project page. links are the lines on the map. facts and gaps are only notes for you: they are not on the site
   videos: [Vimeo number, still picture in img/, description, length]. They load only when someone presses play
   embed:  a page of the site that runs inside the project page, in the place of the first picture
   thumb:  another picture for the pop-up on the map, from img/small/
   squares: pictures under the map, from img/sq/ (640 × 640): [picture, name, part of the page it opens, language]. Without it: one square with the thumb
   reels:  upright videos under the map in the place of the squares, they play by themselves without sound: [still picture, name]. Without a name there is only the video. The first of the squares is then only used around a chosen word. The still picture must also be in images, with its Vimeo number
   uncut:  true = the squares use the large pictures from img/, cropped to the middle, not the ones from img/sq/
   tall:   true = an upright picture, like a book cover, from img/sq/ with _tall in its name (640 × 860)
   wide:   true = one wide picture (2.5 : 1, from img/) over the whole row instead of a square. A phone shows the square one with the same name from img/sq/
   about:  one short sentence, comes out on the map when you point at the project or pull it
   links:  word → one sentence that says why they are connected.
           The first word is the main one (solid line), the others get a dotted line.
   gaps:   facts still missing (only visible while showGaps is true)
   sound:  the material you hear: metal, brick, wall, wood, paper, cloth, press, stamp, bird, voice, breath, seeds, dots, screen, crowd
           or your own recording, for example "sounds/brick.mp3"
   images: [file name in /img, caption]. For a video between the pictures: [still picture, description, Vimeo number, length]
   full:   the full name, for the title above the squares and on its own page. The map uses the short title
   hidden: true = not on the site, but kept here. Its group must be in GROUPS again when you bring it back
   also:   a second group in the list where the project shows up too, with the same link: { group: [name in that group, picture for the pop-up] }
   parts:  one project with several outcomes: [title, text, images] under each other, on the same page
   tester: a line where visitors can type in the font: font name, css (class in style.css), first words, weight: with a slider, and the number where it starts (1 to 100) */
const PROJECTS = [
  { id: "las-vagus", title: "Las Vagus", kind: "Typeface and installation", year: "2023", x: 52.5, y: 74.5, sound: "breath", group: "Experimental Typography", icon: "neuron",
    about: "A typeface bridging mind-body gaps post-trauma, with glyphs designed to interact with sensory systems.",
    text: ["The connections between body, mind, and language shape how we understand and communicate. I explore this intersection through typography and design, challenging the illusion of transparency in communication.", "“Las Vagus”, a typeface bridging mind-body gaps post-trauma, uses glyphs designed to interact with sensory systems, fostering inclusivity. Through customized design methods that stimulate the vagus nerve, this unique set of Latin glyphs addresses complex issues, emphasizing the connections between body, mind, and language."],
    links: { body: "Letters shaped by breathing, touch and movement.", language: "A typeface about what trauma does to communication.", machine: "Sensors and body tracking move the letters." },
    facts: { "Made with": "Sound and stretch sensors, Arduino, clay, paper, body tracking, TouchDesigner, thermochromic silkscreen, projection" }, gaps: [],
    tester: { font: "Las Vagus", css: "vagus", text: "body and mind", weight: 100, star: true }, thumb: "vagus_poster",
    images: [["vagus1", "Lettering in Las Vagus"], ["vagus_film2", "How the typeface was made: a breathing belt beside the letter A it helped to shape", "830877621", "2:15"],
      ["vagus_film1", "Installation: words projected on a cloth break apart", "903790487", "0:53"], ["vagus_poster", "Digital poster"], ["vagus_p1", "Sound sensor and Arduino, for humming"], ["vagus_p2", "Stretch sensor worn as a breathing belt"], ["vagus_p3", "Clay moulding"], ["vagus_p5", "Body tracking"], ["vagus_p6", "Inkblot shapes, made in TouchDesigner"], ["vagus_text", "The typeface in use"], ["vagus_heat", "Thermochromic ink reacts to a warm hand"], ["vagus_silk", "Silkscreened poster"], ["vagus_i3", "Installation"], ["vagus_i1", "Letters respond to movement"], ["vagus_i2", "Installation with poster and screen"]] },

  { id: "protest", squares: [["protest_dict", "Typeface", "typeface"], ["brick1", "Bricks", "bricks"], ["cast1", "Cast metal", "metal-signs"], ["sheet3", "Engraved metal", "metal-signs"]], title: "PROTEST", kind: "Typeface, bricks and metal signs", year: "2024", x: 61.4, y: 38.8, sound: "crowd", group: "PROTEST", also: { "Experimental Typography": ["Signs", "protest1"] }, icon: "protest",
    about: "What people say, throw and carry at a protest.",
    text: ["Initially, my research into trauma revealed connections to political environments, leading me to question my role as a designer: am I contributing to change or perpetuating issues?"],
    links: { archive: "Images of protest, collected and analysed.", material: "Bricks and metal instead of cardboard.", language: "Letters taken from signs, and what people said about resilience.", machine: "A randomiser turns interviews into new sentences.", body: "A sign heavy enough to need the whole body." },
    facts: { "Made with": "Digital archive, code, typeface; found bricks, engraved; cast metal; sheet metal, thermochromic ink, silkscreen, Dremel engraving" }, gaps: [],
    images: [["cast1", "Cast metal protest sign with mirrored letters, held up"]],
    parts: [
      { title: "Typeface", slogan: true,
        text: ["Collected and analyzed protest imagery, focusing on crowds, signs, and typography. Over time, this archive became a space for typographic experimentation, forming a digital dictionary of protest words. Through coding, generating random sentences to examine their potential impact."],
        images: [["protest1", "The first version, set with letters cut from the photographs"], ["protest_dict", "The word “dictionary” in the protest letters, on top of the list of collected protest words"], ["protest_out", "Slogans the program made, such as “without fear diversity”, “justice want change” and “safety together peace people”"], ["protest_code", "The Python code: it picks random words from the list and joins them into a sentence"]] },
      { title: "Bricks",
        text: ["Interviews about resilience became source material for a randomizer, which recombined people’s words into new sentences. The sentences were engraved on bricks, one of the objects used in protests, giving spoken language weight and permanence."],
        images: [["brick1", "Yellow brick, set in PROTEST"], ["brick2", "Red brick, set in PROTEST"], ["brick4", "Engraved brick"], ["brick3", "Engraved brick, from the side"], ["brick5", "Collected bricks"]] },
      { title: "Metal signs",
        text: ["Inspired by signs and thermochromic ink as a visual marker, exploring protest sign materials. Moving beyond DIY cardboard bending the borders of materials, and experimenting with metal sheets, emphasizing durability and permanence. This led to a sign that, through its weight and form, demands full-body engagement, embodying tension and resistance."],
        images: [["cast3", "The full length of the pole"], ["sheet1", "Silkscreened sheet metal"], ["sheet2", "Detail, thermochromic ink"], ["sheet3", "Engraved sheet metal"], ["sheet4", "Detail"]] }
    ] },

  { id: "dandelion", squares: [["dand_letters"]], title: "Ploughing Digital Landscapes", kind: "Visual identity for an online exhibition", year: "2025", x: 27.8, y: 75.9, sound: "seeds", group: "Experimental Typography", icon: "dandelion",
    about: "Despite being viewed as invaders, dandelions flourish in environments that have been transformed by humans.",
    text: ["Made for <a href='#/p/willow'>WILLOW</a>.", "The brand’s “identity” is the act of return, not the mural itself. Avoiding extraction, data as embodied not extracted. Embracing mutability, adapt seasonally or contextually, like a living organism. Hybrid languages.", "Despite being viewed as invaders, dandelions flourish in environments that have been transformed by humans. Which aspect of our identity is revealed by this tension, our fear of entanglement, our longing for “wildness,” or our desire to manipulate nature?", "Using generative design to decentralize the role of the designer by shifting authorship from individual control to a collaborative process shaped by systems, parameters, and external agents."],
    links: { nature: "A weed that does well where people changed the ground.", machine: "Grids drawn and scattered with Python.", language: "The grid becomes a set of letters." },
    facts: { "Made with": "Python with AI, vector drawing" }, gaps: [],
    thumb: "dand0", images: [["dand0", "The grid, over scanned dandelions"], ["dand5", "Letters drawn on the grid"], ["dand1", "Scattered grids"], ["dand2", "Scattered like a meadow"], ["dand3", "Randomised grids, A to Z"], ["pdl_poster", "Poster for the opening event on 1 November: blue embossed letters over a field of dandelion grids"], ["pdl_save", "Instagram post: save the date, exhibition opening event, 1st of November"]] },

  { id: "dots", title: "dots.ttf", kind: "Variable typeface", year: "2024", x: 69, y: 68.1, sound: "dots", group: "Experimental Typography", icon: "dots",
    about: "The variable font design illustrates the themes of connection and disconnection, which are significant aspects of the experiences of people with disabilities.",
    text: ["The variable font design illustrates the themes of connection and disconnection, which are significant aspects of the experiences of people with disabilities. This font was created specifically for a <a href='#/p/abled-city'>book guide</a> developed with and about people with disabilities."],
    links: { language: "Dots that gather into letters or drift apart.", body: "Drawn for a book made with people with disabilities." },
    facts: { "Made for": "This Abled City" }, gaps: [],
    tester: { font: "dots.ttf", css: "dotted", text: "connection", weight: 1 },
    images: [["dots1", "The font at both ends of its range"]] },

  { id: "willow", squares: [["willow_rooted"]], reels: [["willow_reel"], ["willow_reel2"]], title: "WILLOW", full: "WILLOW Online Art Space", kind: "Branding, visual identity and motion graphics", x: 87.2, y: 61.6, sound: "screen", group: "WILLOW", icon: "willow",
    about: "Designing for an online art space in Groningen.",
    text: ["Stichting WILLOW Online Art Space is a Groningen-based foundation organising virtual art exhibitions, artistic residencies, events and publishing research. WILLOW aims at creating spaces for autonomous art on the web, stimulating critical reflections on the digital and its infrastructure, and playing with the conventions of art presentation.", "I do all of WILLOW’s branding and visual identity, from posters and social media to motion graphics. This includes the identity for the exhibition <a href='#/p/dandelion'>Ploughing Digital Landscapes</a>."],
    links: { language: "Posters led by type." },
    facts: { Client: "Stichting WILLOW Online Art Space, Groningen", Role: "Graphic designer, freelance" }, action: ["See more on IG ↗", "https://www.instagram.com/willowartspace/"], gaps: [], thumb: "willow1",
    images: [["willow_reel", "Instagram reels for WILLOW", "1059067489", "0:41"], ["willow_reel2", "More Instagram reels for WILLOW, starting with the Rooted Network workshop on 24 October 2026", "1258210136", "0:47"], ["willow_rooted", "Poster for the Rooted Network workshop, 24 October 2026: large orange letters with wavy edges over a pixelated hill"], ["willow_playground", "Poster for Digital Playground: Not Found Not Lost, artist talks by WERC collective: the words not found not lost as soft white 3D letters over a green field and a blue sky"], ["pdl_poster", "Poster for the opening event of Ploughing Digital Landscapes: blue embossed letters over a field of dandelion grids"], ["willow_server", "Instagram post for the workshop Towards Digital Autonomy: build your own server, by Rein van der Woerd, in pink and olive green"], ["willow_talk", "Instagram post for the talk The Ecological Cost of (Digital) Preservation, with Marije Miedema and Mees van den Bergh, moderated by Ster Borgman, in blue and green"]] },

  { id: "nest-atlas", squares: [["nest_wide"]], title: "Nest Atlas, Binckhorst", kind: "Interactive map", year: "2026", x: 12.4, y: 48.2, sound: "bird", group: "Map", icon: "nest",
    about: "Mapping nests around The Hague.",
    text: ["An interactive map of birds’ nests in The Hague’s Binckhorst area. I walked through the neighbourhood, photographed the nests I saw and placed each one at a tree on the map. Some of the tree matches are approximate.", "The trees come from the City of The Hague’s own tree register."],
    links: { nature: "Nine nests, found and photographed on foot.", machine: "City tree data, turned into a map by code.", archive: "Nine nests, each kept with its photo, tree and place." },
    facts: { Place: "Binckhorst, The Hague", Photographed: "16 December 2026", Data: "Trees: municipality of The Hague", Certainty: "6 of 9 tree matches are approximate" },
    action: ["Open the map full screen", "nest-atlas.html"], embed: "nest-atlas.html", wide: true, gaps: [],
    images: [["nest1", "The map, with every tree in the data as a dot"]] },

  { id: "unaware", hidden: true, title: "Unaware", kind: "Textile", x: 70.2, y: 44.2, sound: "cloth", group: "Objects", icon: "quilt",
    about: "A quilt of second-hand clothes, printed with online comments about global warming.",
    text: ["A quilt stitched from second-hand clothing that stands for an online community. Silkscreened comments show how differently people talk about global warming."],
    links: { material: "Second-hand clothing, stitched into a quilt.", language: "Online comments about global warming.", archive: "Online comments, kept in cloth." },
    facts: { Size: "1500 × 1500 mm", "Made with": "Second-hand clothing, sewing, silkscreen" }, gaps: [],
    images: [["unaware1", "The quilt"]] },

  { id: "abled-city", squares: [["citycover"]], tall: true, title: "This Abled City", kind: "Book and typeface", year: "2024", x: 69, y: 85.7, sound: "paper", group: "Publications", icon: "book",
    about: "A book about making the city accessible, designed like a city guide.",
    text: ["Design, <a href='#/p/dots'>typeface</a> and part of the photography for a book about making the city accessible. It shows how wheelchair users in Groningen joined the research, from the first idea to the results.", "The variable font design illustrates the themes of connection and disconnection, which are significant aspects of the experiences of people with disabilities. This font was created specifically for a book guide developed with and about people with disabilities.", "Written by Bettina van Hoven, Julia Munuera Garcia and Madelief Fisher. Published by University of Groningen Press."],
    links: { body: "Made with and about people with disabilities.", language: "A font whose dots gather into letters or drift apart." },
    facts: { Role: "Design, and one of six photographers", DOI: "10.21827/675995162eca7" }, gaps: [],
    action: ["Read the book ↗", "https://books.ugp.rug.nl/ugp/catalog/book/199"],
    images: [["citycover", "Cover: a standing figure and a wheelchair user in yellow and purple dots on a street map, with a red map pin"], ["citychap", "Chapter page: the title is built from dots, and more dots are scattered over the page"],
      ["city_p68", "Infographic on universal design in three steps: a wheelchair user, an adult and a child, drawn in dots, in front of a fence. First they get no help, then a ramp and a box, and at the end the fence is one that everybody can see through"],
      ["city_p19", "Page with an infographic: six rings show how many people with a light and with a severe disability go to cafés, cinemas and museums"],
      ["city1", "Chapter page in the printed book"], ["city2", "Inside the book"], ["city3", "Inside the book"]] },

  { id: "break-out", squares: [["break_jacket"]], tall: true, title: "Break Out", kind: "Book", year: "2026", x: 84.3, y: 11.5, sound: "paper", group: "Publications", icon: "breakout",
    about: "A book of stories and images by students and people with physical disabilities, who explored the city together.",
    text: ["Graphic design for the book Break Out: Laat je zien (“Show yourself”). Between 2015 and 2018, students from the University of Groningen and Minerva Art Academy worked in teams with people with physical disabilities from ’s Heeren Loo. The book has their work from those years, and new conversations with the people who took part.", "Edited by Bettina van Hoven and Andrea Stultiens. Published by University of Groningen Press in December 2026. - “Anna Lebedieva played a key role in the way the stories are told”."],
    links: { material: "A cover in two layers." }, facts: { Role: "Graphic designer, credited in the book", DOI: "10.21827/6b17c56c27072" }, gaps: [], thumb: "break_jacket",
    action: ["Read the book ↗", "https://books.ugp.rug.nl/ugp/catalog/book/306"],
    images: [["break_jacket", "The outer cover opened flat: back, spine and a front that is narrower than the book, with two faces in dark brown and grey and the title in magenta"],
      ["bo_cover", "The closed book: the narrow outer cover with half a face in dark brown and grey and the word Break in magenta, and beside it the inner cover with the word Out"],
      ["bo_flap", "The outer cover folded open: six small pictures on magenta on the left, and the whole inner cover on the right, with the title Break Out, Laat je zien over a photo of a man in a wheelchair and a walking man, joined into one"],
      ["bo_julia", "Page 136, an interview with Julia: her answers on the left, the questions in small italics further to the right"],
      ["bo_hands", "Spread: a hand and a robot hand reach for each other behind an empty white block. On the right three people in a green television studio, with a quote by Jessie"],
      ["bo_mis", "Spread: the chapter title (Mis)communicatie in light blue on brown, with the names of the people in the team, and a white page over a photo of a street"],
      ["bo_draw", "Spread: ink and pencil drawings on the left, and on the right a text about a James Bond film poster in large type over more drawings"],
      ["bo_fiets1", "Page from the chapter Fiets route (bike route): grass, water and sky, almost completely covered by a large empty white block"],
      ["bo_fiets2", "Later in the book: the same landscape in inverted colours, purple and dark red, with a black block and the title Fiets route in mirror writing, in magenta"],
      ["bo_safe1", "Title page of the chapter Safe Space, in green on brown, with the names of the three people in the team"],
      ["bo_safe2", "The page beside it: a cloth with printed flowers and animals and a pink thread, with an empty white block in the middle"],
      ["bo_safe3", "Later in the book: the same cloth in inverted colours, now with a black block and the title Safe Space in mirror writing, in magenta"],
      ["bo_wacht", "Spread: a small line, Komen jullie nog? (are you still coming?), on a white page, and on the red page beside it in large letters: Wacht op ons, Andy! (wait for us, Andy!)"]] },

  { id: "speech", title: "Machine Acquiring Speech", kind: "Live performance and program", year: "2026", x: 29.2, y: 45.5, sound: "voice", group: "Sound", icon: "speech",
    about: "A neural network that learns to convert written English letters into phonemes, the sounds that make up speech, prerecorded in my own voice.",
    text: ["This is a neural network that learns to convert written English letters into phonemes (the sounds that make up speech), prerecorded in my own voice, then stitches those phonemes together into audio. It’s a reimplementation of the famous 1987 NETtalk paper by Sejnowski &amp; Rosenberg.", "Performed live at <a href='https://www.rewirefestival.nl/artist/the-aurality--orality-sessions-1' target='_blank' rel='noopener'>Rewire festival</a> in The Hague, in April 2026.", "Edition 2 is the keyboard instrument that uses a neural network to speak. It has two modes.", "In Phoneme mode you play sounds directly. Each key on your keyboard is mapped to a phoneme, the basic sound unit of speech, like “AH”, “S”, “HH”. When you hold a key the sound loops. Hold multiple keys and they layer on top of each other.", "In Sentence mode you can type words. When you press Enter, a small neural network called NETtalk reads what you typed and figures out how to pronounce it. It then assembles those phoneme sounds into speech and plays it back.", "Testing in person recommended."],
    links: { machine: "A neural network learns to pronounce English.", language: "The rules of pronunciation, learned one by one.", sound: "Built from 38 phonemes, recorded in my own voice." },
    facts: { Length: "About 3 minutes", "Inspired by": "NETtalk" }, gaps: [], thumb: "speech1",
    videos: [["1183378263", "speech1", "Live performance in front of an audience, with the training steps on a screen", "2:56"],
      ["1258176966", "speech2", "Edition 2: the program on the left, hands playing the coloured keyboard on the right", "4:50"]],
    images: [] },

  { id: "postcards", title: "Sonic Postcards from Groningen", kind: "Sound installation", year: "2026", x: 27.8, y: 15.7, sound: "wall", group: "Sound", icon: "bricks",
    about: "Bricks as acoustic objects, carriers of rhythms, stories, and traces embedded in everyday urban life.",
    text: ["This sound installation presents bricks from Groningen’s streets and buildings. The bricks are mounted across a gallery wall, each one embedded with a small speaker. The sounds visitors hear are recordings of the reflections, vibrations, and resonances captured from bricks across the city.", "Georgina Baker and Anna Lebedieva treat bricks as acoustic objects, carriers of rhythms, stories, and traces embedded in everyday urban life. By making these hidden sounds audible, the installation transforms a familiar material into a new way of experiencing the city and its surroundings. Visitors are invited to slow down, move differently, and listen closely to the city they thought they already knew.", "Through this work, Baker and Lebedieva reveal the connections between architecture, sound, and urban life, creating a sensory experience in which history, environment, and human presence come together in the weight of an ordinary brick.", "Shown in the exhibition <a href='https://www.groningermuseum.nl/en/art/exhibitions/baksteen' target='_blank' rel='noopener'>Bakstain</a> at the Groninger Museum, May to August 2026."],
    links: { sound: "Recordings from places in Groningen.", material: "A wall of bricks.", body: "It plays only when somebody comes close.", archive: "Recorded places, kept and played back." },
    facts: { Shown: "Groninger Museum", "Made with": "Bricks, sensor, field recordings", Credit: "Collaboration" }, gaps: [], thumb: "post2", images: [["post1", "A red brick on the museum wall, with its cable and distance sensor"],
      ["post2", "A visitor bends down to listen to one of the bricks"],
      ["post3", "Recording a brick wall in a garden, with a red cable"],
      ["post4", "Recording a painted wall between stickers and a mural"],
      ["post5", "Visitors in front of the wall of bricks"],
      ["post6", "Soldering the electronics, with a small speaker"],
      ["post7", "Hanging the bricks on the wall with a plan"]] },

  { id: "letterpress", squares: [["letter1", "Prints"], ["liutoho1", "Лютого", "part-1", "uk"]], title: "Letterpress", kind: "Prints", x: 88.9, y: 38.8, sound: "press", group: "Letterpress", icon: "press",
    about: "Prints made by hand with wooden and laser-cut type.",
    text: ["Prints made by hand with wooden and laser-cut type."],
    links: { material: "Ink, wood, paper and wallpaper.", language: "Words and dates set by hand." },
    facts: { Sizes: "420 × 594 mm, 2000 × 1500 mm and 2000 × 1000 mm", "Made with": "Letterpress, laser-cut type" }, gaps: [],
    images: [["letter3", "Large prints in the workshop"], ["letter1", "Print, white on black"], ["letter2", "“Change”"]], thumb: "letter1",
    parts: [
      { title: "Лютого", lang: "uk",
        text: ["A reflection on an endless day stretching over more than two years of war. The wallpaper symbolizes a lost, destroyed, or abandoned home, where life once thrived."],
        images: [["liutoho1", "The printed roll in the workshop"], ["liutoho2", "Printing the date"]] }
    ] }
];

/* Words for the random slogan button, from the protest dictionary */
/* the words of the archive, from protest_voc, with the repeats: a word that is there twice comes up more often.
   Left out: 99% ! ? (the font has only letters) and one swear word */
const SLOGAN_WORDS = "protect future stop fight rise up change need disruption save protect violence silence no demand world unite freedom life power people matter black lives house earth plan poverty speak hands off future better tomorrow go wont silenced come take it equality choice build resistance love hate forever oppressed resist respect diversity get off everyone enough now stop all power want stand up diversity end we freedom not hands off always bodies our duty safety kill matter go vote rights solidarity together choose peace choice justice life killing solution body act peace power make love respect i we help never back system give liberty love war vote world global local control unity unite time action without labor people hate kind everyone go low high fear demand yes god jesus queer respect culture rise woman victory rebel take back".split(" ");
/* chance can also write hate: a slogan with a word from both lists is thrown away and drawn again */
const NOT_TOGETHER = ["black queer woman god jesus people everyone lives bodies body life we i".split(" "), "kill killing hate violence war end stop silence silenced fight fear control poverty oppressed resist low no not never without enough wont off back get".split(" ")];

/* Picture sizes: [width, height]. Add a line when you add a picture. */
const SIZES = { bo_fiets1: [864, 1266], bo_fiets2: [864, 1266], city_p19: [732, 986], city_p68: [732, 986], bo_safe1: [864, 1266], bo_safe2: [864, 1266], bo_safe3: [864, 1266], pdl_poster: [1200, 1703], pdl_save: [1080, 1080], break_jacket: [1600, 1324], bo_cover: [1200, 1738], bo_julia: [1200, 1738], bo_flap: [1600, 1324], bo_hands: [1600, 1176], bo_zien: [1600, 1176], bo_mis: [1600, 1164], bo_draw: [1600, 1159], bo_wacht: [1600, 1164], protest_dict: [1200, 728], protest_out: [1100, 667], protest_code: [1400, 685], citycover: [899, 1208], citychap: [899, 1208], break1: [860, 1237], break2: [860, 1237], break3: [860, 1237], break4: [860, 1237], vagus_film1: [558, 992], vagus_film2: [1280, 718], willow_reel: [558, 992], willow_reel2: [558, 992], willow_rooted: [1200, 1702], willow_playground: [1200, 1697], willow_server: [1200, 1200], willow_talk: [1200, 1200], speech2: [1280, 800], speech1: [1280, 720], speechkey: [603, 337], post1: [1600, 900], post2: [1600, 1200], post3: [1280, 960], post4: [1280, 960], post5: [1600, 1200], post6: [1600, 1200], post7: [1200, 1600],"vagus1": [1125, 881],
  "vagus_poster": [1131, 1600],
  "vagus_silk": [684, 916],
  "vagus_heat": [735, 1011],
  "vagus_text": [906, 602],
  "vagus_i1": [993, 716],
  "vagus_i2": [993, 716],
  "vagus_i3": [993, 716],
  "willow1": [620, 1112],
  "willow2": [792, 1114],
  "willow3": [606, 1072],
  "willow4": [610, 1110],
  "dand1": [648, 648],
  "dand2": [660, 660],
  "dand3": [1400, 800],
  "dand4": [1600, 291],
  "protest1": [1600, 1234],
  "sheet1": [1600, 902],
  "sheet2": [1600, 1133],
  "sheet3": [1600, 959],
  "sheet4": [1600, 902],
  "unaware1": [1549, 1600],
  "letter1": [620, 799],
  "letter2": [724, 1190],
  "letter3": [937, 1208],
  "vagus_p1": [1286, 670],
  "vagus_p2": [1286, 670],
  "vagus_p3": [1286, 670],
  "vagus_p4": [1286, 670],
  "vagus_p5": [1286, 670],
  "vagus_p6": [1286, 670],
  "liutoho1": [1096, 1600],
  "liutoho2": [1039, 900],
  "dots1": [1600, 900],
  "city1": [695, 483],
  "dand0": [1600, 634],
  "dand5": [1600, 883],
  "cast1": [1600, 900],
  "cast2": [1600, 900],
  "cast3": [1600, 900],
  "brick1": [1600, 900],
  "brick2": [1600, 900],
  "brick3": [1600, 900],
  "brick4": [1600, 900],
  "brick5": [1600, 900],
  "swan": [1280, 1133],
  "nest1": [1500, 950],
  "city2": [673, 483],
  "city3": [673, 483]};
