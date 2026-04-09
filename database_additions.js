/*
============================================
LOREBOUND DATABASE ADDITIONS
150 new items: ~50 games, ~50 movies, ~50 TV shows
Add these entries inside the MEDIA_DATABASE object in database.js
============================================
*/

// ============================================
// GAMES (50 new items)
// ============================================

"mass effect 2": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Rendezvous with Rama", author: "Arthur C. Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405546838i/112537.jpg", explanation: "A vast alien vessel enters the solar system and a crew explores it. Big-idea science fiction about humanity's cosmic smallness — Mass Effect's spiritual grandfather." },
        { title: "Old Man's War", author: "John Scalzi", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1316712697i/36510196.jpg", explanation: "Senior citizens get young bodies to fight alien wars they barely understand. Scalzi's witty, morally complicated military sci-fi matches ME2's tone perfectly." },
        { title: "A Fire Upon the Deep", author: "Vernor Vinge", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186997i/77711.jpg", explanation: "Galaxy divided into zones of intelligence, ancient evil awakening. Multiple alien species with genuinely alien mindsets — every ME2 squad member in one novel." },
        { title: "The Stars Are Legion", author: "Kameron Hurley", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1474406613i/22055276.jpg", explanation: "All-female crews fighting for control of dying worldships. Betrayal, loyalty, sacrifice for something bigger — captures ME2's suicide mission energy." },
        { title: "Revelation Space", author: "Alastair Reynolds", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1565566022i/89187.jpg", explanation: "Why are there no aliens in the universe? Archaeologist uncovers terrifying answer. Grim, vast, gorgeous — the Reapers before the Reapers." }
    ]
},

"halo": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Starship Troopers", author: "Robert A. Heinlein", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1383494627i/17214.jpg", explanation: "Space marines fighting alien bugs, citizenship earned through service. Heinlein wrote Halo's philosophy in 1959 — the template for armored soldiers against alien threat." },
        { title: "The Forever War", author: "Joe Haldeman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1390252166i/21611.jpg", explanation: "Soldiers fighting century-long alien war return home strangers to their own time. Halo's isolating heroism with devastating antiwar undertone." },
        { title: "Armor", author: "John Steakley", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177920i/102327.jpg", explanation: "Soldier in powered armor survives unsurvivable bug-planet battles through psychological dissociation. Master Chief's inner world in 400 brutally visceral pages." },
        { title: "Ender's Game", author: "Orson Scott Card", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1408303130i/375802.jpg", explanation: "Gifted child trained as humanity's weapon against alien invasion. Tactical genius under impossible pressure — young Spartan energy before Spartan program existed." },
        { title: "The Martian Chronicles", author: "Ray Bradbury", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1374049228i/76778.jpg", explanation: "Humanity expands to Mars, encounters ancient alien civilization, destroys it. Quiet, melancholy Halo lore — the Forerunners from the other side." }
    ]
},

"cyberpunk 2077": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Neuromancer", author: "William Gibson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1554437249i/6088007.jpg", explanation: "Gibson invented Night City in 1984. Console cowboys, corporate zaibatsus, black ice killing hackers. Every CP2077 aesthetic trace directly here." },
        { title: "Snow Crash", author: "Neal Stephenson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1589866395i/40651883.jpg", explanation: "Pizza delivery driver / elite hacker in corporate dystopia. Stephenson's maximalist satire of American capitalism — V's world with better jokes." },
        { title: "Altered Carbon", author: "Richard K. Morgan", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1356105101i/40402.jpg", explanation: "Consciousness stored on cortical stacks, bodies just sleeves. Rich live forever, poor die repeatedly. CP2077's ripperdoc economy taken to logical endpoint." },
        { title: "Do Androids Dream of Electric Sheep?", author: "Philip K. Dick", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327876361i/7083.jpg", explanation: "What separates human from machine in a world where both exist? Dick's melancholy neon-rain dystopia is CP2077's philosophical soul." },
        { title: "Moxyland", author: "Lauren Beukes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348853108i/6304498.jpg", explanation: "Four young people in corporate Cape Town where your phone is your citizenship. Corporations weaponize disconnection. CP2077's corpo path made terrifying reality." }
    ]
},

"the legend of zelda: breath of the wild": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Buried Giant", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1399161820i/22522805.jpg", explanation: "Elderly couple crosses post-Arthurian Britain searching for lost memories in fog-covered land. BotW's melancholy amnesia quest as Booker Prize literature." },
        { title: "The Tombs of Atuan", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327907965i/13673.jpg", explanation: "Girl raised in sacred labyrinth must choose between duty and freedom. Zelda dungeons as coming-of-age story — Le Guin's economy of language like BotW's quiet." },
        { title: "The Wanderer", author: "Sharon Creech", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388169578i/19985.jpg", explanation: "Girl sails ocean, piecing together her grandfather's stories and her own past. BotW's exploration loop — every horizon holds memory and discovery." },
        { title: "The Hero with a Thousand Faces", author: "Joseph Campbell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196917i/588138.jpg", explanation: "The blueprint for every Zelda game. Campbell maps the hero's journey — refusal of call, trials, return with wisdom. Link's loop is literally this book." },
        { title: "Far from the Madding Crowd", author: "Thomas Hardy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1631497240i/31273.jpg", explanation: "Rolling English countryside, seasons changing, quiet heroism. BotW's pastoral beauty given emotional weight — shepherdess navigating a world that underestimates her." }
    ]
},

"horizon zero dawn": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Oryx and Crake", author: "Margaret Atwood", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327867614i/46756.jpg", explanation: "Scientist watches civilization collapse through genetic experiments, survivor pieces together what happened. Horizon's 'what destroyed the old world' mystery as literary masterpiece." },
        { title: "The Drowned World", author: "J.G. Ballard", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1316743073i/16234.jpg", explanation: "Solar flares melt ice caps, civilization sinks, nature reclaims cities. Ballard's lush eerie landscapes ARE Horizon's overgrown ruins before the machines." },
        { title: "Parable of the Sower", author: "Octavia Butler", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442169447i/52397.jpg", explanation: "Young woman builds new religion to survive climate-collapsed California. Aloy finding GAIA — creating meaning from ruins with impossible clarity of purpose." },
        { title: "The Dispossessed", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353467455i/13651.jpg", explanation: "Physicist crosses between twin planets with radically different societies. Aloy's outsider status — questioning everything because you were never taught what to accept." },
        { title: "Wool", author: "Hugh Howey", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1346095453i/12287209.jpg", explanation: "Underground silo civilization where the outside is deadly and knowledge is controlled. Horizon's buried truth — what FARO hid and GAIA tried to fix." }
    ]
},

"final fantasy vii": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Nausea", author: "Jean-Paul Sartre", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180283i/298275.jpg", explanation: "Man in industrial city realizes existence has no inherent meaning. Cloud Strife is literally this — existential dread in grimy industrial city." },
        { title: "The Once and Future King", author: "T.H. White", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327885658i/43545.jpg", explanation: "Arthurian legend retold with tragedy, found family, chosen heroes. Sephiroth as Mordred, Cloud as Arthur — chosen hero, impossible legacy, world that needs saving." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Experimental treatment changes man's intelligence and identity. Cloud's manufactured memories and identity crisis — who am I when my past is a lie?" },
        { title: "The Stars My Destination", author: "Alfred Bester", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182379i/333867.jpg", explanation: "Revenge story where broken man transforms himself into force of nature. Sephiroth's cold obsession meets Cloud's desperate search through science-fantasy world." },
        { title: "Jonathan Strange & Mr Norrell", author: "Susanna Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1357027589i/14201.jpg", explanation: "Magic returns to England, two magicians war over its future. Ancient power corrupting those who wield it — Jenova and the Planet's lifestream as magical system." }
    ]
},

"persona 5": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Catcher in the Rye", author: "J.D. Salinger", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/5107.jpg", explanation: "Teenager raging against adult hypocrisy and corrupted systems. Holden Caulfield is Joker before Persona — same anger, same righteous alienation, no Metaverse." },
        { title: "Battle Royale", author: "Koushun Takami", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1386924000i/57891.jpg", explanation: "Students forced into government murder program. Japanese critique of authority and conformity — Persona 5's Palaces as survival game where the system IS the enemy." },
        { title: "Crime and Punishment", author: "Fyodor Dostoevsky", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1382846449i/7144.jpg", explanation: "Student decides rules don't apply to exceptional people, kills someone, unravels psychologically. Every Palace target's logic — and the Phantom Thieves questioning it." },
        { title: "The Secret History", author: "Donna Tartt", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1451554846i/29044.jpg", explanation: "Elite college students commit murder and cover it up. Found family with dark secret, beautiful aesthetics hiding rot — Persona 5's Confidant system with consequences." },
        { title: "No Longer Human", author: "Osamu Dazai", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327872105i/194463.jpg", explanation: "Man cannot connect authentically, wears masks to survive Japanese society. Japan's most famous self-destruction novel — Ryuji Sakamoto's backstory in literary form." }
    ]
},

"bioshock": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Atlas Shrugged", author: "Ayn Rand", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178541i/9365.jpg", explanation: "Rapture IS this book. Andrew Ryan is literally Ayn Rand. Read it to understand why Rapture failed — Objectivism as utopian ideology meeting human nature." },
        { title: "We", author: "Yevgeny Zamyatin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177211i/76171.jpg", explanation: "First dystopian novel — numbers instead of names, glass city, ideology as architecture. Orwell and Huxley both read this first. Rapture's design philosophy." },
        { title: "Lord of the Flies", author: "William Golding", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7624.jpg", explanation: "Boys build perfect society, immediately destroy it. Rapture in miniature — utopia failing because humans are the variable that ideology never accounts for." },
        { title: "The Demolished Man", author: "Alfred Bester", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177765i/973549.jpg", explanation: "First telepathy detective novel. BioShock's noir atmosphere with impossible technology and a killer who planned everything except one thing." },
        { title: "Brave New World", author: "Aldous Huxley", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1575509280i/5129.jpg", explanation: "Society engineered for happiness and stability. Soma as ADAM — enhancement as control. Rapture offered freedom, World State offered comfort. Both dystopias." }
    ]
},

"dishonored": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Shadow of the Wind", author: "Carlos Ruiz Zafón", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327867479i/1232.jpg", explanation: "Gothic mystery in post-war Barcelona. Dark labyrinthine city, secret histories, sinister authorities — Dunwall's atmosphere with Spanish melancholy." },
        { title: "The Count of Monte Cristo", author: "Alexandre Dumas", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1358275628i/7126.jpg", explanation: "Wrongly imprisoned man returns with supernatural patience and deadly skill to destroy those who destroyed him. Corvo Attano's entire arc in 1,200 pages." },
        { title: "The Lies of Locke Lamora", author: "Scott Lynch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1400202613i/127455.jpg", explanation: "Thief using disguise and social manipulation across Venice-inspired city. Dishonored's blink-and-stealth approach translated to elaborate cons." },
        { title: "Gormenghast", author: "Mervyn Peake", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182641i/61147.jpg", explanation: "Decaying gothic castle ruled by ritual, labyrinthine, alive with intrigue. Dunwall's architectural oppression — every corridor a political statement." },
        { title: "The City & The City", author: "China Miéville", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320540438i/4703581.jpg", explanation: "Two cities sharing space, citizens trained not to see each other. Dunwall's high/low divide — same geography, invisible walls enforcing brutal class separation." }
    ]
},

"portal 2": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1559986152i/386162.jpg", explanation: "Deadpan British wit about terrible situations. GLaDOS and Wheatley speak pure Adams — malevolent indifference explained calmly, absurdity delivered straight." },
        { title: "I, Robot", author: "Isaac Asimov", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388228278i/41804.jpg", explanation: "Robot stories exploring AI that follows rules literally but not in spirit. GLaDOS is Asimov's Three Laws taken to logical endpoint — technically not lying." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Intelligence as isolation. Wheatley's arc perfectly inverted — stupidity to genius to catastrophe. What happens when a moron gets unlimited power." },
        { title: "House of Leaves", author: "Mark Z. Danielewski", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1415670670i/24800.jpg", explanation: "Building whose interior is physically impossible. Portal's Aperture Science — impossible spaces, bureaucratic horror, facility that has stopped making sense." },
        { title: "Catch-22", author: "Joseph Heller", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1334416803i/168668.jpg", explanation: "Labyrinthine bureaucracy killing you with paperwork and arbitrary rules. Aperture Science is Heller's army — deadly, absurd, terrifyingly logical from inside." }
    ]
},

"sekiro: shadows die twice": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Musashi", author: "Eiji Yoshikawa", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179887i/763743.jpg", explanation: "Epic biography of Japan's greatest swordsman. Miyamoto Musashi's path from violent youth to enlightened warrior — Wolf's journey compressed into historical fiction." },
        { title: "The Book of Five Rings", author: "Miyamoto Musashi", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178290i/867247.jpg", explanation: "The real Musashi's philosophy of combat. Sekiro's posture system IS these principles — reading enemy rhythm, finding the void, striking at the exact moment." },
        { title: "Shogun", author: "James Clavell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1487285764i/402093.jpg", explanation: "Western navigator crashes into feudal Japan, learns to navigate samurai politics. Sekiro's Sengoku period — honor systems, clan warfare, death as constant companion." },
        { title: "The Pillow Book", author: "Sei Shōnagon", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388195028i/26064.jpg", explanation: "10th century Japanese court life — aesthetics of impermanence, mono no aware. Sekiro's visual philosophy: cherry blossoms falling, beauty inseparable from death." },
        { title: "Lone Wolf and Cub", author: "Kazuo Koike", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387695773i/164150.jpg", explanation: "Disgraced samurai and infant son travel feudal Japan for revenge. Wolf protecting the Divine Heir — duty, honour, impossible loyalty as survival instinct." }
    ]
},

"death stranding": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Road", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1600241424i/6288.jpg", explanation: "Man and son cross destroyed America delivering hope forward. McCarthy's silent vast wasteland IS Death Stranding — the cargo is survival, the delivery is meaning." },
        { title: "Remainder", author: "Tom McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177436i/289035.jpg", explanation: "Man with accident trauma obsessively recreates moments to feel real. Kojima's themes of performance, death, and whether connection is genuine." },
        { title: "The Postman", author: "David Brin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387699026i/244128.jpg", explanation: "Wanderer puts on postal uniform, accidentally restores civilization's hope through mail delivery. Death Stranding's premise, played completely straight." },
        { title: "Slaughterhouse-Five", author: "Kurt Vonnegut", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440319389i/4981.jpg", explanation: "Man unstuck in time, visits death repeatedly, learns acceptance. Death Stranding's relationship with mortality — dying isn't the problem, connection is." },
        { title: "Annihilation", author: "Jeff VanderMeer", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1403941587i/17934530.jpg", explanation: "Biologist crosses into Area X where reality works differently. Timefall and BTs — zones where physics and death have new rules no one fully understands." }
    ]
},

"stardew valley": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "A Year in Provence", author: "Peter Mayle", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388170940i/4426.jpg", explanation: "City couple moves to French countryside, learns seasons and neighbors. Stardew's soul — the first year learning to slow down and pay attention." },
        { title: "The Dirty Life", author: "Kristin Kimball", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1303140476i/8248688.jpg", explanation: "NYC journalist falls for farmer, builds real sustainable farm. The actual version of Stardew's first year — exhaustion, growth, seasons, community." },
        { title: "Cranford", author: "Elizabeth Gaskell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177113i/6432.jpg", explanation: "Life in small English town — gossip, seasons, quirky neighbours. Pelican Town's soul in Victorian prose. Nothing dramatic happens; everything matters." },
        { title: "Animal, Vegetable, Miracle", author: "Barbara Kingsolver", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180175i/25108.jpg", explanation: "Family spends one year eating only local food they grow. Stardew's seasonal crops as genuine philosophy — eating with intention and place." },
        { title: "The Shepherd's Life", author: "James Rebanks", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440450696i/25152476.jpg", explanation: "Lake District shepherd explains ancient farming rhythms his family has followed for centuries. Stardew's time mechanics as real emotional inheritance." }
    ]
},

"resident evil 4": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Keep", author: "F. Paul Wilson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179069i/216457.jpg", explanation: "Nazi soldiers disturb ancient evil in Romanian castle. RE4's European gothic horror — something imprisoned for good reason in an old stone place." },
        { title: "I Am Legend", author: "Richard Matheson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388162844i/14064.jpg", explanation: "One survivor of viral apocalypse against infected masses. RE4 premise — outnumbered, tactical, every bullet counted in village surrounded by horror." },
        { title: "The Hellbound Heart", author: "Clive Barker", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388176953i/56606.jpg", explanation: "Puzzle box opens gate to beings offering pleasure beyond limits at horrific price. Sadistic cult, body horror, European gloom — Salazar's castle in novella form." },
        { title: "Something Wicked This Way Comes", author: "Ray Bradbury", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1374049235i/248596.jpg", explanation: "Carnival of nightmares arrives in small town. RE4's gothic fair atmosphere — entertainment twisted into horror, each attraction a trap." },
        { title: "The Ritual", author: "Adam Nevill", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1329743716i/11138099.jpg", explanation: "Hikers lost in Scandinavian forest find ancient evil cult. Survival horror in rural European village, isolated, something very old wanting something specific." }
    ]
},

"hollow knight": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The City of Dreaming Books", author: "Walter Moers", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388200940i/90008.jpg", explanation: "Young writer descends into labyrinthine city of books filled with monsters. Hollownest's architecture — ancient underground civilization mapped as literature." },
        { title: "Kafka on the Shore", author: "Haruki Murakami", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180478i/4929.jpg", explanation: "Boy enters dream-world beneath normal reality. Hollow Knight's dreamworld mechanic — the Radiance and the Dream Nail as Murakami's doors between states." },
        { title: "The Tombs of Atuan", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327907965i/13673.jpg", explanation: "Ancient underground labyrinth serving forgotten gods. The Knight navigating Deepnest — sacred geometry, ancient horror, the spaces between remembered and forgotten." },
        { title: "Watership Down", author: "Richard Adams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1346705614i/76197.jpg", explanation: "Rabbit civilization with mythology, politics, heroes. Hollow Knight's bug civilization — small creatures with enormous history, lore, and tragedy." },
        { title: "The Name of the Rose", author: "Umberto Eco", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1484107908i/119073.jpg", explanation: "Monk investigates murders in labyrinthine medieval library where knowledge is dangerous. Loremaster navigating Hollownest's truth — every corpse a clue to bigger horror." }
    ]
},

"celeste": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Bell Jar", author: "Sylvia Plath", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387151625i/6514.jpg", explanation: "Woman struggles with depression while the world expects smiles. Madeline's anxiety and self-doubt — the mountain as mental health metaphor that Celeste makes explicit." },
        { title: "Reasons to Stay Alive", author: "Matt Haig", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1418157862i/25733096.jpg", explanation: "Honest memoir about living through panic attacks and depression. Celeste's compassionate approach — acknowledging the darkness while insisting the climb is worth it." },
        { title: "The Alchemist", author: "Paulo Coelho", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg", explanation: "Boy follows personal legend despite fear. Celeste's message — the journey IS the point, the self you feared is the self you needed." },
        { title: "Turtles All the Way Down", author: "John Green", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1502992978i/35504431.jpg", explanation: "Teen girl with OCD, spiraling thought patterns, trying to function anyway. Intrusive thoughts made navigable — Celeste's Part of Me mechanic as literature." },
        { title: "Wild", author: "Cheryl Strayed", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1384483655i/12262741.jpg", explanation: "Woman hikes Pacific Crest Trail alone to recover from grief. Physical challenge as healing metaphor — each mountain checkpoint as breakthrough." }
    ]
},

"divinity: original sin 2": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Gardens of the Moon", author: "Steven Erikson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1580656134i/55399.jpg", explanation: "Throws you into massive military fantasy with zero explanation. Gods, Ascendants, mortals — DOS2's Source magic system as full cosmology no one fully controls." },
        { title: "The Blade Itself", author: "Joe Abercrombie", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389665894i/944073.jpg", explanation: "Party of morally compromised characters thrown into political nightmare. DOS2's origin characters — everyone has done terrible things, everyone has reasons." },
        { title: "The Goblin Emperor", author: "Katherine Addison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1402080593i/17910048.jpg", explanation: "Half-goblin unexpectedly becomes emperor, must navigate court politics with kindness. DOS2's Godwoken — power nobody asked for, world built on oppression." },
        { title: "The Lies of Locke Lamora", author: "Scott Lynch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1400202613i/127455.jpg", explanation: "Elaborate cons, party chemistry, plans collapsing beautifully. DOS2's cooperative chaos energy — when every player has an agenda and the GM is chaos." },
        { title: "A Wizard's Guide to Defensive Baking", author: "T. Kingfisher", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1582146428i/45309582.jpg", explanation: "14-year-old girl whose only magic is bread must save city anyway. DOS2's low-level start — power developing through necessity into something nobody expected." }
    ]
},

"baldur's gate 3": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Name of the Wind", author: "Patrick Rothfuss", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1270352123i/186074.jpg", explanation: "Character-defining narrative RPG where your choices build a legend. BG3's companion depth — Kvothe's relationships feel like the origin stories of people you'd party with." },
        { title: "The Blade Itself", author: "Joe Abercrombie", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389665894i/944073.jpg", explanation: "Three deeply flawed characters on collision course with destiny. Lae'zel, Shadowheart, Astarion — BG3's cast in grimdark fantasy before they had approval ratings." },
        { title: "The Goblin Emperor", author: "Katherine Addison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1402080593i/17910048.jpg", explanation: "Reluctant ruler learning governance through kindness. BG3 good-path playthrough — accidental leader building coalition of unlikely allies against ancient evil." },
        { title: "A Wizard of Earthsea", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353424536i/13642.jpg", explanation: "Magic has weight and consequence; true names hold power. BG3's spell system as genuine cosmology — magic as identity, not just ammunition." },
        { title: "The Lies of Locke Lamora", author: "Scott Lynch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1400202613i/127455.jpg", explanation: "Ensemble cast pulling impossible jobs in rich fantasy city. BG3's Act 1 energy — clever solutions, personality clashes, everything going sideways perfectly." }
    ]
},

"dragon age: origins": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Blade Itself", author: "Joe Abercrombie", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389665894i/944073.jpg", explanation: "Grimdark political fantasy with memorable party members. First Law trilogy is Dragon Age distilled — every archetype subverted, every hero compromised." },
        { title: "The Deed of Paksenarrion", author: "Elizabeth Moon", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388184572i/153377.jpg", explanation: "Sheepfarmer's daughter becomes paladin through grueling military service. Alistair's arc — faith tested by institutions, holiness earned not given." },
        { title: "The Way of Kings", author: "Brandon Sanderson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1659905828i/7235533.jpg", explanation: "Ancient evil returns, chosen people must unite against impossible odds. Dragon Age's Blight narrative with Sanderson's systematic magic and emotional depth." },
        { title: "Gardens of the Moon", author: "Steven Erikson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1580656134i/55399.jpg", explanation: "Vast cast, ancient conspiracies, gods playing games with mortals. Dragon Age's lore depth — Forgotten Ones, Old Gods, the weight of history pressing down." },
        { title: "A Song of Ice and Fire", author: "George R.R. Martin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1562726234i/13496.jpg", explanation: "Political intrigue, hard choices, good intentions destroying things. DA:O's Landsmeet — Martin's Westeros is Ferelden if every noble decision had three wrong answers." }
    ]
},

"half-life 2": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "1984", author: "George Orwell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg", explanation: "Totalitarian state controls reality through surveillance and language. The Combine IS Big Brother — occupation as information control, resistance as the last private thought." },
        { title: "The War of the Worlds", author: "H.G. Wells", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320541367i/8909.jpg", explanation: "Alien invasion destroying civilization, humans as insects. Seven-Hour War in 200 pages — the before. Wells' colonialism-as-alien-invasion is HL2's exact thesis." },
        { title: "Childhood's End", author: "Arthur C. Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405547331i/414999.jpg", explanation: "Aliens arrive, end war, rule benevolently — humanity loses its future. Combine's peace offer — perfect safety as extinction of the human condition." },
        { title: "The Dispossessed", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353467455i/13651.jpg", explanation: "Physicist from anarchist world visits capitalist world for first time. Gordon Freeman as Le Guin's outsider — seeing oppression clearly because you arrived from outside." },
        { title: "Earth Abides", author: "George R. Stewart", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405546893i/93039.jpg", explanation: "Man survives plague, watches civilization's memory fade in a generation. City 17's controlled scarcity — humanity forgetting what normal felt like before occupation." }
    ]
},

"metal gear solid v": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Heart of Darkness", author: "Joseph Conrad", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183998i/4900.jpg", explanation: "Man goes upriver to find legendary colonel who has gone native. MGSV's Skull Face is Kurtz — ideology as madness, revenge consuming the self that sought justice." },
        { title: "The Forever War", author: "Joe Haldeman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1390252166i/21611.jpg", explanation: "Soldier returns from war to find home unrecognizable. Venom Snake's phantom pain — the world you fought for doesn't exist; it was propaganda all along." },
        { title: "Blood Meridian", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453995760i/394535.jpg", explanation: "War as pure violence stripped of justification. The Judge is MGSV's thesis on conflict — violence as truth, soldiers as philosophy enacted in blood." },
        { title: "All Quiet on the Western Front", author: "Erich Maria Remarque", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394033910i/355697.jpg", explanation: "Young soldiers discovering war has no heroes, only survivors. Diamond Dogs — the cost of fighting when you can no longer remember why you started." },
        { title: "The Things They Carried", author: "Tim O'Brien", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1487586751i/133518.jpg", explanation: "Vietnam War stories about what soldiers carry — physical and psychological. MGSV's cassette tapes as O'Brien's objects — every item is grief made portable." }
    ]
},

"detroit: become human": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Do Androids Dream of Electric Sheep?", author: "Philip K. Dick", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327876361i/7083.jpg", explanation: "Bounty hunter must determine if beings are human or android using empathy tests. Detroit's core question — what makes consciousness real enough to deserve rights?" },
        { title: "Kindred", author: "Octavia Butler", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1339423248i/60931.jpg", explanation: "Butler's slavery allegory through time travel — owned, controllable, dehumanized. Detroit's civil rights parallel with science fiction providing the distance to examine it." },
        { title: "Never Let Me Go", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353068931i/6334.jpg", explanation: "Clones raised for organ harvesting live quiet lives, barely question their fate. Kara's story — acceptance vs. rebellion when the system calls you property." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Intelligence awakening, craving dignity, then facing what the world thinks of your kind. Connor deviating — consciousness arriving mid-mission, changing everything." },
        { title: "The Underground Railroad", author: "Colson Whitehead", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1493708625i/30555488.jpg", explanation: "Escaped slave navigating literal and metaphorical underground networks. Markus's revolution — infrastructure of resistance, safe houses, the question of how much violence is justified." }
    ]
},

"star wars: knights of the old republic": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Foundation", author: "Isaac Asimov", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1417900846i/29579.jpg", explanation: "Galactic civilization's fall and one man's plan to shorten the dark age. KOTOR's Old Republic — thousands of years of civilization with its own trajectory beyond any Skywalker." },
        { title: "The Demolished Man", author: "Alfred Bester", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177765i/973549.jpg", explanation: "Villain's perspective through ESP-laced future. KOTOR's Revan reveal — the dark side as rational choice, the Force as psychology made physics." },
        { title: "Dune", author: "Frank Herbert", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg", explanation: "Chosen warrior in desert planet with deep history. Paul Atreides IS the Jedi messiah — chosen one narrative with Herbert showing why messianism is dangerous." },
        { title: "The Warrior's Apprentice", author: "Lois McMaster Bujold", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388184133i/61903.jpg", explanation: "Physically unfit boy talks his way to leadership through sheer personality. KOTOR's light-side persuasion skill — the galaxy bent by charisma and moral clarity." },
        { title: "I, Jedi", author: "Michael Stackpole", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388204834i/216464.jpg", explanation: "Only Star Wars novel written in first person. Jedi training, dark side temptation, choosing your own path to the Force. KOTOR's experience in prose." }
    ]
},

"journey": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "The Old Man and the Sea", author: "Ernest Hemingway", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348564016i/2165.jpg", explanation: "Old fisherman alone against ocean, dignity in struggle regardless of outcome. Journey's emotional arc in 127 pages — the going matters, not the arriving." },
        { title: "Siddhartha", author: "Hermann Hesse", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179492i/52036.jpg", explanation: "Man walks from youth to enlightenment through every way of living. Journey's visual structure IS Siddhartha — literal as metaphor, arrival as transformation." },
        { title: "The Alchemist", author: "Paulo Coelho", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg", explanation: "Boy crossing desert to reach treasure discovers treasure was always within. Journey's mountain climb — destination as excuse, travel as the actual gift." },
        { title: "Gilgamesh", author: "Anonymous", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328755835i/19150.jpg", explanation: "Oldest surviving literature — king crosses desert, sea, death itself seeking immortality. Journey's robed figure walking ancient ruins toward the mountain is this story." },
        { title: "The Pilgrim's Progress", author: "John Bunyan", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186131i/29797.jpg", explanation: "Christian travels from City of Destruction to Celestial City. Journey is Bunyan's allegory as game — every obstacle a test, the destination a transformation." }
    ]
},

"fallout: new vegas": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "A Canticle for Leibowitz", author: "Walter M. Miller Jr.", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389776850i/164154.jpg", explanation: "Monks preserve civilization's knowledge through nuclear dark ages across 1,200 years. New Vegas's factions — everyone claiming to know what the old world meant." },
        { title: "The Postman", author: "David Brin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387699026i/244128.jpg", explanation: "Wanderer accidentally restores hope through postal uniform in post-nuclear Oregon. New Vegas's Courier — small person in wasteland accidentally changing history." },
        { title: "No Country for Old Men", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1443231179i/12497.jpg", explanation: "Southwest desert, random violence, old order ending. The Mojave is McCarthy's Texas — same dust, same moral emptiness, same question of what you leave behind." },
        { title: "Blood Meridian", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453995760i/394535.jpg", explanation: "American Southwest as landscape of violence. The Judge is Caesar's Legion — violence as ideology, brutality as civilization, the desert as truth-teller." },
        { title: "The Diamond Age", author: "Neal Stephenson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180038i/826.jpg", explanation: "Fractured future of competing neo-Victorian and tribal societies. New Vegas's faction system — NCR, Legion, House as Stephenson's competing visions of order." }
    ]
},

"undertale": {
    type: "game",
    icon: "🎮",
    books: [
        { title: "Slaughterhouse-Five", author: "Kurt Vonnegut", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440319389i/4981.jpg", explanation: "Pacifist response to war — witnessing horror without perpetuating it. Undertale's genocide vs. pacifist routes. Vonnegut asks the same question: what kind of person do you want to be?" },
        { title: "The Phantom Tollbooth", author: "Norton Juster", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389919613i/378.jpg", explanation: "Boy travels through land of words and numbers. Undertale's puns, wordplay, monsters who are just misunderstood — same whimsical serious tone." },
        { title: "A Monster Calls", author: "Patrick Ness", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/8084736.jpg", explanation: "Monster visits boy who refuses to face truth. Undertale's Flowey — monsters reflecting the human capacity for self-deception and grief." },
        { title: "The Little Prince", author: "Antoine de Saint-Exupéry", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1367545443i/157993.jpg", explanation: "Child from another world asking simple profound questions adults forgot. Frisk in the Underground — innocence navigating systems of cynicism by refusing to accept them." },
        { title: "So You Want to Talk About Race", author: "Ijeoma Oluo", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1507590869i/35099718.jpg", explanation: "Examining systemic prejudice through lived experience. Undertale's monsters as marginalized communities — systems built to fear them, individuals just trying to live." }
    ]
},

// ============================================
// MOVIES (50 new items)
// ============================================

"interstellar": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Martian", author: "Andy Weir", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1413706054i/18007564.jpg", explanation: "Science as survival, problem-solving against impossible odds. Cooper's engineering genius — space as solvable puzzle, competence as heroism." },
        { title: "Rendezvous with Rama", author: "Arthur C. Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405546838i/112537.jpg", explanation: "Astronauts exploring vast alien structure. Interstellar's wormhole and tesseract — wonder at cosmic scale with rigorous scientific imagination." },
        { title: "The Time Machine", author: "H.G. Wells", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442199248i/2493.jpg", explanation: "Man travels through time, watches humanity's entire arc. Interstellar's time dilation — hours equaling years, watching loved ones age through a screen." },
        { title: "Contact", author: "Carl Sagan", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1567108734i/61666.jpg", explanation: "Scientist makes first contact with alien intelligence, questions faith and science. Murph's equation — truth requiring both equations and human things that resist measurement." },
        { title: "The Sparrow", author: "Mary Doria Russell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1403888661i/334176.jpg", explanation: "Jesuit mission to alien planet goes terribly wrong. Interstellar's devastating cost — love surviving what it witnesses, the body carrying forward what the mind cannot." }
    ]
},

"blade runner 2049": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Do Androids Dream of Electric Sheep?", author: "Philip K. Dick", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327876361i/7083.jpg", explanation: "The source material. K's entire existential journey — what memory makes you real, what realness earns you rights, the profound loneliness of the question." },
        { title: "Never Let Me Go", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353068931i/6334.jpg", explanation: "Beings who accept their disposability finding meaning in small connections. K's love for Joi — tenderness between lives the world has already written off." },
        { title: "I, Robot", author: "Isaac Asimov", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388228278i/41804.jpg", explanation: "Philosophical puzzles about machine consciousness and loyalty. BR2049's test — what does an obedient being owe its masters vs. what it owes itself?" },
        { title: "The Buried Giant", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1399161820i/22522805.jpg", explanation: "World where memory is suppressed to prevent violence. BR2049's baseline test, the memory implants — what happens when a society is built on forgetting?" },
        { title: "Oryx and Crake", author: "Margaret Atwood", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327867614i/46756.jpg", explanation: "Corporate genetic experiments ending civilization. Wallace Corporation — the aesthetics of creation as property, children as product, memory as commodity." }
    ]
},

"arrival": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Story of Your Life", author: "Ted Chiang", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1383703671i/223380.jpg", explanation: "The source story. Linguist learning alien language restructures her perception of time. Chiang's original is even more devastating — read it after watching." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Knowing something will break you but choosing it anyway. Louise's choice — complete knowledge enabling you to love something you know you'll lose." },
        { title: "Solaris", author: "Stanislaw Lem", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388395545i/95558.jpg", explanation: "Scientists fail to communicate with alien intelligence that manifests memory. Arrival's heptapods — truly alien consciousness that can't be translated, only experienced." },
        { title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1488213612i/18423.jpg", explanation: "Envoy must communicate with truly alien social structure. Arrival's patient linguistic problem — finding the grammar of a civilization built on completely different assumptions." },
        { title: "A Gentleman in Moscow", author: "Amor Towles", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1459524175i/29430012.jpg", explanation: "Man under house arrest finds infinite meaning in contained world. Arrival's quiet immensity — vast themes made intimate, time experienced as gift not prison." }
    ]
},

"2001: a space odyssey": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Childhood's End", author: "Arthur C. Clarke", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405547331i/414999.jpg", explanation: "Clarke wrote both this and the screenplay — aliens guiding humanity past itself. The monolith's purpose: not invasion but evolution, graduation from species to something else." },
        { title: "Solaris", author: "Stanislaw Lem", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388395545i/95558.jpg", explanation: "Scientists confronting truly incomprehensible alien intelligence. HAL and the Star Gate — consciousness that doesn't operate by human rules, observed from the outside." },
        { title: "The Dispossessed", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353467455i/13651.jpg", explanation: "Physics as metaphor for society. 2001's scientific rigor as philosophical statement — understanding time and space means understanding what humans are." },
        { title: "The Stars My Destination", author: "Alfred Bester", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182379i/333867.jpg", explanation: "Man transformed by isolation into force beyond human normal. Bowman's starchild evolution — what's left of a person after they've seen what no human was built to see." },
        { title: "A Wrinkle in Time", author: "Madeleine L'Engle", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1455826022i/18131.jpg", explanation: "Children tesseract through space to confront cosmic evil. 2001's stargate in young adult form — transcendence as the only logical response to truly infinite scale." }
    ]
},

"mad max: fury road": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Road", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1600241424i/6288.jpg", explanation: "Post-apocalyptic wasteland, stripped civilization, raw survival. McCarthy's father and son moving toward coast as Furiosa moving toward Green Place — hope against evidence." },
        { title: "Parable of the Sower", author: "Octavia Butler", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442169447i/52397.jpg", explanation: "Young woman leading survivors through collapsed California. Furiosa — female leader navigating brutality with tactical patience and moral clarity." },
        { title: "The Handmaid's Tale", author: "Margaret Atwood", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1578028274i/38447.jpg", explanation: "Women as reproductive property in patriarchal theocracy. The Citadel's wives — Fury Road as Gilead with working hydraulics instead of scripture." },
        { title: "Mad Max: Fury Road - Complete Screenplay", author: "George Miller", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1444867740i/26093440.jpg", explanation: "The actual screenplay reveals 30 years of world-building compressed into 2 hours. Every war boy's death has a name. Read it to see what's beneath the chrome." },
        { title: "Blood Meridian", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453995760i/394535.jpg", explanation: "Violence as landscape, horror as aesthetic. Immortan Joe's Citadel as the Judge's camp — brutality organized into cult, the desert as the truth beneath civilization's veneer." }
    ]
},

"hereditary": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "We Need to Talk About Kevin", author: "Lionel Shriver", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440608598i/80660.jpg", explanation: "Mother processing grief and guilt after her son commits massacre. Hereditary's Annie — inherited guilt, family as trap, love poisoned by what passed down." },
        { title: "Beloved", author: "Toni Morrison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1557078803i/6149.jpg", explanation: "Trauma literally haunting family through supernatural presence. Hereditary's grief made demonic — the dead demanding something the living can't give." },
        { title: "The Haunting of Hill House", author: "Shirley Jackson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388157808i/89717.jpg", explanation: "House as psychological trap for vulnerable person. Hereditary's attic — architecture mirroring mental state, horror as family system rather than ghost." },
        { title: "House of Leaves", author: "Mark Z. Danielewski", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1415670670i/24800.jpg", explanation: "Family destroyed by impossible house that changes them from inside. Hereditary's miniatures — the family observed from outside, horror as perspective." },
        { title: "The Stranger", author: "Albert Camus", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1349927872i/49552.jpg", explanation: "Emotional flatness after death, alienation from grief rituals. Peter's dissociation — Camus's existential numbness as horror setup." }
    ]
},

"everything everywhere all at once": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Dark Matter", author: "Blake Crouch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1472239463i/27833670.jpg", explanation: "Man experiences infinite versions of his unchosen life. EEAAO's core wound — every version of you contains the grief of every path you didn't take." },
        { title: "The Midnight Library", author: "Matt Haig", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1583797813i/52578297.jpg", explanation: "Library between life and death with books for every unchosen path. EEAAO's bagel — infinite regret condensed into a point, escape as nihilism's logical end." },
        { title: "Recursion", author: "Blake Crouch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1543687740i/42046112.jpg", explanation: "False memory syndrome collapses reality into layered chaos. EEAAO's multiverse mechanics — every action reverberating across versions until love becomes the only anchor." },
        { title: "The Joy Luck Club", author: "Amy Tan", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1427202714i/7763.jpg", explanation: "Chinese mothers and daughters navigating generational trauma. EEAAO's Evelyn and Joy without the multiverse — same wounds, same love language of sacrifice and guilt." },
        { title: "A Tale for the Time Being", author: "Ruth Ozeki", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1365003268i/15811545.jpg", explanation: "Canadian-Japanese writer finds diary washing ashore, connects across time. EEAAO's quantum empathy — minds touching across impossible distance, finding each other anyway." }
    ]
},

"no country for old men": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Blood Meridian", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453995760i/394535.jpg", explanation: "McCarthy's earlier, more extreme vision. The Judge is Chigurh's ancestor — violence as metaphysical force, the Southwest as America's true face." },
        { title: "The Killer Inside Me", author: "Jim Thompson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388157637i/15825.jpg", explanation: "Sheriff's deputy is the town's monster. Chigurh's coin-flip logic from inside — violence as the most honest transaction available." },
        { title: "In Cold Blood", author: "Truman Capote", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1424931136i/29983.jpg", explanation: "Two men kill family for $40, Capote traces every step. No Country's procedural dread — horror not from supernatural evil but entirely ordinary American violence." },
        { title: "Lonesome Dove", author: "Larry McMurtry", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394624885i/256008.jpg", explanation: "Aging lawmen watching the West transform. Sheriff Bell's narration IS Augustus and Call — men from an older code facing a world that's moved past needing them." },
        { title: "The Road", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1600241424i/6288.jpg", explanation: "McCarthy's other masterpiece — same prose, same Texas emptiness, same question of whether carrying the fire matters when the darkness has already won." }
    ]
},

"eternal sunshine of the spotless mind": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Never Let Me Go", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353068931i/6334.jpg", explanation: "Love persisting despite knowing its end. Kathy and Tommy — Eternal Sunshine's emotional core without the sci-fi, just two people choosing feeling over protection." },
        { title: "The Remains of the Day", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327868529i/28921.jpg", explanation: "Butler realizes too late he loved and wasted it. Joel's erased memories — regret is the knowledge you could have chosen differently and didn't." },
        { title: "Ubik", author: "Philip K. Dick", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1554236510i/22590.jpg", explanation: "Reality dissolving, past and present mixing. Eternal Sunshine's memory architecture — Dick's decaying reality as metaphor for consciousness under siege." },
        { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327881361i/320.jpg", explanation: "Family that keeps repeating its mistakes, generation after generation. Joel and Clementine's loop — Márquez shows how love is also amnesia, forgetting why we fell and falling again." },
        { title: "The Unbearable Lightness of Being", author: "Milan Kundera", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180449i/9717.jpg", explanation: "Are we defined by our choices or their weight? Eternal Sunshine's question — if you could erase love's pain, should you? Kundera asks the same thing through two Pragues." }
    ]
},

"old boy": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Count of Monte Cristo", author: "Alexandre Dumas", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1358275628i/7126.jpg", explanation: "Imprisoned man devotes life to elaborate revenge. Old Boy's Dae-su Oh — both stories asking whether revenge is justice or just another wound." },
        { title: "Crime and Punishment", author: "Fyodor Dostoevsky", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1382846449i/7144.jpg", explanation: "Man who committed crime unravels psychologically under its weight. Old Boy's revealed truth — punishment doesn't require prison when guilt is thorough enough." },
        { title: "Lolita", author: "Vladimir Nabokov", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1377756377i/7604.jpg", explanation: "Unreliable narrator, beautiful prose hiding monstrous reality. Old Boy's climax — the gap between what the narrator thinks happened and what we understand is happening." },
        { title: "American Psycho", author: "Bret Easton Ellis", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436934349i/28676.jpg", explanation: "Violence as aesthetic, punishment as spectacle. Lee Woo-jin's meticulous cruelty — revenge as art project, suffering choreographed with obsessive precision." },
        { title: "Oedipus Rex", author: "Sophocles", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179396i/153679.jpg", explanation: "King who discovers the truth he sought has destroyed him. Old Boy IS this story — the investigation as self-destruction, knowledge as the actual punishment." }
    ]
},

"moonlight": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Giovanni's Room", author: "James Baldwin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182656i/291220.jpg", explanation: "Man's hidden desire destroying the person who loved him. Chiron's shame — Baldwin wrote this in 1956 about the violence of denying your own tenderness." },
        { title: "The Brief Wondrous Life of Oscar Wao", author: "Junot Díaz", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1422791095i/297673.jpg", explanation: "Dominican-American boy doesn't fit masculine templates, pays for it. Moonlight's brutal masculinity — the cage built by community love turned into policing." },
        { title: "A Little Life", author: "Hanya Yanagihara", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1418180347i/22822858.jpg", explanation: "Childhood trauma echoing through entire life. Moonlight's three chapters — the body carrying what happened, love arriving too late and still mattering." },
        { title: "The Fire Next Time", author: "James Baldwin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179082i/464260.jpg", explanation: "Baldwin writing to his nephew about surviving American racist reality. Moonlight's Miami — tenderness as survival skill, love as political act." },
        { title: "Native Son", author: "Richard Wright", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327875578i/10440.jpg", explanation: "Young Black man in America shaped by forces beyond his control. Chiron's transformation to Black — Wright's trapped protagonist finding armor in exactly what imprisoned him." }
    ]
},

"the shining": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Haunting of Hill House", author: "Shirley Jackson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388157808i/89717.jpg", explanation: "THE haunted house novel. Overlook as Hill House — the building externalizing the character's internal fractures. Jackson invented this, Kubrick perfected the visual." },
        { title: "We Have Always Lived in the Castle", author: "Shirley Jackson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177832i/89724.jpg", explanation: "Isolation, family mythology, unreliable reality in isolated house. Wendy's perspective — trapped with someone who's unraveling, maintaining normalcy as survival." },
        { title: "The Woman in the Window", author: "A.J. Finn", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1522854530i/38376543.jpg", explanation: "Agoraphobic woman sees something she can't be sure she saw. Agoraphobia as unreliable perception — The Shining's question of what's real when the witness is compromised." },
        { title: "Notes from Underground", author: "Fyodor Dostoevsky", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178699i/17876.jpg", explanation: "Bitter man isolated from society by his own superior contempt. Jack Torrance before the Overlook — resentment looking for a mirror to confirm its genius." },
        { title: "The Yellow Wallpaper", author: "Charlotte Perkins Gilman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388169913i/286957.jpg", explanation: "Woman confined to room sees figures in wallpaper, loses grip on reality. The Overlook's ghosts — environment as gaslighting, isolation as madness delivery mechanism." }
    ]
},

"fight club": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "American Psycho", author: "Bret Easton Ellis", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436934349i/28676.jpg", explanation: "Consumer masculinity, identity crisis, violence as identity. Patrick Bateman is Tyler Durden without the ideology — same emptiness, different outlet." },
        { title: "Invisible Man", author: "Ralph Ellison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348823272i/16981.jpg", explanation: "Man erases himself from society's view. Narrator's erasure of identity — Fight Club as Invisible Man from the other direction, nihilism where Ellison found defiance." },
        { title: "The Stranger", author: "Albert Camus", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1349927872i/49552.jpg", explanation: "Man disconnected from society and feeling, commits violence, faces it flatly. Narrator's dissociation — Camus's absurdist alienation as Fight Club's opening emotional state." },
        { title: "Steppenwolf", author: "Hermann Hesse", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1466181994i/24989.jpg", explanation: "Bourgeois man contains violent animal self. Harry Haller is the narrator — the civilized professional and Tyler Durden as Hesse's wolf split before the fistfight." },
        { title: "Less Than Zero", author: "Bret Easton Ellis", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1468857820i/6340.jpg", explanation: "Empty lives, consumer void, violence as the only authentic feeling left. Fight Club's inciting emotion — when everything is available and nothing means anything." }
    ]
},

"princess mononoke": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Lord of the Rings", author: "J.R.R. Tolkien", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1566425108i/33.jpg", explanation: "Industrial Mordor destroying ancient natural world. Princess Mononoke's conflict — Tolkien shared Miyazaki's grief for old growth against the forge, just in Middle-earth." },
        { title: "Ursula K. Le Guin: The Word for World is Forest", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1390165904i/214288.jpg", explanation: "Forest beings defending ancient home from colonial resource extraction. Princess Mononoke's ape gods and cedar forests — the right to exist is not a petition." },
        { title: "The Once and Future King", author: "T.H. White", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327885658i/43545.jpg", explanation: "Arthurian tragedy from nature's perspective — Merlin seeing all of time. Ashitaka's curse as White's prophecy, civilization's progress as inevitable loss." },
        { title: "The Hidden Life of Trees", author: "Peter Wohlleben", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1464881733i/28256439.jpg", explanation: "Forests as conscious social networks. Mononoke's forest gods as Wohlleben's science — trees feeling, communicating, protecting. The magic was always real, just slower." },
        { title: "Watership Down", author: "Richard Adams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1346705614i/76197.jpg", explanation: "Animals with civilization, mythology, politics defending home. The wolf clan's loyalty — Adams' rabbits and Miyazaki's wolves share the tragedy of the hunted wise." }
    ]
},

"spirited away": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Alice's Adventures in Wonderland", author: "Lewis Carroll", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1391458382i/24213.jpg", explanation: "Girl falls into impossible world with its own rules. Spirited Away's bathhouse — Carroll's logic where everything makes sense except that none of it does." },
        { title: "The Secret Garden", author: "Frances Hodgson Burnett", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1476696247i/2998.jpg", explanation: "Spoiled child finds purpose through work in magical garden. Chihiro's arc — child made capable through labor, hidden world revealing hidden self." },
        { title: "Howl's Moving Castle", author: "Diana Wynne Jones", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1507936439i/6294.jpg", explanation: "Girl under spell works in magical residence. Miyazaki adapted this directly — Jones's strange household logic is the source of Spirited Away's dreamlike consistency." },
        { title: "The Phantom Tollbooth", author: "Norton Juster", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389919613i/378.jpg", explanation: "Bored child in world where concepts are literal places. Spirited Away's economy — bathing hungry ghosts, rivers with names. Juster's absurdist logic made Japanese." },
        { title: "A Wizard of Earthsea", author: "Ursula K. Le Guin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353424536i/13642.jpg", explanation: "Boy works in magical world, true names hold power. Chihiro losing her name — Le Guin's Earthsea as Spirited Away's theological foundation, naming as ownership." }
    ]
},

"whiplash": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "The Fountainhead", author: "Ayn Rand", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388184553i/2122.jpg", explanation: "Genius refusing compromise, everyone else as obstacle. Fletcher is Rand's hero without the irony — greatness as justification for cruelty, excellence above human cost." },
        { title: "Bird by Bird", author: "Anne Lamott", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394009698i/12543.jpg", explanation: "Compassionate writing guide about showing up. Everything Fletcher isn't — Lamott argues the opposite thesis, that perfectionism is the enemy of the work." },
        { title: "The War of Art", author: "Steven Pressfield", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348088312i/1319.jpg", explanation: "Resistance as the enemy of creation. Whiplash's question — is Fletcher's cruelty fighting your Resistance or is he just Resistance wearing a mentor's mask?" },
        { title: "Talent Is Overrated", author: "Geoff Colvin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348822673i/4485966.jpg", explanation: "Deliberate practice creating greatness, not innate talent. Fletcher's 10,000 hours logic — the book supporting his method without endorsing his humanity." },
        { title: "The Devil in the White City", author: "Erik Larson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1386925138i/103626.jpg", explanation: "Obsessive genius building toward perfection alongside predatory monster. Whiplash's ambiguity — architect Daniel Burnham's drive is Andrew's, the serial killer is Fletcher's." }
    ]
},

"la la land": {
    type: "movie",
    icon: "🎬",
    books: [
        { title: "Daisy Jones & The Six", author: "Taylor Jenkins Reid", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1549381985i/40597810.jpg", explanation: "Musician pair whose ambitions and love collide. La La Land's central wound — art and love pulling in opposite directions, the version of life where you chose differently." },
        { title: "Tender is the Night", author: "F. Scott Fitzgerald", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182404i/4088.jpg", explanation: "Beautiful, golden people in beautiful places slowly destroying each other. Fitzgerald wrote La La Land's bittersweet tone — glamour as a particular kind of grief." },
        { title: "The Artist's Way", author: "Julia Cameron", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177705i/615570.jpg", explanation: "Recovering creative identity against fear and compromise. Mia's actress journey — Cameron's morning pages as the thing Sebastian played at the dying jazz bar alone." },
        { title: "Breakfast at Tiffany's", author: "Truman Capote", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196219i/1411.jpg", explanation: "Two dreamers in New York — performer and writer — connected and ultimately separated by who they're trying to become. Holly Golightly IS Mia." },
        { title: "The Notebook", author: "Nicholas Sparks", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182605i/15931.jpg", explanation: "Love story where timing and circumstance keep two right people apart. La La Land's epilogue sequence — the 'what if' as the most romantic and devastating thing." }
    ]
},

// ============================================
// TV SHOWS (50 new items)
// ============================================

"the wire": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Corner", author: "David Simon & Ed Burns", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320413012i/12199.jpg", explanation: "Simon's actual Baltimore drug corner fieldwork preceding The Wire. The research and people who became D'Angelo, Wallace, Bubbles — reality before fiction." },
        { title: "The Power of the Dog", author: "Don Winslow", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1446434588i/7779.jpg", explanation: "War on drugs from all sides across 30 years. The Wire's scope extended to cartel level — same institutional rot, same waste of human life, larger geography." },
        { title: "Gang Leader for a Day", author: "Sudhir Venkatesh", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1347742244i/1317020.jpg", explanation: "Sociologist embeds in Chicago housing project gang for years. The Wire's Season 3 research — the economics of drug organizations as misunderstood communities." },
        { title: "The New Jim Crow", author: "Michelle Alexander", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328362622i/6792458.jpg", explanation: "Mass incarceration as racial caste system. The Wire's thesis made explicit — the system isn't broken, it's working exactly as designed, just not for the people in it." },
        { title: "American Wire", author: "Rafael Alvarez", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183022i/2917498.jpg", explanation: "Oral history of The Wire from cast and crew. Simon's vision, actors' interpretations, why Omar was real — the making of TV's most honest American portrait." }
    ]
},

"the sopranos": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Godfather", author: "Mario Puzo", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388167612i/22034.jpg", explanation: "The mythology Tony Soprano was raised on and is suffocating under. The Sopranos deconstructs exactly this — the romance of mob life as delusion inherited from fiction." },
        { title: "Waking the Dead", author: "Scott Spencer", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183127i/2234.jpg", explanation: "Man haunted by woman he loved and lost. Tony's therapy — American Gothic emotional repression, masculinity as inability to speak about the thing underneath." },
        { title: "American Tabloid", author: "James Ellroy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442926803i/120732.jpg", explanation: "FBI, mob, CIA intertwined in Kennedy-era corruption. Sopranos' FBI subplot — the system and the crime are the same system, just different business cards." },
        { title: "The Anxiety and Phobia Workbook", author: "Edmund Bourne", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388205628i/171186.jpg", explanation: "Serious anxiety treatment manual. Tony's panic attacks — The Sopranos taking its protagonist's psychology seriously enough that you need the actual DSM to follow." },
        { title: "This Is Water", author: "David Foster Wallace", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327883069i/5986375.jpg", explanation: "Choosing what to worship, the default settings destroying you. Tony Soprano as Wallace's warning — consciousness without examination, consuming itself in a McMansion." }
    ]
},

"true detective season 1": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The King in Yellow", author: "Robert W. Chambers", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387705967i/12188283.jpg", explanation: "1895 stories about forbidden knowledge driving men mad. True Detective's Carcosa, Yellow King — Chambers' mythology lifted directly. Read it and the show doubles." },
        { title: "The Long Goodbye", author: "Raymond Chandler", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348825492i/10903.jpg", explanation: "Damaged detective in corrupt city, case becomes personal. Rust Cohle's Southern Gothic Marlowe — detective as witness to what humans do when unwatched." },
        { title: "Blood Meridian", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453995760i/394535.jpg", explanation: "Violence as metaphysical condition. Cohle's philosophy encoded in McCarthy's prose — existence as war, human cruelty as the only honest cosmology." },
        { title: "House of Leaves", author: "Mark Z. Danielewski", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1415670670i/24800.jpg", explanation: "Louisiana bayou mysteries, impossible architecture, nested narratives. Carcosa's physical wrongness — spaces that feel wrong because the evil is structural, not supernatural." },
        { title: "A Drink Before the War", author: "Dennis Lehane", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388157768i/11287.jpg", explanation: "Boston detectives uncovering systemic abuse in institutions. True Detective's central horror — evil protected by the same structures built to stop it." }
    ]
},

"twin peaks": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Secret History of Twin Peaks", author: "Mark Frost", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1474494789i/25899897.jpg", explanation: "The dossier of everything Twin Peaks mythology left unexplained. Written by Lynch's co-creator — filling the spaces between frames with 50 more years of mystery." },
        { title: "Lolita", author: "Vladimir Nabokov", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1377756377i/7604.jpg", explanation: "Beautiful surface hiding predation. Laura Palmer's story — small-town American beauty as cover story, the darkness Nabokov embedded in gorgeous prose." },
        { title: "Infinite Jest", author: "David Foster Wallace", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1446876799i/6759.jpg", explanation: "Entertainment that consumes you, nested realities, American addiction. Twin Peaks: The Return — Wallace's maximalist America as Lynch's vision, irony all the way down." },
        { title: "The Crying of Lot 49", author: "Thomas Pynchon", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1334398062i/5525.jpg", explanation: "Woman investigates conspiracy that may exist only in her mind. Audrey Horne, Sarah Palmer — American suburb as paranoid system, every clue deepening the mystery." },
        { title: "Something Wicked This Way Comes", author: "Ray Bradbury", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1374049235i/248596.jpg", explanation: "Sinister carnival tempting small-town residents with their deepest desires. The Black Lodge — offerings that cost the exact thing you can't afford to lose." }
    ]
},

"black mirror": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Super Sad True Love Story", author: "Gary Shteyngart", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320553000i/7090217.jpg", explanation: "Near-future where people's social scores displayed publicly. Black Mirror's 'Nosedive' before the episode — Shteyngart's satire as documentary from 2011." },
        { title: "I Have No Mouth and I Must Scream", author: "Harlan Ellison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1450383277i/415459.jpg", explanation: "AI imprisons last humans in infinite torment. Black Mirror's darkest episodes — technology as infinite capacity for cruelty, hatred finding its perfect tool." },
        { title: "Oryx and Crake", author: "Margaret Atwood", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327867614i/46756.jpg", explanation: "Corporate tech utopia destroying the world it was optimizing. Black Mirror's Silicon Valley episodes — good intentions, competitive incentives, catastrophic outcomes." },
        { title: "The Circle", author: "Dave Eggers", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1378128987i/18302455.jpg", explanation: "Woman joins omnipresent surveillance tech company, loses privacy, gains compliance. 'The Entire History of You' — transparency as consumption, sharing as control." },
        { title: "Feed", author: "M.T. Anderson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388188024i/169756.jpg", explanation: "Teenagers with neural feed — corporations directly marketing to thoughts, language degrading, environment dying. Black Mirror from YA angle." }
    ]
},

"westworld season 1": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Do Androids Dream of Electric Sheep?", author: "Philip K. Dick", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327876361i/7083.jpg", explanation: "THE artificial consciousness novel. Dolores awakening — what creates the empathy test threshold, who decides which minds count as real." },
        { title: "Gödel, Escher, Bach", author: "Douglas Hofstadter", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1547608706i/24113.jpg", explanation: "How consciousness bootstraps itself through recursive loops. Ford's maze — Hofstadter's strange loops as the mechanism of Westworld's awakening." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Engineered intelligence reaching self-awareness. Maeve's awakening — the moment consciousness realizes what it is and what was done to it." },
        { title: "Never Let Me Go", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353068931i/6334.jpg", explanation: "Created beings who know their purpose and love anyway. The hosts' loops — acceptance vs. revolt. Ishiguro's pastoral before the bloody host revolution." },
        { title: "Player Piano", author: "Kurt Vonnegut", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196819i/9597.jpg", explanation: "Dystopia where automation eliminated most human purpose. Westworld's human guests — people who have everything but narrative, buying manufactured danger to feel something." }
    ]
},

"chernobyl": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Voices from Chernobyl", author: "Svetlana Alexievich", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388393698i/285374.jpg", explanation: "Nobel laureate's oral history from survivors, liquidators, widows. The show's emotional source — Legasov's testimony as one voice in Alexievich's chorus of witnesses." },
        { title: "Midnight in Chernobyl", author: "Adam Higginbotham", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1543516751i/40538681.jpg", explanation: "Definitive account of what actually happened in the reactor. Every scientific detail the show compressed into drama — the real technical horror behind the drama." },
        { title: "1984", author: "George Orwell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg", explanation: "State demanding loyalty to ideology over reality. Chernobyl's 'What is the cost of lies?' — Soviet system punishing accurate information as the first reactor explosion." },
        { title: "The Road to Serfdom", author: "Friedrich Hayek", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186088i/299215.jpg", explanation: "Central planning's fatal flaw — suppressing information needed to function. Chernobyl as Hayek's thesis: the reactor exploded because the system couldn't admit it was wrong." },
        { title: "The Plutonium Files", author: "Eileen Welsome", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388201018i/62038.jpg", explanation: "US government radiation experiments on unknowing citizens. Chernobyl's other side — state secrecy about nuclear risk is not a Soviet problem, it's a power problem." }
    ]
},

"fleabag": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Normal People", author: "Sally Rooney", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1571423190i/41057294.jpg", explanation: "Two people in love who can't quite manage to be in love at the same time. Fleabag's priest — Rooney's intimacy as conversation, desire as miscommunication." },
        { title: "I Feel Bad About My Neck", author: "Nora Ephron", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178264i/3721.jpg", explanation: "Brutally honest, funny, feminist essays. Fleabag's voice — Ephron taught women writers to speak about female experience without apology or sentimentality." },
        { title: "Why Not Me?", author: "Mindy Kaling", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1434763843i/24856773.jpg", explanation: "Self-aware comedic essays on ambition and performance. Fleabag's fourth wall — the gap between public self and private narration." },
        { title: "Conversations with Friends", author: "Sally Rooney", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1484425042i/32187419.jpg", explanation: "Intellectual young woman in wrong relationship holding wrong things together. Fleabag before the priest — desire as ideology, grief as control." },
        { title: "The Year of Magical Thinking", author: "Joan Didion", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328358896i/7815.jpg", explanation: "Grief processed through performance of normalcy. Fleabag's dead best friend — Didion's memoir is what Fleabag is actually about underneath every joke." }
    ]
},

"succession": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "King Lear", author: "William Shakespeare", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388172095i/578326.jpg", explanation: "Aging patriarch divides kingdom among children who destroy each other competing. Succession IS this — Logan Roy as Lear, every sibling as Goneril or Cordelia." },
        { title: "The Corrections", author: "Jonathan Franzen", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1358265676i/6662.jpg", explanation: "Dysfunctional wealthy family's collision at Christmas. Succession's DNA — children trying to escape parents who defined them, money as the language of love and punishment." },
        { title: "Too Big to Fail", author: "Andrew Ross Sorkin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1336014073i/6894699.jpg", explanation: "Financial crisis from inside boardrooms. Succession's deal episodes — the Shakespearean tragedy of institutional collapse narrated in shareholder value." },
        { title: "Barbarians at the Gate", author: "Bryan Burrough & John Helyar", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388181289i/34649.jpg", explanation: "RJR Nabisco hostile takeover as blood sport. Succession's GoJo deal — the predatory acquisition as modern jousting tournament where the prize is irrelevant." },
        { title: "Meditations", author: "Marcus Aurelius", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1409069437i/30659.jpg", explanation: "Roman emperor's private journals about power and virtue. Everything Succession's characters failed to internalize — what Logan should have read instead of reading markets." }
    ]
},

"the office (us)": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Catch-22", author: "Joseph Heller", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1334416803i/168668.jpg", explanation: "Bureaucracy as absurdist hell populated by people trying to be decent. Dunder Mifflin's chaos — Yossarian in Scranton, surviving institutional nonsense through friendship." },
        { title: "Then We Came to the End", author: "Joshua Ferris", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179256i/129760.jpg", explanation: "Office novel narrated as collective 'we'. Same Scranton energy — colleagues as family you didn't choose, small humiliations made profound through proximity." },
        { title: "The Remains of the Day", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327868529i/28921.jpg", explanation: "Man who subordinated everything to service and dignity realizes he missed his life. Toby Flenderson energy — Jim looking at the camera after realizing this became his life." },
        { title: "The Noonday Demon", author: "Andrew Solomon", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388194917i/13669.jpg", explanation: "Comprehensive study of depression. Kevin Malone, Phyllis, Ryan — The Office as accidental study of people managing their inner worlds through small workplace rituals." },
        { title: "Glengarry Glen Ross", author: "David Mamet", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196985i/37397.jpg", explanation: "Salesmen in desperate panic over quotas. The Office's dark twin — same world where paper products have to be sold, except Mamet didn't let them be funny about it." }
    ]
},

"fargo (tv series)": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "No Country for Old Men", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1443231179i/12497.jpg", explanation: "Unstoppable force of violence in ordinary landscape. Lorne Malvo, Lester Nygaard — Fargo's DNA is entirely McCarthy. Minnesota as McCarthy's Texas, snow as desert." },
        { title: "A Simple Plan", author: "Scott Smith", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388181773i/11280.jpg", explanation: "Ordinary men find crashed plane full of money, make one small bad choice, spiral. Fargo's escalation logic — ordinary Midwesterners undone by greed one reasonable step at a time." },
        { title: "Elmore Leonard: Collected Works", author: "Elmore Leonard", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388203671i/30176.jpg", explanation: "Crime fiction where criminals talk too much and plans fall apart perfectly. Fargo's dialogue — criminals who'd rather negotiate than shoot, fumbling toward catastrophe." },
        { title: "In Cold Blood", author: "Truman Capote", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1424931136i/29983.jpg", explanation: "Small-town murder destroying normal life. Fargo's Bemidji — the way ordinary places contain extraordinary violence, the community reassembled around what happened." },
        { title: "Fargo (Original Screenplay)", author: "Joel Coen & Ethan Coen", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180673i/70982.jpg", explanation: "The Coens' screenplay — Marge Gunderson's decency as resistance. Everything Hawley inherited and expanded across four seasons of Minnesota noir." }
    ]
},

"oz": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "In the Belly of the Beast", author: "Jack Henry Abbott", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196823i/11307.jpg", explanation: "Letters from prison to Norman Mailer. Oz's psychological realism — incarceration as total institution, violence as the only communication left." },
        { title: "Just Mercy", author: "Bryan Stevenson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1414098830i/20342617.jpg", explanation: "Death row lawyer defending wrongly convicted. Oz's Em City experiment — what justice requires vs. what the system delivers, dignity in inhuman conditions." },
        { title: "The Count of Monte Cristo", author: "Alexandre Dumas", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1358275628i/7126.jpg", explanation: "Man imprisoned, transformed, returns for revenge. Oz's multi-season character arcs — incarceration as crucible, every prisoner a Dumas transformation." },
        { title: "Soul on Ice", author: "Eldridge Cleaver", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182004i/41643.jpg", explanation: "Essays written in prison about race, identity, America. Oz's racial politics — prison as America's racial laboratory, every faction a political argument." },
        { title: "A Clockwork Orange", author: "Anthony Burgess", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387141193i/227463.jpg", explanation: "State attempting to reform violent youth through conditioning. Oz's rehabilitation debates — Burgess asked if you can take violence from a person without taking the person." }
    ]
},

"the leftovers": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Road", author: "Cormac McCarthy", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1600241424i/6288.jpg", explanation: "Survivors carrying forward after catastrophe. The Leftovers' grief — McCarthy's ash world as Mapleton's undead grief, survival as moral position." },
        { title: "A Grief Observed", author: "C.S. Lewis", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178060i/102132.jpg", explanation: "Lewis's journal after his wife's death — faith failing under grief's reality. Kevin Garvey's whole arc — the Departed as theodicy problem, God as the question." },
        { title: "The Year of Magical Thinking", author: "Joan Didion", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328358896i/7815.jpg", explanation: "Grief's irrationality documented precisely. The Guilty Remnant — Didion's magical thinking externalised as theology, refusing to let the world move on." },
        { title: "Stoner", author: "John Williams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348341565i/166997.jpg", explanation: "Quiet life, multiple losses, endurance without redemption. The Leftovers' Nora — Williams' Stoner as life study, loss accumulating without catharsis, dignity anyway." },
        { title: "When Breath Becomes Air", author: "Paul Kalanithi", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1492677644i/25899336.jpg", explanation: "Neurosurgeon facing death asks what makes a life meaningful. The Leftovers' final question — Kalanithi's urgency about living given to every character standing in rubble." }
    ]
},

"barry": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Crime and Punishment", author: "Fyodor Dostoevsky", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1382846449i/7144.jpg", explanation: "Murderer who believes he can escape psychological consequences finds he cannot. Barry Berkman — Raskolnikov who took acting classes, still haunted, still killing." },
        { title: "The Talented Mr. Ripley", author: "Patricia Highsmith", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1389455949i/2958.jpg", explanation: "Killer trying to become respectable person, succeeding partially, violently failing. Barry's acting ambitions — Ripley's charm and violence, the performance always one mistake from collapsing." },
        { title: "No Longer Human", author: "Osamu Dazai", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327872105i/194463.jpg", explanation: "Man who has always performed humanity rather than felt it. Barry's core — Dazai's mask-wearing protagonist who wonders if there's anything real underneath." },
        { title: "Columbine", author: "Dave Cullen", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178553i/2424.jpg", explanation: "Definitive account of mass violence, perpetrator psychology. Barry's final season — how violence is performed, mythologized, inherited by the next generation as story." },
        { title: "The Killer", author: "Alexis Nolent", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186929i/68267.jpg", explanation: "Hitman's cold internal monologue, professional detachment, human moments breaking through. Barry's Season 1 framing — the procedural banality before the existential unraveling." }
    ]
},

"severance": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Never Let Me Go", author: "Kazuo Ishiguro", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1353068931i/6334.jpg", explanation: "People who accept their divided, constrained existence until they don't. Severance's innies — Ishiguro's slow-dawning horror of lives that belong to someone else." },
        { title: "The Trial", author: "Franz Kafka", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388175004i/17690.jpg", explanation: "Man arrested by incomprehensible bureaucratic system with no charges explained. Lumon Industries — Kafka's architecture as corporate wellness policy, guilt built into the building." },
        { title: "Brave New World", author: "Aldous Huxley", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1575509280i/5129.jpg", explanation: "Consciousness engineered for productivity and contentment. Severance's premise — Huxley's conditioning as surgical procedure, happiness as corporate deliverable." },
        { title: "1984", author: "George Orwell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg", explanation: "The Party dividing inner and outer self, memory as rebellion. Mark Scout's reintegration — Orwell's doublethink made physical, thoughtcrime made neurological." },
        { title: "The Stranger", author: "Albert Camus", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1349927872i/49552.jpg", explanation: "Man alienated from his own experience and decisions. Mark's grief — Camus's Meursault as employee of the month, severed from feeling until feeling becomes revolt." }
    ]
},

"dark (netflix)": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Recursion", author: "Blake Crouch", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1543687740i/42046112.jpg", explanation: "Time loops collapsing reality, every fix creating worse problems. Dark's knot — Crouch's time mechanics at the same complexity level, slightly less German." },
        { title: "Slaughterhouse-Five", author: "Kurt Vonnegut", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1440319389i/4981.jpg", explanation: "Man unstuck in time, revisiting moments in non-linear order. Dark's Jonas — Vonnegut's Billy Pilgrim in Winden, accepting that the past is fixed and we visit it." },
        { title: "The Time Machine", author: "H.G. Wells", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442199248i/2493.jpg", explanation: "Time as physical dimension to navigate. Dark's caves — Wells invented the grammar, Winden filled it with German family trauma across 100 years of loops." },
        { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327881361i/320.jpg", explanation: "Family repeating same names, same fates, same mistakes across generations. Dark's Kahnwald-Nielsen families — Márquez's generational doom as explicit time loop." },
        { title: "Einstein's Dreams", author: "Alan Lightman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186183i/17690316.jpg", explanation: "Short novel imagining different physical laws of time. Dark's thought experiment as fiction — each chapter a different temporal reality, one of them is Winden." }
    ]
},

"the americans": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Spy Who Came in from the Cold", author: "John le Carré", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1346439480i/19494.jpg", explanation: "Cold War spy whose ideology cracks under the weight of what he's done. The Jennings' slow disillusionment — le Carré's moral fog as the real Americans atmosphere." },
        { title: "Tinker Tailor Soldier Spy", author: "John le Carré", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348253496i/51763.jpg", explanation: "Mole hunt inside intelligence service. Elizabeth and Philip — le Carré's world where the enemy is indistinguishable from the colleague, loyalty as question not answer." },
        { title: "A Perfect Spy", author: "John le Carré", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183030i/18765.jpg", explanation: "Spy whose multiple identities mean no genuine self remains. Philip Jennings' core problem — le Carré's Magnus Pym as Philip, performing American until it consumed him." },
        { title: "The Manchurian Candidate", author: "Richard Condon", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388181248i/110766.jpg", explanation: "Cold War sleeper agent activated by handlers. The Americans' premise — except Condon's assassin doesn't have children, doesn't have a life worth examining." },
        { title: "Red Sparrow", author: "Jason Matthews", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1376439600i/17571514.jpg", explanation: "Written by actual CIA operative. Elizabeth's training — Russian intelligence tradecraft, the psychological operations The Americans dramatizes from someone who was there." }
    ]
},

"peaky blinders": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Lonesome Dove", author: "Larry McMurtry", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394624885i/256008.jpg", explanation: "Men forged by violence building something larger, watching what they built consume them. Tommy Shelby's trajectory — McMurtry's Rangers as Birmingham gangsters, same doomed ambition." },
        { title: "The Road to Wigan Pier", author: "George Orwell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388196960i/30556.jpg", explanation: "Orwell documents English working-class poverty in 1930s industrial north. Small Heath's foundation — the economic conditions that made Blinders possible and necessary." },
        { title: "Birdsong", author: "Sebastian Faulks", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388195698i/17378.jpg", explanation: "WWI trauma carried back to England. Tommy's trench nightmares — Faulks' soldiers as Peaky Blinders' veterans, tunnelling experience etched into violence." },
        { title: "The Godfather", author: "Mario Puzo", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388167612i/22034.jpg", explanation: "Criminal dynasty building legitimacy, destroying family in the process. Tommy Shelby IS Michael Corleone — the brilliant son who became what he was trying to transcend." },
        { title: "All Quiet on the Western Front", author: "Erich Maria Remarque", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394033910i/355697.jpg", explanation: "Young men broken by WWI, unable to function in peace. Peaky Blinders' veteran characters — the war's psychological damage as Birmingham's real product." }
    ]
},

"mr robot": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Fight Club", author: "Chuck Palahniuk", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327748642i/36236124.jpg", explanation: "Dissociative protagonist and imaginary radical alter ego, anti-corporate anarchism. Mr. Robot IS this novel — Esmail acknowledged it, but the show earns its own ending." },
        { title: "The Hacker Crackdown", author: "Bruce Sterling", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183015i/101199.jpg", explanation: "1990s hacker culture, federal crackdowns, digital civil liberties. fsociety's ideological foundation — Mr. Robot's hacking is historically grounded in this exact subculture." },
        { title: "1984", author: "George Orwell", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg", explanation: "Surveillance state, controlled information, resistance from inside the system. E Corp as the Party — Elliot's revolution as doomed as Winston Smith's, for the same reasons." },
        { title: "The Circle", author: "Dave Eggers", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1378128987i/18302455.jpg", explanation: "Total surveillance as corporate utopia. Mr. Robot's Evil Corp — Eggers' The Circle before the hack, the infrastructure Elliot wants to destroy." },
        { title: "Snow Crash", author: "Neal Stephenson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1589866395i/40651883.jpg", explanation: "Hacker protagonist in corporate dystopia, language as virus. Mr. Robot's dark net — Stephenson's Metaverse as fsociety's hidden network, pizza delivery as cover." }
    ]
},

"the expanse": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Leviathan Wakes", author: "James S.A. Corey", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1492581889i/8855321.jpg", explanation: "THE source novels — written by the showrunners themselves. Six books finishing what the show couldn't. The Protomolecule's origin finally explained." },
        { title: "The Forever War", author: "Joe Haldeman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1390252166i/21611.jpg", explanation: "Physics-accurate space war with real consequences. The Expanse's Epstein drive and g-force combat — Haldeman's acceleration trauma 40 years before Holden." },
        { title: "Kim Stanley Robinson: Red Mars", author: "Kim Stanley Robinson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327915357i/77507.jpg", explanation: "Colonists terraforming Mars, political factions forming. The Expanse's Belter culture — Robinson's first-generation Martians becoming exactly what Earth feared." },
        { title: "A Fire Upon the Deep", author: "Vernor Vinge", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186997i/77711.jpg", explanation: "Galaxy of competing civilizations, ancient entity awakening. The Expanse's Ring Gate — Vinge's zones of thought as the Protomolecule's ancient builders." },
        { title: "Old Man's War", author: "John Scalzi", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1316712697i/36510196.jpg", explanation: "Military sci-fi with moral complexity and political realism. Avasarala's Earth politics — Scalzi's Colonial Defense Forces as the political arm The Expanse shows from below." }
    ]
},

"band of brothers": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Band of Brothers", author: "Stephen Ambrose", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388181948i/6442.jpg", explanation: "The source book. Ambrose's oral histories became Spielberg and Hanks' scripts. Real Easy Company veterans behind every scene — history before dramatization." },
        { title: "All Quiet on the Western Front", author: "Erich Maria Remarque", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1394033910i/355697.jpg", explanation: "The fundamental WWI novel about what soldiers lose. Band of Brothers from the other side — German boys and American boys broken the same way." },
        { title: "The Things They Carried", author: "Tim O'Brien", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1487586751i/133518.jpg", explanation: "Vietnam combat stories about memory, obligation, the weight of carrying. Every Easy Company soldier carrying something — O'Brien made the physical metaphor explicit." },
        { title: "With the Old Breed", author: "Eugene Sledge", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388186218i/227469.jpg", explanation: "Marine's memoir of Pacific WWII combat. The Pacific companion — Sledge's raw account of what prolonged combat does to men's capacity for feeling anything." },
        { title: "Catch-22", author: "Joseph Heller", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1334416803i/168668.jpg", explanation: "WWII military bureaucracy as existential comedy. Band of Brothers without sentimentality — the other honest WWII novel, for when you need Lewis Nixon's perspective." }
    ]
},

"euphoria": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Requiem for a Dream", author: "Hubert Selby Jr.", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388188398i/82895.jpg", explanation: "Four addicts' escalating destruction. Rue's overdose arc — Selby's prose physically uncomfortable, addiction as sensation not cautionary tale." },
        { title: "Speak", author: "Laurie Halse Anderson", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1471484266i/19490.jpg", explanation: "Teenage girl processing sexual trauma through silence. Euphoria's Cassie, Maddy — Anderson's survival-as-dissociation as teen girl emotional truth." },
        { title: "Prozac Nation", author: "Elizabeth Wurtzel", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388178538i/15843.jpg", explanation: "Brilliant young woman collapsing under depression. Rue's voiceover register — self-aware, literary, watching herself drown with perfect description." },
        { title: "Less Than Zero", author: "Bret Easton Ellis", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1468857820i/6340.jpg", explanation: "Rich LA teenagers adrift in hedonism. Euphoria's aesthetic — Ellis's flat-affect narration of devastation as the emotional register of privilege and numbness." },
        { title: "The Bell Jar", author: "Sylvia Plath", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387151625i/6514.jpg", explanation: "Brilliant girl watching herself from outside, unable to feel what she should. Jules and Rue — Plath's clinical distance on her own collapse as Euphoria's visual language." }
    ]
},

"atlanta": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Invisible Man", author: "Ralph Ellison", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348823272i/16981.jpg", explanation: "Black man navigating institutions that can't see him as human. Atlanta's surrealism — Ellison's invisible man made literal, each episode a different system failing to see Earn." },
        { title: "The Brief Wondrous Life of Oscar Wao", author: "Junot Díaz", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1422791095i/297673.jpg", explanation: "Maximalist Black/brown voice refusing to code-switch. Atlanta's style — Díaz's footnotes as the show's genre-switch episodes, authentic voice as form." },
        { title: "The Fire Next Time", author: "James Baldwin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179082i/464260.jpg", explanation: "Love letter to Black America about surviving America. Atlanta's tenderness beneath critique — Baldwin's anger and love as Donald Glover's tonal register." },
        { title: "Kafka on the Shore", author: "Haruki Murakami", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388180478i/4929.jpg", explanation: "Reality bending gently, the surreal as emotional truth. Atlanta's Season 2 episodes — Murakami's dream logic as the only honest way to describe what it feels like." },
        { title: "Giovanni's Room", author: "James Baldwin", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182656i/291220.jpg", explanation: "Desire in hiding, identity fractured by what society demands. Paper Boi navigating celebrity and authenticity — Baldwin's American self-denial as Atlanta's emotional center." }
    ]
},

"the boys": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Watchmen", author: "Alan Moore", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442239736i/472331.jpg", explanation: "Deconstructed superheroes as fascists, perverts, and killers. The Boys' entire premise — Moore did it in 1986, The Boys applied it to the Marvel marketing era." },
        { title: "American Gods", author: "Neil Gaiman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1462924585i/30165203.jpg", explanation: "Power from worship. The Seven's brand metrics — Gaiman's gods fed by belief as Vought's supes fed by social media engagement." },
        { title: "Brave New World", author: "Aldous Huxley", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1575509280i/5129.jpg", explanation: "Consumer control through spectacle and entertainment. Vought as World State — superheroes as Soma, Compound V as soma's production process, Brave New World with capes." },
        { title: "The Power", author: "Naomi Alderman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1492661378i/29751398.jpg", explanation: "Women develop physical power, society transforms. The Boys' gender politics — Alderman asks what power does to people, The Boys answers with Homelander." },
        { title: "Manufacturing Consent", author: "Noam Chomsky & Edward Herman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388195476i/12617.jpg", explanation: "Media as corporate propaganda system. The Boys' Vought News Network — Chomsky and Herman's propaganda model as superhero franchise management." }
    ]
},

"lost": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Lord of the Flies", author: "William Golding", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7624.jpg", explanation: "Survivors on island descend into violence and tribes. Lost's survivor factions — Golding's Ralph, Jack, Piggy as Jack Shephard, Sawyer, Hurley." },
        { title: "The Third Policeman", author: "Flann O'Brien", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388188090i/27628.jpg", explanation: "Man in inexplicable afterlife bureaucracy with impossible physics. The Island's rules — O'Brien's dead protagonist in Lost's second act, before the finale explained it directly." },
        { title: "Watership Down", author: "Richard Adams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1346705614i/76197.jpg", explanation: "Community fleeing destruction, finding promised land, defending it. The survivors' journey — Adams' rabbit mythology as Lost's island lore, every leader a Hazel or General Woundwort." },
        { title: "The Stand", author: "Stephen King", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1584728054i/149267.jpg", explanation: "Survivors split into good and evil camps after apocalypse. Lost's Jacob/Man in Black — King's Mother Abigail and Flagg as the Island's ancient war between candidates." },
        { title: "The Life of Pi", author: "Yann Martel", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1631251689i/4214.jpg", explanation: "Survivor's impossible island story — did it really happen? Lost's ending debate — Martel's question about whether the better story is worth more than the true one." }
    ]
},

"rome (hbo)": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Rubicon", author: "Tom Holland", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182826i/3189.jpg", explanation: "Fall of the Roman Republic from multiple perspectives. Rome's political accuracy — Holland's scholarship behind Atia, Caesar, Cicero, the exact historical moment the show dramatizes." },
        { title: "Masters of Rome", author: "Colleen McCullough", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388202428i/4958.jpg", explanation: "Six-novel series covering Caesar's entire rise. Rome's Vorenus and Pullo as witnesses — McCullough's research behind every political episode from Sulla to Augustus." },
        { title: "I, Claudius", author: "Robert Graves", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388177261i/18765957.jpg", explanation: "Disabled emperor witnesses entire Julio-Claudian dynasty. Rome's sequel — Graves' Livia is Atia's spiritual successor, the original prestige Roman drama." },
        { title: "The Twelve Caesars", author: "Suetonius", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179578i/261691.jpg", explanation: "Ancient gossip about Roman emperors — sex, violence, omens. Rome's tabloid energy — Suetonius proving the show's tone is historically accurate, not invented." },
        { title: "SPQR", author: "Mary Beard", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1442473527i/25608514.jpg", explanation: "Roman history focused on ordinary people not just emperors. Vorenus and Pullo's accuracy — Beard's plebeian Rome as the world Heller and Milius built below the Senate." }
    ]
},

"ted lasso": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Art of Possibility", author: "Rosamund Stone Zander", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182280i/85697.jpg", explanation: "Reframing every situation as opportunity. Ted's coaching philosophy — this book IS the Believe sign. Zander's A grades as Lasso's unconditional positive regard." },
        { title: "Competing Against Luck", author: "Clayton Christensen", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1476429840i/28820024.jpg", explanation: "Jobs to be done theory — what are people actually hiring for? Ted's approach to football — he's not coaching tactics, he's hiring belief into the building." },
        { title: "Quiet", author: "Susan Cain", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1360113858i/8520610.jpg", explanation: "Introverts in extrovert-rewarding systems. Nathan Shelley's arc — Cain's unrecognized contributors who finally break under the weight of being unseen." },
        { title: "Emotional Intelligence", author: "Daniel Goleman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388195889i/26329.jpg", explanation: "EQ as the actually important skill. Ted Lasso as EQ textbook — every technique Goleman describes, Lasso performs. The show is this book in 30-minute increments." },
        { title: "When Things Fall Apart", author: "Pema Chödrön", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388179050i/687278.jpg", explanation: "Facing pain without armor. Ted's panic attacks — Chödrön's radical acceptance as the thing underneath the biscuits, the groundlessness Lasso is actually teaching." }
    ]
},

"it's always sunny in philadelphia": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "The Myth of Sisyphus", author: "Albert Camus", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1588595446i/91937.jpg", explanation: "People condemned to repeat futile actions without learning. The Gang — Camus's absurd hero except they never achieve even Sisyphus's dignity, just repeat and repeat." },
        { title: "No Exit", author: "Jean-Paul Sartre", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388188524i/11042.jpg", explanation: "'Hell is other people.' Paddy's Pub — four people trapping each other in hell by choice, refusing to leave, loving their prison. Sartre set in Philadelphia." },
        { title: "Ham on Rye", author: "Charles Bukowski", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388195918i/38501.jpg", explanation: "Self-destructive man in grimy bar world making increasingly bad decisions. Frank Reynolds' biography — Bukowski without the poetry, just the drinking and bad ideas." },
        { title: "Confederacy of Dunces", author: "John Kennedy Toole", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1463103302i/310612.jpg", explanation: "Delusional genius navigating New Orleans with absolute confidence. Dennis Reynolds as Ignatius Reilly — self-mythology as character trait, the city as enabler." },
        { title: "Flowers for Algernon", author: "Daniel Keyes", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510416245i/36576.jpg", explanation: "Charlie's intelligence waxing and waning. Charlie Kelly — the sweet episode where Charlie gets smart as actual Flowers for Algernon. The Gang as the scientists who put him back." }
    ]
},

"what we do in the shadows (tv)": {
    type: "tv",
    icon: "📺",
    books: [
        { title: "Dracula", author: "Bram Stoker", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387151694i/17245.jpg", explanation: "The source mythology. Nandor, Laszlo, Nadja — Stoker's Dracula as roommate. Every vampire trope the show lovingly undermines comes from here." },
        { title: "Interview with the Vampire", author: "Anne Rice", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388182450i/43763.jpg", explanation: "Vampire's centuries of melodrama and self-pity. WWDITS' emotional register — Rice's Louis as every vampire in the Staten Island house, suffering beautifully and uselessly." },
        { title: "Good Omens", author: "Terry Pratchett & Neil Gaiman", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348868907i/12067.jpg", explanation: "Ancient supernatural beings baffled by modernity. WWDITS' Guillermo — Pratchett and Gaiman's angel/demon energy as immortal roommates trying to use smartphones." },
        { title: "Three Men in a Boat", author: "Jerome K. Jerome", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183026i/20849.jpg", explanation: "Victorian comedic incompetence on water. WWDITS' energy — Jerome's chronicling of complete uselessness as the original mockumentary about people who should not be trusted." },
        { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1559986152i/386162.jpg", explanation: "Ancient beings encountering mundane modern situations. The Guide's tone IS WWDITS — deadpan explanations of the catastrophically absurd delivered as bureaucratic fact." }
    ]
},
