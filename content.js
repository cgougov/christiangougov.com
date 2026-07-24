/* ---------------------------------------------------------------
   content.js

   Everything you update regularly lives here.
   Header text lives in index.html, since it changes rarely.
   --------------------------------------------------------------- */

window.SITE = {

  /* The newest thing you have added. type is "quote" or "book". */
  LATEST_DROP: {
    type: "quote",
    text: "Man is a mystery. It must be unravelled.",
    source: "Dostoevsky, letter to his brother, 1839",
    date: "2026-07-21"
  },

  /* The seven lakes, highest to lowest.
     live: false keeps the lake in the painting but not clickable. */
  LAKES: {
    salzata:     { use: "journal",    url: "https://docs.google.com/", live: true  },
    okoto:       { use: "reading",    url: "https://docs.google.com/", live: true  },
    babreka:     { use: "marginalia", url: "https://docs.google.com/", live: true  },
    bliznaka:    { use: "meet",       url: "",                         live: false },
    trilistnika: { use: "writing",    url: "",                         live: false },
    ribnoto:     { use: "building",   url: "",                         live: false },
    dolnoto:     { use: "contact",    url: "mailto:cg5336@princeton.edu", live: true  }
  },

  /* Complete works, newest first. Shown on work.html.

     Export the piece as a PDF, drop it in the work/ folder, then add it
     here. Putting the file in the folder is not enough on its own, since
     a static page cannot see what is in a directory.

     Every field earns its place:
       title  the real title, not the filename
       blurb  one sentence, and make it a claim rather than a summary
       kind   Memo, Analysis, Essay
       date   YYYY-MM
       file   path to the PDF, lowercase and hyphenated

     Page one renders as the preview automatically. Delete this example. */
  WORKS: [
    {
      title: "Example: a competitive read on GP-led secondaries",
      blurb: "Where the pricing assumptions break once you are on the buyer's side.",
      kind: "Memo",
      date: "2026-06",
      file: "work/gp-led-secondaries.pdf"
    }
  ]
};
