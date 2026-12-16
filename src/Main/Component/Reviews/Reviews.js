import { useState } from 'react';
import './Reviews.css';

function Reviews() {
    const reviewsData = [
        { text: 'Всё устроило. Сделали колодец на 8 колец, ничего не навязывали. Результатом доволен.', name: 'Алексей С.' },
        { text: 'Заказывали копку колодца для полива. Ребята приехали быстро, всё сделали аккуратно. Очень вежливые мастера, оставили после себя порядок. Буду рекомендовать!', name: 'Светлана' },
        { text: 'Работают чётко. Сначала осмотрели участок, объяснили, какая глубина нужна. Вышло 7 колец, копали вручную. Никаких сюрпризов по цене. Всё спокойно и по делу.', name: 'Иванов П.В.' },
        { text: 'Отличная работа! Приехали вовремя, все объяснили. Вода чистая, колодец сделан качественно и быстро.', name: 'Дмитрий' },
        { text: 'Спасибо бригаде за профессионализм. Помогли выбрать место, сделали отмостку. Рекомендую всем соседям.', name: 'Ольга' },
        { text: 'Быстро, качественно и по адекватной цене. Никаких скрытых платежей. Домик для колодца получился очень красивым.', name: 'Михаил' }
    ];

    const [page, setPage] = useState(0);
    
    // Считаем количество страниц (6 отзывов / 3 = 2 страницы)
    const itemsPerPage = 3;
    const totalPages = Math.ceil(reviewsData.length / itemsPerPage);

    const nextReviews = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const prevReviews = () => {
        if (page > 0) setPage(page - 1);
    };

    return (
        <section className="reviews-section">
            <div className="wrap">
                
                <div className="reviews-intro">
                    <h2>ВОДА — ЭТО ОСНОВА. МЫ ЭТО ПОНИМАЕМ.</h2>
                    <p>Мы знаем, как важно иметь надёжный источник воды на участке. Именно поэтому десятки семей доверили нам устройство колодцев. Мы делаем как себе — с гарантией и вниманием к деталям. Позвоните, и мы расскажем, что подойдёт именно вам.</p>
                </div>

                <div className="reviews-header">
                    <h3 className="reviews-title">ОТЗЫВЫ НАШИХ КЛИЕНТОВ</h3>
                    
                    <div className="reviews-stats">
                        <div className="stat-item">
                            <span className="stat-num">45+</span>
                            <span className="stat-desc">объектов сданы за последние 2 года</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">1–3 дня</span>
                            <span className="stat-desc">в среднем занимает копка колодца</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">98,5%</span>
                            <span className="stat-desc">отзывов — положительные</span>
                        </div>
                    </div>
                </div>

                <div className="reviews-slider-container">
                    <button className="review-arrow" onClick={prevReviews}>&#10094;</button>

                    {/* Окно, которое скрывает лишние карточки */}
                    <div className="reviews-window">
                        {/* Дорожка, которую мы будем сдвигать */}
                        <div 
                            className="reviews-track" 
                            style={{ transform: `translateX(-${page * 100}%)` }}
                        >
                            {/* Выводим ВСЕ отзывы */}
                            {reviewsData.map((review, index) => (
                                <div className="review-card" key={index}>
                                <div className="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                                    <p className="review-text">{review.text}</p>
                                    <div className="review-author">{review.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="review-arrow" onClick={nextReviews}>&#10095;</button>
                </div>

            </div>
        </section>
    );
}

export default Reviews;