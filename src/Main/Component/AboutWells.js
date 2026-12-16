import { useState } from 'react';
import './AboutWells.css';
import Modal from '../Modal/Modal'; 

function AboutWells() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="about-wells-section">
            <div className="wrap about-wells-container">
                
                {/* Левая часть с картинкой */}
                <div className="about-wells-image-wrapper">
                    <img 
                        src="https://st.dg-home.ru/upload/resize_cache/blog_editor/478/87kqbfvfxmlp9410mawzwv2ybntbhdka/900_900_0/Kolodec_na_uchastke.jpeg" 
                        alt="Колодец" 
                        className="about-wells-image" 
                    />
                </div>

                {/* Правая часть с текстом */}
                <div className="about-wells-content">
                    <h2>ЧТО ВХОДИТ В СТОИМОСТЬ КОПКИ<br/>КОЛОДЦА</h2>
                    
                    <ul className="about-wells-list">
                        <li><span className="check">✓</span> Визит специалиста к вам</li>
                        <li><span className="check">✓</span> Анализ на наличие водоносного слоя и поиск жилы воды</li>
                        <li><span className="check">✓</span> Выполняем работы вручную или с использованием спецтехники</li>
                        <li><span className="check">✓</span> Доставка и установка железобетонных колец для колодца. Каждый метр шахты контролируем уровнем и используем скобы для фиксации.</li>
                        <li><span className="check">✓</span> Заделка швов и дноуглубление, включая укрепление дна</li>
                        <li><span className="check">✓</span> Обратная засыпка, вывоз грунта и выравнивание</li>
                        <li><span className="check">✓</span> Акт выполненных работ</li>
                        <li><span className="check">✓</span> Дополнительно возможна доставка материалов и разгрузка колец</li>
                    </ul>

                    {/* 2. Добавляем onClick на кнопку */}
                    <button className="about-wells-btn" onClick={() => setIsModalOpen(true)}>
                        Заказать консультацию
                    </button>
                </div>

            </div>

       
            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </section>
    );
}

export default AboutWells;