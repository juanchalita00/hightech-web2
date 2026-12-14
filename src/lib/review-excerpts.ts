import { getGoogleReviews, type GoogleReview } from "@/lib/google-reviews";

/**
 * Recortes literales (1 o 2 frases) de content/google-reviews.json. No se cambian palabras; si se corta, se usa «…».
 * Fuera: Christian Chávez (decía «la mejor opción», brief 13 dic 2026) y Michael Richards (grados sin método).
 */
export const reviewExcerpts: Record<string, string> = {
  "Valeria Garnica": "Me gustó mucho el servicio, me pareció muy buena la asesoría… …bajó el calor de la habitación y no modifico la vista.",
  "Miguel Tiongson": "Excelente asesoría, atención y servicio. Muy buena calidad de trabajo.",
  "Marivi AC": "Excelente, servicio, todos muy atentos y puntuales.",
};

export type ReviewExcerpt = GoogleReview & { excerpt: string };

export function getReviewExcerpts(authors: readonly string[] = Object.keys(reviewExcerpts)): ReviewExcerpt[] {
  const all = getGoogleReviews();
  return authors.map((author) => {
    const found = all.find((r) => r.author === author);
    const excerpt = reviewExcerpts[author];
    if (!found || !excerpt) throw new Error(`Falta la reseña de ${author} en content/google-reviews.json o su recorte.`);
    return { ...found, excerpt };
  });
}

export function reviewDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
