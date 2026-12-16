import Reviews from './Main/Component/Reviews/Reviews'; 
import './ReviewsPage.css';

function ReviewsPage() {
    return (
        <div className="reviews-page">
            <div className="wrap">
                <h1 className="page-title">Отзывы о нашей работе</h1>
            </div>
            
           
            <Reviews />
        </div>
    );
}

export default ReviewsPage;