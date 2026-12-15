import type { ReviewType } from '../../types/review';
import Review from '../review/review';
import { MAX_REVIEWS } from '../../const';

type ReviewListProps = {
  reviews: ReviewType[];
};

function ReviewList({reviews}: ReviewListProps): JSX.Element {
  const sortedReviews = [...reviews]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, MAX_REVIEWS);

  return(
    <>
      <h2 className="reviews__title">
        Reviews &middot; <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {sortedReviews.map((review) => (<Review key={review.id} review={review} />))}
      </ul>
    </>
  );
}

export default ReviewList;
