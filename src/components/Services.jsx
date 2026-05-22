import React from 'react';

const Services = () => {
  return (
    <section className="services" id="services">
      <h2 className="services-heading">OUR CAPABILITIES</h2>
      <div className="services-bento">
        <div className="bento-box large">
          <h3>Architectural Design</h3>
          <p>We forge monolithic spaces that speak through their absolute simplicity. The reduction of noise yields architectural purity.</p>
        </div>
        <div className="bento-box small">
          <h3>Interior Architecture</h3>
          <p>Curating spatial tension within internal boundaries.</p>
        </div>
        <div className="bento-box small">
          <h3>Material Engineering</h3>
          <p>Bespoke concrete, oxidized metals, and pristine glass.</p>
        </div>
        <div className="bento-box medium">
          <h3>Masterplanning</h3>
          <p>Harmonizing brutalist interventions with organic topographies to craft expansive master narratives.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
