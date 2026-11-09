import { fetchReviews } from "@/lib/api-reviews";
import { ReviewsCarousel } from "./ReviewsCarousel";

export async function ReviewsSection() {
  const reviews = await fetchReviews();

  if (reviews.length === 0) {
    return null; // Если нет отзывов — блок вообще не показывается
  }

  return <ReviewsCarousel reviews={reviews} />;
}