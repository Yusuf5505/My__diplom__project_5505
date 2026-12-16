import { Link } from 'react-router-dom';
import './WorkAreas.css';

function WorkAreas() {
    const allCities = [
        'Москва', 'Таруса', 'Быково', 'Лужки',
        'Иваново', 'Красный', 'Наро-Фоминск', 'Можайск',
        'Ляхово', 'Истра', 'Волоколамск', 'Клин',
        'Дмитровское', 'Калуга', 'Домодедово', 'Захарово',
        'Одинцово', 'Шаховская', 'Руза', 'Воскресенское',
        'Дмитровка', 'Обухово', 'Яшкино', 'Глебово',
        'Софьино', 'Фроловское', 'Дубки', 'Андреевское',
        'Рождествено', 'Орешки', 'Любаново', 'Ершово',
        'Митино', 'Жуковка', 'Кулаково', 'Леоново',
        'Пролетарский', 'Алексино', 'Александрово', 'Афанасьево'
    ];

    return (
        <section className="work-areas-section">
            <div className="wrap work-areas-container">
                
                <div className="work-areas-left">
                    <div className="work-areas-title-box">
                        <h2>ВЫЕЗЖАЕМ В ГОРОДА И СЁЛА ПО ВСЕЙ ОБЛАСТИ</h2>
                    </div>
                    
                    <Link 
                        to="/city-map" 
                        className="work-areas-btn" 
                        style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}
                    >
                        Все города работ
                    </Link>
                </div>

                <div className="work-areas-right">
                    {allCities.map((city, index) => (
                        <span key={index} className="city-name">{city}</span>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default WorkAreas;