import { useState } from 'react';
import './OurWork.css';
import img1 from './kopka-2.jpg';
import img2 from './kolodtsy-6.jpg';
import img3 from './kolodtsy-7.jpg';
import img4 from './kolodtsy-4.jpg';
import img5 from './i (1).jpg';
import img6 from './kolodtsy.jpg';
import img7 from './63ff2586c9e97-_.jpg';
import img8 from './8.jpg.jpg';
import img9 from './9.jpg.jpg';

function OurWork() {
    const works = [
        { img: img1, text: 'Современный колодец с крышкой под мягкую кровлю' },
        { img: img2, text: 'Формирование ствола колодца' },
        { img: img3, text: 'Колодец с деревянным домиком ручной работы' },
        { img: img4, text: 'Монтаж первых колец' },
        { img: img5, text: 'Разработка водоносного горизонта' },
        { img: img6, text: 'Декоративный колодец с усиленным корпусом' },
        { img: img7, text: 'Устройство шахтного колодца' },
        { img: img8, text: 'Установка финальной крышки' },
        { img: img9, text: 'Готовый колодец на участке' }
    ];

    const [page, setPage] = useState(0);

    const itemsPerPage = 3;
    const totalPages = Math.ceil(works.length / itemsPerPage);

    const nextSlide = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const prevSlide = () => {
        if (page > 0) setPage(page - 1);
    };

    // Массив для точек создаем через простой цикл
    const dotsArray = [];
    for (let i = 0; i < totalPages; i++) {
        dotsArray.push(i);
    }

    return (
        <section className="our-work-section">
            <div className="wrap">
                <h2 className="work-title">НАШИ РАБОТЫ</h2>

                <div className="slider-container">
                    <button className="arrow-btn" onClick={prevSlide}>
                        &#10094;
                    </button>

                    <div className="slider-window">
                        <div 
                            className="work-grid" 
                            style={{ transform: `translateX(-${page * 100}%)` }}
                        >
                            {works.map((item, index) => (
                                <div className="work-card" key={index}>
                                    <img src={item.img} alt="Наша работа" className="work-img" />
                                    <p className="work-text">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="arrow-btn" onClick={nextSlide}>
                        &#10095;
                    </button>
                </div>

                <div className="dots-container">
                    {dotsArray.map((dotIndex) => (
                        <span 
                            key={dotIndex} 
                            className={`dot ${page === dotIndex ? 'active' : ''}`}
                            onClick={() => setPage(dotIndex)}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default OurWork;