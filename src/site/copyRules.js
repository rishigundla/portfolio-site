// Copy rules for prose on the site: no em or en dashes, no semicolons,
// no hyphen between two words, and no contractions.
const CONTRACTION_WORDS = [
  "i'm", "i've", "i'd", "i'll",
  "you're", "you've", "you'll",
  "we're", "we've", "we'll",
  "they're", "they've",
  "it's", "that's", "there's", "what's", "here's", "let's", "who's",
]

export function findCopyViolations(text) {
  const found = []
  if (text.includes('—')) found.push('em dash')
  if (text.includes('–')) found.push('en dash')
  if (text.includes(';')) found.push('semicolon')
  for (const m of text.matchAll(/\b[A-Za-z]+-[A-Za-z]+\b/g)) {
    found.push(`hyphenated words: ${m[0]}`)
  }
  for (const m of text.matchAll(/\b[A-Za-z]+['’][A-Za-z]+\b/g)) {
    const word = m[0]
    const plain = word.toLowerCase().replace('’', "'")
    if (plain.endsWith("n't") || CONTRACTION_WORDS.includes(plain)) {
      found.push(`contraction: ${word}`)
    }
  }
  return found
}
