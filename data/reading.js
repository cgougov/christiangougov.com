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
    note: "A selfish man caught in a blizzard decides to be good, and Tolstoy makes those thirty pages as beautiful as anything he wrote at length."
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 9,
    note: "Raskolnikov builds an airtight argument that some men are permitted to kill and then spends five hundred pages watching his own body refuse to believe it."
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
    note: "My first real exposure to absurdism, and the unsettling thing is how much of Meursault people tend to recognize in themselves."
  },
  {
    title: "Memoirs from the House of the Dead",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 8.5,
    note: "Drawn from his own four years in a Siberian camp, and what stayed with me is how the prisoners found pride in their labor, how building something kept them human."
  },
  {
    title: "The Overcoat",
    author: "Nikolai Gogol",
    status: "read",
    rating: 8,
    note: "A deeply sad story that somehow keeps making you laugh, and only afterward do you feel strange about having laughed."
  },
  {
    title: "The Little Tragedies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 8,
    note: "Pushkin can take a passion as large as greed or envy and exhaust it inside a single scene."
  },
  {
    title: "Poor Liza",
    author: "Nikolai Karamzin",
    status: "read",
    rating: 8,
    note: "Karamzin is really writing about how people color the world to match their feelings and then reach for God or love to explain what they cannot account for.",
    essay: "writing.html"
  },
  {
    title: "Dr. Jekyll and Mr. Hyde",
    author: "Robert Louis Stevenson",
    status: "read",
    rating: 7.8,
    note: "The horror isn't that a good man is infected by evil, it's that a respectable one discovers how much he enjoys permission to stop being good."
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
    note: "An early, unfinished novel, but the intensity of the child's attachments, obsessive and a little frightening, is already unmistakably Dostoevskian."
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
    note: "The absurdity almost plays as comedy until you realize you're watching a man's mind come apart."
  },
  {
    title: "Eugene Onegin",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "Onegin wanting Tatyana only once she is safely unavailable is the most honest thing in him."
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
    note: "My favorite was The Shot, a story about a revenge held in reserve for years, and an ending that pays off every page of the wait."
  },
  {
    title: "The Gypsies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 6.7,
    note: "A man flees civilization for a freer life and carries its ugliest instinct, jealousy, along with him."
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
    note: "Jane's refusal to compromise herself is genuinely bracing even when it costs her everything, and it survives the creaky Gothic contraptions Brontë keeps building around it."
  },

  /* ---- want to read ---- */
  {
    title: "Mere Christianity",
    author: "C. S. Lewis",
    status: "want"
  }

];
