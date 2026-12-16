import './OtherServicesc.css';
import shovel from './shovel_icon_150752.svg';
import drill from './iconfinder-drill-tool-kit-mechanic-labor-4622506_122417.svg';
import pipe from './4137152-building-construction-industry-pipe_114081.svg';
import tools from './electronic_repair_service_tool_equipment_icon_193578.svg';
import bucket from './paintbucket_5503.png';
import Boer from './drill_icon_126132.svg';
import drop from './inkdropoutline_80689.svg';

function OtherServicesc() {
    // Массив с данными для удобства и чистоты кода
    const services = [
        { icon: shovel, title: 'Копка колодцев с полным циклом работ', text: 'Надёжный колодец с гарантией — за 1–2 дня' },
        { icon: bucket, title: 'Чистка и промывка колодцев', text: 'Удалим ил, песок, мусор — восстановим воду' },
        { icon: drill, title: 'Углубление действующего колодца', text: 'Дойдём до водоноса — без замены шахты' },
        { icon: Boer, title: 'Бурение колодцев на воду', text: 'Скважина на участке — быстро, глубоко, точно' },
        { icon: pipe, title: 'Установка септика из бетонных колец', text: 'Канализация для дома и бани — за 1–2 дня' },
        { icon: drop, title: 'Дренаж участка от грунтовых вод', text: 'Избавим от сырости и подтоплений навсегда' },
        { icon: tools, title: 'Автономное водоснабжение из колодца', text: 'Подача воды в дом, баню и на полив — из одного источника' }
    ];

    return (
        <section className="other-services-section">
            <div className="wrap">
                <h2 className="other-services-title">ДРУГИЕ НАШИ УСЛУГИ</h2>
                
                {/* Обертка с пунктирной линией слева */}
                <div className="other-services-wrapper">
                    <div className="other-services-grid">
                        {services.map((item, index) => (
                            <div className="other-service-item" key={index}>
                                <div className="other-service-icon">
                                    <img src={item.icon} alt={item.title} />
                                </div>
                                <div className="other-service-text">
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OtherServicesc;