/* A legal page's text. In a section body, a string is a paragraph and an array is a list. */
export type LegalSection = { title: string; body: (string | string[])[] };
export type LegalDoc = { title: string; word: string; updated: string; intro: string; draft?: boolean; sections: LegalSection[] };
