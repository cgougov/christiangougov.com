/* ---------------------------------------------------------------
   data/site.js

   Shared site configuration. Load this before page-specific data.
   --------------------------------------------------------------- */

window.SITE = window.SITE || {};

/* The seven lakes, highest to lowest.
   live: false keeps the lake in the painting but not clickable. */
window.SITE.LAKES = {
  salzata:     { use: "journal",    url: "https://docs.google.com/", live: true  },
  okoto:       { use: "reading",    url: "https://docs.google.com/", live: true  },
  babreka:     { use: "marginalia", url: "https://docs.google.com/", live: true  },
  bliznaka:    { use: "meet",       url: "",                         live: false },
  trilistnika: { use: "writing",    url: "",                         live: false },
  ribnoto:     { use: "building",   url: "",                         live: false },
  dolnoto:     { use: "contact",    url: "mailto:cg5336@princeton.edu", live: true }
};
