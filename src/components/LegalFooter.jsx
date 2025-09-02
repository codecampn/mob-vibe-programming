import React from 'react'

const LegalFooter = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="legal-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🛡️ Datenschutz</h4>
          <ul>
            <li>Alle Daten werden nur lokal gespeichert</li>
            <li>Keine Übertragung an externe Server</li>
            <li>Verschlüsselte Speicherung im Browser</li>
            <li>Jederzeit löschbar durch den Nutzer</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>⚖️ Rechtliche Hinweise</h4>
          <ul>
            <li>⚠️ DEMO-PROJEKT - Keine Rechtsberatung</li>
            <li>❌ Keine Garantie für DSGVO-Konformität</li>
            <li>🏥 Keine medizinische Beratung</li>
            <li>📋 Nutzung auf eigene Verantwortung</li>
            <li>⚖️ Rechtsprüfung durch Experten erforderlich</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>🔒 Sicherheit</h4>
          <ul>
            <li>Input-Validierung aktiv</li>
            <li>XSS-Schutz implementiert</li>
            <li>Daten-Sanitization</li>
            <li>Sichere localStorage-Nutzung</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>
          © {currentYear} Ernährungs-Tracker | 
          <span className="warning-badge"> ⚠️ DEMO-PROJEKT</span> | 
          <span className="legal-warning"> Keine Rechtsberatung</span>
        </p>
        <small>
          ⚠️ WICHTIG: Diese App ist ein Demonstrationsprojekt. Für produktive Nutzung ist eine rechtliche Prüfung durch qualifizierte Experten erforderlich.
        </small>
      </div>
    </footer>
  )
}

export default LegalFooter
