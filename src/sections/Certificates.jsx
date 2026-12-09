import { certificates } from '../data/certificates'

function Certificates() {
  return (
    <section className="section certificates-section" id="certificates">
      <div className="container certificates-layout">
        <header className="section-heading certificates-heading">
          <p className="eyebrow">Learning milestones</p>
          <h2>Certificates</h2>
          <p>{certificates.length ? 'Course completions and certificates from my learning journey.' : 'Certificates will appear here as I earn them.'}</p>
          {certificates.length > 0 && (
            <div className="certificates-count">
              <strong>{String(certificates.length).padStart(2, '0')}</strong>
              <span>certificates earned</span>
            </div>
          )}
        </header>
        {certificates.length > 0 ? (
          <div className="certificates-list">
            {certificates.map((certificate, index) => (
              <article className="certificate-card" key={`${certificate.title}-${certificate.issuer}`}>
                <div className="certificate-mark" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <i className="bi bi-award"></i>
                </div>
                <div className="certificate-info">
                  <h3>{certificate.title}</h3>
                  <p className="certificate-issuer">{certificate.issuer}</p>
                  {certificate.date && <p className="certificate-date">{certificate.date}</p>}
                </div>
                <div className="certificate-action">
                  {(certificate.url || certificate.image) && (
                    <a href={certificate.url || certificate.image} target="_blank" rel="noreferrer">
                      View credential <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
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
