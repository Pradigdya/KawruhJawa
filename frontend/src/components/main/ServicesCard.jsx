import { SERVICES } from "../../data/services.js";

function ServicesCard() {
  return (
    <section className="services-card">
      <h3>Layanan</h3>
      <div className="service-list">
        {SERVICES.map((service) => (
          <div key={service.id} className="service-item">
            <div className="left">
              <div className="icon-circle">{service.icon}</div>
              <span>{service.title}</span>
            </div>
            <div className="status">{service.status}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesCard;


