/* ---------------------------------------------------------------
   data/reading.js

   status: "reading" | "read" | "want"
   rating: out of 10, omit for anything not finished
   essay:  optional. Links a book to a piece on the Writing shelf.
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
    note: "A landowner and his servant are lost in a blizzard. One of them decides, very late, to be good."
  },
  {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 9,
    note: "A student murders a pawnbroker to prove he stands outside moral law, then cannot live inside the proof."
  },
  {
    title: "The Dream of a Ridiculous Man",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 8.8,
    note: "A suicidal man dreams a perfect world, corrupts it simply by arriving, and wakes believing love could redeem it."
  },
  {
    title: "The Stranger",
    author: "Albert Camus",
    status: "read",
    rating: 8.5,
    note: "Condemned less for the killing than for refusing to perform grief at his mother's funeral."
  },
  {
    title: "Memoirs from the House of the Dead",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 8.5,
    note: "Four years in a Siberian camp, observed rather than protested. The source of everything he later believed about suffering."
  },
  {
    title: "The Overcoat",
    author: "Nikolai Gogol",
    status: "read",
    rating: 8,
    note: "A clerk saves for a coat, is briefly dignified by it, loses it, dies, and comes back to take other people's."
  },
  {
    title: "The Little Tragedies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 8,
    note: "Four verse dramas, one consuming passion each: greed, envy, lust, and defiance in the face of plague."
  },
  {
    title: "Poor Liza",
    author: "Nikolai Karamzin",
    status: "read",
    rating: 8,
    note: "A peasant girl is abandoned by a nobleman and drowns herself. The book that made Russian feeling legitimate.",
    essay: "writing.html"
  },
  {
    title: "Dr. Jekyll and Mr. Hyde",
    author: "Robert Louis Stevenson",
    status: "read",
    rating: 7.8,
    note: "A doctor separates his virtuous self from his monstrous one and loses the ability to choose between them."
  },
  {
    title: "Nevsky Prospekt, The Nose, Diary of a Madman",
    author: "Nikolai Gogol",
    status: "read",
    rating: 7.5,
    note: "A nose achieves higher rank than its owner. The grotesque used as a method for describing a city."
  },
  {
    title: "Netochka Nezvanova",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7.5,
    note: "An unfinished novel about a girl raised by a delusional stepfather, cut off by the author's arrest."
  },
  {
    title: "Notes from Underground",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7.4,
    note: "A spiteful monologue against the premise that people act in their own interest. Often called the first existentialist novel."
  },
  {
    title: "The Double",
    author: "Fyodor Dostoevsky",
    status: "read",
    rating: 7,
    note: "A timid clerk meets his exact copy, socially fluent and ruthless, and is quietly displaced by him."
  },
  {
    title: "Eugene Onegin",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "A dandy refuses a woman's love, kills his friend in a duel, and wants her once she is unavailable."
  },
  {
    title: "The Captain's Daughter",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "A young officer survives a peasant rebellion on the strength of a single earlier kindness."
  },
  {
    title: "Tales of Belkin",
    author: "Alexander Pushkin",
    status: "read",
    rating: 7,
    note: "Deceptively plain stories that set up genre expectations and then decline to pay them off."
  },
  {
    title: "The Gypsies",
    author: "Alexander Pushkin",
    status: "read",
    rating: 6.7,
    note: "A man flees civilisation for a freer life, then murders out of jealousy and is expelled for it."
  },
  {
    title: "Heart of Darkness",
    author: "Joseph Conrad",
    status: "read",
    rating: 6.5,
    note: "Upriver to retrieve a man who has made himself a god. Deliberately unresolved about what the horror is."
  },
  {
    title: "A Hero of Our Time",
    author: "Mikhail Lermontov",
    status: "read",
    rating: 6.5,
    note: "Linked novellas assembling a charming, destructive officer who sees his own emptiness perfectly clearly. Worth rereading more carefully."
  },
  {
    title: "Boris Godunov",
    author: "Alexander Pushkin",
    status: "read",
    rating: 6.5,
    note: "A tsar haunted by a child's murder faces a pretender claiming to be that child."
  },
  {
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    status: "read",
    rating: 6,
    note: "A governess refuses to compromise her integrity for love, Gothic secret in the attic notwithstanding."
  },

  /* ---- want to read ---- */
  {
    title: "Mere Christianity",
    author: "C. S. Lewis",
    status: "want"
  }

];
