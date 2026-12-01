// Word filter for public text (product wishes): insults, sexual terms, slurs.
// Text is normalised first, so "D1ld0", "d.i.l.d.o" and "fiiiick" are caught too.
// Only runs of three or more letters are collapsed, so "Nutella" stays "nutella".
//
// Three lists, from strict to careful, to avoid blocking real products:
//   ANYWHERE    – long, unambiguous stems; found even inside other words and
//                 across spaces ("dildos", "d i l d o").
//   WORD_START  – a word that starts with it ("ficken", "neger…").
//   WORD        – only the whole word, optionally with a German/English ending
//                 ("arsch", but not "Barsch"; "anal", but not "Analog").
// Not listed on purpose: "dick" (German: Dickmann's), "crack" (Cracker), "pic" (in links).
// Add new words in lower case, umlauts as ae/oe/ue/ss.

const ANYWHERE = [
  // sexual
  'dildo', 'vibrator', 'porno', 'titten', 'pimmel', 'fotze', 'sperma', 'blowjob', 'pussy', 'penis', 'vagina',
  'masturb', 'onanier', 'fuck', 'motherf',
  // insults (German)
  'arschloch', 'hurensohn', 'wichser', 'wixer', 'schlampe', 'nutte', 'missgeburt', 'vollidiot', 'schwuchtel',
  'drecksau', 'mistgeburt', 'bastard', 'arschgeige', 'spacko',
  // insults (Turkish)
  'orospu', 'siktir', 'sikeyim', 'yarrak', 'aminakoy', 'aminakoi', 'pezevenk', 'kahpe',
  // slurs, Nazi
  'nigger', 'nigga', 'kanake', 'hitler', 'siegheil', 'heilhitler',
  // English
  'bitch', 'whore', 'faggot', 'cunt',
  // adult websites (for links)
  'pornhub', 'xhamster', 'xvideos', 'xnxx', 'onlyfans', 'youporn', 'redtube',
];

const WORD_START = ['fick', 'neger', 'scheis', 'wichs', 'wix', 'spast', 'schwanzlutsch', 'nazi', 'mongo'];

const WORD = [
  'sex', 'sexy', 'anal', 'arsch', 'hure', 'huren', 'muschi', 'moese', 'schwanz', 'kacke', 'pisse', 'idiot', 'behindert',
  'penner', 'opfer', 'amk', 'sik', 'ibne', 'gavat', 'yarak', 'shit', 'cock', 'tits', 'slut', 'cum', 'porn',
  'nackt', 'nude', 'nudes', 'kokain', 'koks', 'heroin', 'meth', 'kiffen',
];

const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '!': 'i', '€': 'e' };
const UMLAUTS = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };

/** Lower case, umlauts, leetspeak, accents gone, letter runs (3+) collapsed; words kept apart by single spaces. */
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[äöüß]/g, (char) => UMLAUTS[char])
    .replace(/[0-9@$!€]/g, (char) => LEET[char] ?? char)
    .normalize('NFKD')
    .replace(/[^a-z]+/g, ' ')
    .replace(/([a-z])\1{2,}/g, '$1')
    .trim();
}

const prepared = (words) => [...new Set(words.map(normalize))];
const anywhere = prepared(ANYWHERE);
const wordStart = new RegExp(`\\b(${prepared(WORD_START).join('|')})`);
const wholeWord = new RegExp(`\\b(${prepared(WORD).join('|')})(s|e|en|er|n)?\\b`);

/** True if the text contains a blocked word. */
export function containsProfanity(text) {
  if (!text) return false;
  const words = normalize(text);
  const squashed = words.replace(/ /g, '');
  return anywhere.some((stem) => squashed.includes(stem)) || wordStart.test(words) || wholeWord.test(words);
}
