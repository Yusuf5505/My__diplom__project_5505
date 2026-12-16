import './DrainagePrices.css';

function DrainagePrices() {
    // Данные для таблицы
    const pricesData = [
        { service: 'Проектирование дренажной системы', includes: 'Участок до 15 соток', price: 'от 4000 руб.' },
        { service: 'Монтаж поверхностного дренажа', includes: '1 пог. м (труба 110 мм, щебень, песок, геотекстиль)', price: 'от 1200 руб.' },
        { service: 'Монтаж глубинного дренажа', includes: '1 пог. м (глубина до 1,5 м, труба 110–160 мм)', price: 'от 2000 руб.' },
        { service: 'Пристенный дренаж фундамента', includes: '1 пог. м (труба, обратный клапан, гидроизоляция)', price: 'от 2200 руб.' },
        { service: 'Кольцевой дренаж', includes: '1 пог. м (отвод грунтовых вод вокруг здания)', price: 'от 2500 руб.' },
        { service: 'Линейный дренаж (ливневка)', includes: '1 пог. м (с решётками и лотками)', price: 'от 1300 руб.' },
        { service: 'Точечный дренаж', includes: '1 точка (с дождеприёмником и подключением к системе)', price: 'от 3500 руб.' },
        { service: 'Установка смотрового колодца', includes: 'Пластиковый колодец 315 мм', price: 'от 5000 руб.' },
        { service: 'Установка сборного колодца', includes: 'Колодец 400 мм с подключением', price: 'от 8000 руб.' }
    ];

    return (
        <section className="drainage-prices-section">
            <div className="wrap">
                <h2 className="drainage-prices-title">ЦЕНЫ НА ДРЕНАЖ УЧАСТКА В МОСКОВСКОЙ ОБЛАСТИ</h2>

                <div className="drainage-table-wrapper">
                    <table className="drainage-price-table">
                        <thead>
                            <tr>
                                <th>ВИД РАБОТ</th>
                                <th>ОБЪЁМ / УСЛОВИЕ</th>
                                <th>ЦЕНА</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pricesData.map((item, index) => (
                                <tr key={index}>
                                    <td className="td-service">{item.service}</td>
                                    <td className="td-includes">{item.includes}</td>
                                    <td className="td-price">{item.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}

export default DrainagePrices;