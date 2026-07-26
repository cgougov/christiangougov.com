/* ---------------------------------------------------------------
   data/marginalia.js

   Newest first. Element zero is what the homepage shows as
   "Последната капка". Add a new quote at the top and the homepage
   updates itself — do not maintain a separate "latest" anywhere.

   For the Camus line: replace the text with the exact wording from
   your own copy, and add the translator to the source. A quote
   should match a real edition.
   --------------------------------------------------------------- */

window.SITE = window.SITE || {};

window.SITE.MARGINALIA = [
  {
    text: "Only to live, to live and live! Life, whatever it may be!",
    source: "Dostoevsky, Crime and Punishment"
  },
  {
    text: "Man is a mystery. It must be unravelled, and if you spend your whole life unravelling it, do not say you have wasted time.",
    source: "Dostoevsky, letter to his brother, 1839"
  },
  {
    text: "I had only to wish that there be a large crowd of spectators the day of my execution and that they greet me with cries of hate.",
    source: "Camus, The Stranger"
  },
  {
    text: "He always felt himself dependent on the Chief Master, who had sent him into this life, and he knew that when dying he would still be in that Master's power and would not be ill-used by Him.",
    source: "Tolstoy, Master and Man, trans. Maude"
  },
  {
    text: "Който копае гроб другиму, сам пада в него.",
    source: "He who digs a grave for another falls into it himself. Bulgarian proverb"
  },
  {
    text: "Никой не те е питал какъв номер гащи носиш.",
    source: "Nobody asked what size underwear you wear. My mother"
  }
  ,
  {
    text: "It's about making sure you're passionate about where you start, and then where you go? You have no idea.",
    source: "Travis Kalanick, recent interview with Ben Horowitz"
  }
];
