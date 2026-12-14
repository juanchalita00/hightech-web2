import { ReviewStars } from "@/components/ReviewStars";
import { googleProfile } from "@/lib/public-facts";
import { getReviewExcerpts, type ReviewExcerpt } from "@/lib/review-excerpts";
import { truth } from "@/lib/truth";

const profileUrl = truth.contact.social.googleMaps;

/** Reseñas cortas (1 o 2 frases), recortes literales de content/google-reviews.json. */
function ReviewCard({ review }: { review: ReviewExcerpt }) {
  return (
    <article className="google-review-card">
      <header>
        <strong>{review.author}</strong>
        {typeof review.rating === "number" ? <ReviewStars rating={review.rating} /> : null}
      </header>
      <blockquote><p>{review.excerpt}</p></blockquote>
      <footer>
        <span>Reseña de Google</span>
        <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">Ver en Google</a>
      </footer>
    </article>
  );
}

export function GoogleReviews() {
  const reviews = getReviewExcerpts();
  return (
    <section className="section section-alt google-reviews" id="resenas-google" aria-labelledby="resenas-google-titulo">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">Opiniones en Google</p>
            <h2 id="resenas-google-titulo"><span className="google-review-headline-stars" role="img" aria-label="5 de 5 estrellas">★★★★★</span> +{googleProfile.count} reseñas en Google</h2>
          </div>
          <p>Opiniones públicas del perfil de Google, en corto. Cada una lleva el enlace para leerla completa.</p>
        </div>
        {reviews.length ? (
          <div className="google-review-grid">
            {reviews.map((review) => <ReviewCard key={review.author} review={review} />)}
          </div>
        ) : null}
        <div className="google-reviews-actions">
          <a className="button button-primary" href={profileUrl} target="_blank" rel="noopener noreferrer">Ver más opiniones en Google</a>
        </div>
      </div>
    </section>
  );
}
