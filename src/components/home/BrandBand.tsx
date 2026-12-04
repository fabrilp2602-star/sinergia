const brands = [
  { name: 'EnergyEngine', image: '/images/ecosystem/energyengine.webp', href: 'https://energyengine.es', style: 'energy' },
  { name: 'Electroformación', image: '/images/ecosystem/electroformacion.svg', href: 'https://www.electroformacion.com', style: 'electro' },
  { name: 'Nexo Talento', image: '/images/ecosystem/nexotalento.png', href: 'https://www.nexotalento.com', style: 'nexo' },
  { name: 'Modulares GM', image: '/images/ecosystem/modulares.png', href: 'https://www.modularesgm.com', style: 'modulares' },
  { name: 'Vermilion', image: '/images/ecosystem/vermilion.png', href: 'https://vermilionroutes.com', style: 'vermilion' },
  { name: 'SmileGlow', image: '/images/ecosystem/smileglow.webp', href: 'https://smileglo.sinergia.ing', style: 'smile' },
];

export function BrandBand() {
  return (
    <section className="brand-band" aria-labelledby="brand-band-title">
      <h2 id="brand-band-title">Marcas y proyectos independientes de nuestro ecosistema</h2>
      <div className="brand-band-window">
        <div className="brand-band-track">
          {[0, 1].map((copy) => (
            <ul className="brand-band-group" key={copy} aria-hidden={copy === 1 || undefined}>
              {brands.map((brand) => (
                <li key={brand.name} className="brand-band-item">
                  <a className={`brand-lockup brand-lockup-${brand.style}`} href={brand.href} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? -1 : undefined} aria-label={`Visitar ${brand.name} (abre en una nueva pestaña)`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={brand.image} alt="" loading="lazy" />
                    {brand.style === 'nexo' ? <span><strong>NEXO</strong> <b>TALENTO</b><small>Contactamos talento con oportunidades</small></span> :
                      brand.style === 'modulares' ? <span>MODULARES GM<small>Diseño · Construcción · Mobiliario</small></span> :
                      brand.style === 'smile' ? <span>smileglow<small>LABORATORIO DENTAL</small></span> :
                      brand.style === 'electro' ? <span>ELECTRO <b>FORMACIÓN</b></span> :
                      brand.style === 'energy' ? <span>EnergyEngine</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
