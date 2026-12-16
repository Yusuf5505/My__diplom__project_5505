import { useState } from 'react';
import './DrillingAdvantages.css';
import Modal from '../Main/Modal/Modal';
import doc from '../Main/Component/Advantages/3643772-archive-archives-document-folder-open_113445.svg'; 
import drop from '../Main/Component/Advantages/inkdropoutline_80689.svg';
import wrench from '../Main/Component/Advantages/4014665-fix-fixing-phone-repair-tool-wrench_112887.svg';
import truck from '../Main/Component/Advantages/truck_icon-icons.com_69284.svg';

function DrillingAdvantages() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="drill-adv-section">
            <div className="wrap drill-adv-container">
                
                {/* Левая часть: сетка 2х2 */}
                <div className="drill-adv-grid">
                    
                    <div className="drill-adv-card">
                        <div className="drill-adv-icon-box">
                            <img src={doc} alt="Документ" />
                        </div>
                        <div className="drill-adv-text">
                            <h3>Автономный источник воды</h3>
                            <p>Колодец обеспечивает полную независимость от центрального водоснабжения. Вода — на вашем участке, без перебоев и доп. платы. Домики для колодцев могут быть установлены для защиты.</p>
                        </div>
                    </div>

                    <div className="drill-adv-card">
                        <div className="drill-adv-icon-box">
                            <img src={drop} alt="Капля" />
                        </div>
                        <div className="drill-adv-text">
                            <h3>Гарантированная доступность круглый год</h3>
                            <p>Даже зимой вода остаётся доступной — при правильном утеплении и глубине. Колодец работает в любых погодных условиях.</p>
                        </div>
                    </div>

                    <div className="drill-adv-card">
                        <div className="drill-adv-icon-box">
                            <img src={wrench} alt="Инструмент" />
                        </div>
                        <div className="drill-adv-text">
                            <h3>Быстрое подключение</h3>
                            <p>Можно подключить водоснабжение прямо в дом в Московской области — через насос и автоматику. Подходит для кухни, душа, отопления и полива. Наш сантехник при необходимости поможет подключить все приборы.</p>
                        </div>
                    </div>

                    <div className="drill-adv-card">
                        <div className="drill-adv-icon-box">
                            <img src={truck} alt="Грузовик" />
                        </div>
                        <div className="drill-adv-text">
                            <h3>Экономия и надёжность</h3>
                            <p>Нет платы за подключение к сетям. Один раз бурите — и десятки лет пользуетесь. Рытье без доплат, счетчиков и зависимости от коммунальных служб.</p>
                        </div>
                    </div>

                </div>

                {/* Правая часть: большая карточка */}
                <div className="drill-adv-main-card">
                    <h2>ПРЕИМУЩЕСТВА<br/>БУРЕНИЯ КОЛОДЦЕВ В<br/>ЧАСТНОМ ДОМЕ</h2>
                    
                    <p>
                        Бурение колодца машиной — это выгодное решение для владельцев частных домов. Вы получаете стабильный доступ к воде, удобное подключение к системе водоснабжения, и независимость от внешних сетей. А если дом только строится — колодец обеспечит комфорт на участке.
                    </p>
                    <p>
                        Мы учитываем все особенности: ландшафт, грунт, глубину водоносного слоя. Обеспечиваем гарантию, без скрытых доплат, по договору. Оставьте заявку — подберём решение под ваш участок.
                    </p>

                    <button className="drill-adv-btn" onClick={() => setIsModalOpen(true)}>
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

export default DrillingAdvantages;