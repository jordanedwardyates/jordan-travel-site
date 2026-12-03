/**
 * Serialise structured data for a <script type="application/ld+json"> tag.
 *
 * JSON.stringify alone isn't safe inside a script element: a "</script>" (or
 * "<!--") in any string would close the tag early. Escaping "<" keeps the JSON
 * valid and the markup intact — matters for strings that come from the
 * database (journey titles, notes) rather than from source code.
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
