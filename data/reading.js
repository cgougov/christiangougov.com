/* ---------------------------------------------------------------
   data/reading.js

   status: "reading" | "read" | "want"
   rating: out of 10, omit for anything not finished
   essay:  optional. Links a book to a piece on the Work shelf.
   --------------------------------------------------------------- */

window.SITE = window.SITE || {};

window.SITE.READING = [

  /* ---- currently reading ---- */
  {
    title: "Confessions",
    author: "Augustine",
    status: "reading",
    note: "Started July 2026."
  },

  /* ---- read, most recent first ---- */
  {
    title: "Master and Man",
    author: "Leo Tolstoy",
    status: "read",
    rating: 9,
    note: "The whole of late Tolstoy in thirty pages: a selfish man caught in a blizzard decides, almost too late to matter, to be good, and it matters."
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 9,
    note: "He builds an airtight argument that some men are permitted to kill and then spends five hundred pages watching his own body refuse to believe it."
  },
  {
    title: "The Dream of a Ridiculous Man",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 8.8,
    note: "A man certain that nothing matters dreams a perfect world he corrupts simply by entering it, and wakes convinced that active love could still redeem everything."
  },
  {
    title: "The Stranger",
    author: "Albert Camus",
    status: "read",
    rating: 8.5,
    note: "The famous coldness took me a second reading to stop fighting, and once I did I understood he is condemned less for the killing than for refusing to fake the grief everyone expects."
  },
  {
    title: "Memoirs from the House of the Dead",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 8.5,
    note: "He turned his four years in a Siberian prison camp into something closer to patient anthropology than complaint, and you can feel him assembling the ideas about suffering the later novels are built on."
  },
  {
    title: "The Overcoat",
    author: "Nikolai Gogol",
    status: "read",
    rating: 8,
    note: "A downtrodden clerk is briefly made whole by a new coat and destroyed by its loss, and the whole tradition of Russian sympathy for the small man seems to start right here."
  },
  {
    title: "The Little Tragedies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 8,
    note: "Pushkin can take a passion as large as greed or envy and exhaust it inside a single scene, which is far harder than the ease of it makes it look."
  },
  {
    title: "Poor Liza",
    author: "Nikolai Karamzin",
    status: "read",
    rating: 8,
    note: "The doomed romance matters less than what surrounds it, since Karamzin is really writing about how people color the world to match their feelings and then reach for God or love to explain what they cannot account for.",
    essay: "writing.html"
  },
  {
    title: "Dr. Jekyll and Mr. Hyde",
    author: "Robert Louis Stevenson",
    status: "read",
    rating: 7.8,
    note: "Everyone already knows the twist, which is exactly why the book is better than its reputation, because it is really about how much a respectable man enjoys the license to stop being one."
  },
  {
    title: "Nevsky Prospekt, The Nose, Diary of a Madman",
    author: "Nikolai Gogol",
    status: "read",
    rating: 7.5,
    note: "A man's nose detaches and outranks him, and Gogol makes the whole absurdity feel like nothing stranger than ordinary Petersburg bureaucracy."
  },
  {
    title: "Netochka Nezvanova",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7.5,
    note: "The novel breaks off mid-sentence where the police arrested its author, and even in that fragment you can see the whole later Dostoevsky forming in the childhood wounds and dependencies."
  },
  {
    title: "Notes from Underground",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7.4,
    note: "The narrator argues against his own interests purely to prove that he is free, and makes himself wretched winning an argument that nobody was having."
  },
  {
    title: "The Double",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7,
    note: "The idea of being quietly replaced by a smoother, crueler version of yourself is sharper than the early Gogol-imitating execution that carries it here."
  },
  {
    title: "Eugene Onegin",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "The verse is supposed to be untranslatable and I read it anyway, and Onegin wanting Tatyana only once she is safely unavailable is the most honest thing in him."
  },
  {
    title: "The Captain's Daughter",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "A single early act of kindness quietly pays for itself across an entire peasant rebellion, which is Pushkin's cleanest case that honor is practical rather than merely noble."
  },
  {
    title: "Tales of Belkin",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "Pushkin sets up every genre expectation and then declines, with a straight face, to pay any of them off, and the stories are much slyer than their plainness lets on."
  },
  {
    title: "The Gypsies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 6.7,
    note: "A man flees civilization for a freer life and carries its ugliest instinct, jealousy, along with him, which the poem understands even when its hero does not."
  },
  {
    title: "Heart of Darkness",
    author: "Joseph Conrad",
    status: "read",
    rating: 6.5,
    note: "The prose withholds so relentlessly that it nearly withholds meaning itself, and I suspect it is admired more than it is enjoyed by most people who say otherwise."
  },
  {
    title: "A Hero of Our Time",
    author: "Mikhail Lermontov",
    status: "read",
    rating: 6.5,
    note: "This is the original charming, self-aware, destructive officer that every later version is quietly copying, and I want to reread it more carefully before I fully trust my own rating."
  },
  {
    title: "Boris Godunov",
    author: "Alexander Pushkin",
    status: "read",
    rating: 6.5,
    note: "Shakespeare rewritten in Russian, with guilt sitting uneasily on the throne, and it lives more as an ambition than as a play you actually want to sit through."
  },
  {
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    status: "read",
    rating: 7.5,
    note: "Jane's refusal to compromise herself is genuinely bracing even when it costs her everything, and it survives the creaky Gothic contraptions Bronte keeps building around it."
  },

  /* ---- want to read ---- */
  {
    title: "Mere Christianity",
    author: "C. S. Lewis",
    status: "want"
  }

];
