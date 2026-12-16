import { useState } from 'react';
import './CleaningSigns.css';
import doc from '../Main/Component/Advantages/3643772-archive-archives-document-folder-open_113445.svg'; 
import drop from '../Main/Component/Advantages/inkdropoutline_80689.svg';
import wrench from '../Main/Component/Advantages/4014665-fix-fixing-phone-repair-tool-wrench_112887.svg';
import truck from '../Main/Component/Advantages/truck_icon-icons.com_69284.svg';
import Modal from '../Main/Modal/Modal';

function CleaningSigns() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="cleaning-signs-section">
            <div className="wrap signs-container">
                
                {/* Левая часть: сетка 2х2 */}
                <div className="signs-grid">
                    <div className="sign-card">
                        <div className="sign-icon-box"><img src={doc} alt="Документ" /></div>
                        <div className="sign-text">
                            <h3>Мутная или ржавая вода</h3>
                            <p>Изменение цвета, появление осадка и запаха говорит о заиливании или разрушении швов. Такая вода опасна для здоровья и требует срочной чистки.</p>
                        </div>
                    </div>

                    <div className="sign-card">
                        <div className="sign-icon-box"><img src={drop} alt="Капля" /></div>
                        <div className="sign-text">
                            <h3>Снижение уровня воды</h3>
                            <p>Если вода уходит или наполняется слишком медленно, возможно, засорился донный фильтр или сместились кольца. В этом случае без углубления и очистки не обойтись.</p>
                        </div>
                    </div>

                    <div className="sign-card">
                        <div className="sign-icon-box"><img src={wrench} alt="Инструмент" /></div>
                        <div className="sign-text">
                            <h3>Посторонние запахи</h3>
                            <p>Запах сероводорода, затхлости или гнили — признак попадания органики, микроорганизмов и плесени. Чистка и дезинфекция полностью устраняют проблему.</p>
                        </div>
                    </div>

                    <div className="sign-card">
                        <div className="sign-icon-box"><img src={truck} alt="Грузовик" /></div>
                        <div className="sign-text">
                            <h3>Рекомендации по уходу</h3>
                            <p>Даже без явных симптомов профилактическая чистка нужна раз в 2-3 года. Это сохраняет качество воды и продлевает срок службы колодца.</p>
                        </div>
                    </div>
                </div>

                {/* Правая часть: большая карточка */}
                <div className="signs-main-card">
                    <h2>КОГДА НЕОБХОДИМА<br/>ЧИСТКА КОЛОДЦА</h2>
                    <p>
                        Первые признаки проблем: мутность, неприятный запах, налёт на стенках или снижение дебита. В этих случаях нужна немедленная чистка, ремонт швов и восстановление фильтра. Даже если вода выглядит чистой, со временем колодец заиливается и в него попадают микроорганизмы.
                    </p>
                    <p>
                        Поэтому специалисты рекомендуют проводить профилактику каждые 2-3 года. Это позволит избежать аварийных ситуаций, продлит срок службы колец и обеспечит безопасность воды для всей семьи.
                    </p>
                    <p className="signs-highlight">
                        Мы подбираем оптимальный метод чистки под ваш случай — от простой мойки стен до комплексного восстановления колодца.
                    </p>
                    <button className="signs-btn" onClick={() => setIsModalOpen(true)}>
                        Подробнее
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

export default CleaningSigns;