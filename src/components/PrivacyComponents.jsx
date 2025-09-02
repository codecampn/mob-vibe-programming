import { useState, useEffect } from 'react'

const PrivacyBanner = ({ onAccept, onDecline }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Prüfe ob Nutzer bereits zugestimmt hat
    const consent = localStorage.getItem('nutrition-tracker-privacy-consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('nutrition-tracker-privacy-consent', 'accepted')
    localStorage.setItem('nutrition-tracker-privacy-date', new Date().toISOString())
    setIsVisible(false)
    onAccept()
  }

  const handleDecline = () => {
    localStorage.setItem('nutrition-tracker-privacy-consent', 'declined')
    setIsVisible(false)
    onDecline()
  }

  if (!isVisible) return null

  return (
    <div className="privacy-banner">
      <div className="privacy-content">
        <h3>🔒 Datenschutz & Einwilligung</h3>
        <p>
          Diese App speichert Ihre Ernährungsdaten lokal in Ihrem Browser, um Ihnen 
          eine bessere Nutzererfahrung zu bieten. Ihre Daten werden:
        </p>
        <ul>
          <li>✅ Nur lokal in Ihrem Browser gespeichert</li>
          <li>✅ Verschlüsselt abgelegt</li>
          <li>✅ Nicht an externe Server übertragen</li>
          <li>✅ Jederzeit von Ihnen löschbar</li>
        </ul>
        <p>
          <strong>Gespeicherte Daten:</strong> Mahlzeitenname, Kalorien, Nährwerte, 
          Uhrzeiten, Mahlzeitentyp
        </p>
        <div className="privacy-buttons">
          <button onClick={handleAccept} className="privacy-accept">
            ✅ Zustimmen & Daten speichern
          </button>
          <button onClick={handleDecline} className="privacy-decline">
            ❌ Ablehnen (keine Speicherung)
          </button>
        </div>
        <small>
          Nach DSGVO Art. 6 können Sie Ihre Einwilligung jederzeit widerrufen.
        </small>
      </div>
    </div>
  )
}

const DataManagement = ({ onDeleteAllData }) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)

  const handleDeleteConfirm = () => {
    onDeleteAllData()
    setShowConfirmDialog(false)
    alert('Alle Ihre Daten wurden erfolgreich gelöscht.')
  }

  return (
    <div className="data-management">
      <h3>🛡️ Datenschutz & Ihre Rechte</h3>
      
      <div className="data-info">
        <h4>Gespeicherte Daten:</h4>
        <ul>
          <li>Ihre eingegebenen Mahlzeiten und Nährwerte</li>
          <li>Zeitstempel der Eingaben</li>
          <li>Ihre Datenschutz-Einwilligung</li>
        </ul>
      </div>

      <div className="data-rights">
        <h4>Ihre Rechte (DSGVO):</h4>
        <ul>
          <li>✅ Recht auf Auskunft über gespeicherte Daten</li>
          <li>✅ Recht auf Löschung Ihrer Daten</li>
          <li>✅ Recht auf Widerruf der Einwilligung</li>
        </ul>
      </div>

      <div className="data-actions">
        <button 
          onClick={() => setShowConfirmDialog(true)}
          className="delete-all-btn"
        >
          🗑️ Alle meine Daten löschen
        </button>
      </div>

      {showConfirmDialog && (
        <div className="confirm-dialog">
          <div className="confirm-content">
            <h4>⚠️ Alle Daten löschen?</h4>
            <p>
              Sind Sie sicher, dass Sie alle Ihre gespeicherten Ernährungsdaten 
              unwiderruflich löschen möchten?
            </p>
            <div className="confirm-buttons">
              <button onClick={handleDeleteConfirm} className="confirm-delete">
                Ja, alles löschen
              </button>
              <button 
                onClick={() => setShowConfirmDialog(false)} 
                className="confirm-cancel"
              >
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export { PrivacyBanner, DataManagement }
