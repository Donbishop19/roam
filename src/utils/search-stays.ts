import { stays, type Stay } from "@/data/stays";

const ignoredWords = new Set([
  "a",
  "an",
  "and",
  "at",
  "below",
  "for",
  "in",
  "less",
  "near",
  "night",
  "nightly",
  "of",
  "on",
  "or",
  "per",
  "stay",
  "than",
  "the",
  "to",
  "under",
  "up",
  "with",
]);

function normalizeWord(word: string) {
  if (word === "california") {
    return "ca";
  }
  if (word.length > 4 && word.endsWith("ies")) {
    return `${word.slice(0, -3)}y`;
  }
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) {
    return word.slice(0, -1);
  }
  return word;
}

function getWords(value: string) {
  return (value.toLowerCase().match(/[a-z]+/g) ?? [])
    .map(normalizeWord)
    .filter((word) => !ignoredWords.has(word));
}

function getNightlyLimit(query: string) {
  const match = query.match(
    /\b(?:under|below|less than|up to|max(?:imum)?)\s*\$?\s*(\d{2,5})\b/i,
  );
  return match ? Number(match[1]) : undefined;
}

function getStayWords(stay: Stay) {
  return new Set(
    getWords(
      [
        stay.title,
        stay.location,
        stay.category,
        ...stay.amenities,
        ...stay.tags,
      ].join(" "),
    ),
  );
}

export function searchStays(query: string) {
  const nightlyLimit = getNightlyLimit(query);
  const words = getWords(query);

  return stays.filter((stay) => {
    if (nightlyLimit !== undefined && stay.nightlyPrice > nightlyLimit) {
      return false;
    }

    const stayWords = getStayWords(stay);
    return words.every((word) => stayWords.has(word));
  });
}
