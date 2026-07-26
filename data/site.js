/* ---------------------------------------------------------------
   data/site.js

   Shared site configuration. Load this before page-specific data.
   --------------------------------------------------------------- */

window.SITE = window.SITE || {};

/* The seven lakes, highest to lowest.
   live: false keeps the lake in the painting but not clickable. */
window.SITE.LAKES = {
  salzata:     { use: "journal",    url: "", live: false },
  okoto:       { use: "reading",    url: "reading.html", live: true },
  babreka:     { use: "marginalia", url: "marginalia.html", live: true },
  bliznaka:    {
    use: "meet",
    url: "https://calendly.com/cg5336-princeton/30min",
    target: "_blank",
    live: true
  },
  trilistnika: { use: "poetry",     url: "",                         live: false },
  ribnoto:     { use: "building",   url: "",                         live: false },
  dolnoto:     {
    use: "contact",
    action: "copy",
    value: "cg5336@princeton.edu",
    live: true
  }
};
