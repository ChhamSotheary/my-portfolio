import { certificates } from '../data/certificates'

function Certificates() {
  return (
    <section className="section certificates-section" id="certificates">
      <div className="container certificates-layout">
        <header className="section-heading certificates-heading">
          <p className="eyebrow"><i className="bi bi-stars cert-eyebrow-star" aria-hidden="true"></i> Learning Milestones</p>
          <h2>Certificates &amp; <span className="text-gradient-accent">Achievements</span></h2>
          <p>
            {certificates.length
              ? 'A collection of courses, certifications, and achievements from my learning journey.'
              : 'Certificates will appear here as I earn them.'}
          </p>
          {certificates.length > 0 && (
            <>
              <div className="certificates-stat">
                <span className="certificates-stat-icon" aria-hidden="true">
                  <i className="bi bi-trophy-fill"></i>
                </span>
                <strong>{String(certificates.length).padStart(2, '0')}</strong>
                <span>certificates earned</span>
              </div>
              <a className="certificates-explore" href="#certificates">
                Explore All Certificates
                <span className="certificates-explore-arrow" aria-hidden="true">
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </a>
            </>
          )}
        </header>
        {certificates.length > 0 ? (
          <div className="certificates-list">
            {certificates.map((certificate) => (
              <article className="certificate-card" key={`${certificate.title}-${certificate.issuer}`}>
                <div className="certificate-preview">
                  {certificate.image ? (
                    <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
                  ) : (
                    <span className="certificate-preview-fallback" aria-hidden="true">
                      <i className="bi bi-award"></i>
                    </span>
                  )}
                </div>
                <div className="certificate-body">
                  {certificate.category && (
                    <span className="certificate-category">
                      <i className={`bi ${certificate.icon || 'bi-award'}`} aria-hidden="true"></i>
                      {certificate.category}
                    </span>
                  )}
                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">{certificate.issuer}</p>
                  {certificate.date && (
                    <p className="certificate-date">
                      <i className="bi bi-calendar3" aria-hidden="true"></i> {certificate.date}
                    </p>
                  )}
                  {(certificate.url || certificate.image) && (
                    <a
                      className="certificate-credential-btn"
                      href={certificate.url || certificate.image}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Credential <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="certificates-empty">
            <i className="bi bi-award" aria-hidden="true"></i>
            <p>My certificates will appear here.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Certificates
