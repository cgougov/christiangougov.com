/* ---------------------------------------------------------------
   data/site.js

   Shared site configuration. Load this before page-specific data.
   --------------------------------------------------------------- */

window.SITE = window.SITE || {};

/* The seven lakes, highest to lowest.
   live: false keeps the lake in the painting but not clickable. */
window.SITE.LAKES = {
  salzata:     {
    use: "building",
    url: "https://github.com/cgougov",
    target: "_blank",
    live: true
  },
  okoto:       { use: "writing",    url: "writing.html", live: true },
  babreka:     { use: "reading",    url: "reading.html", live: true },
  bliznaka:    { use: "marginalia", url: "marginalia.html", live: true },
  trilistnika: { use: "about",      url: "about.html", live: true },
  ribnoto:     {
    use: "meet",
    url: "https://calendly.com/cg5336-princeton/30min",
    target: "_blank",
    live: true
  },
  dolnoto:     {
    use: "contact",
    action: "copy",
    value: "cg5336@princeton.edu",
    live: true
  }
};
