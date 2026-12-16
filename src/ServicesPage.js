import Prices from './Main/Component/Prices/Prices'; // Проверьте правильность пути!
import './ServicesPage.css';

function ServicesPage() {
    return (
        <div className="services-page">
            <div className="wrap">
                <h1 className="page-title">Услуги и цены</h1>
            </div>
           
            <Prices />
        </div>
    );
}

export default ServicesPage;