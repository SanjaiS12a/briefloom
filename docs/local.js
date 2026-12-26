const stopWords = new Set('a an and are as at be by for from in is it of on or that the this to was were will with'.split(' '));

function words(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => w.length > 2 && !stopWords.has(w));
}

export function localBrief(text, count = 3) {
  if (!Number.isInteger(count) || count < 1 || count > 20) throw new Error('Count must be between 1 and 20.');
  const sentences = text.trim().match(/[^.!?\n]+(?:[.!?]+|(?=\n|$))/g)?.map(s => s.trim()).filter(Boolean) || [];
  if (!sentences.length) throw new Error('Input must contain text.');
  const frequencies = new Map();
  for (const word of words(text)) frequencies.set(word, (frequencies.get(word) || 0) + 1);
  return sentences.map((sentence, index) => {
    const tokens = words(sentence);
    const score = tokens.reduce((sum, word) => sum + frequencies.get(word), 0) / Math.sqrt(tokens.length || 1);
    return { sentence, index, score };
  }).sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count).sort((a, b) => a.index - b.index).map(item => item.sentence);
}
