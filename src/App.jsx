import { useState, useEffect } from 'react'
import './App.css'
import MealForm from './components/MealForm'
import MealList from './components/MealList'
import DailyStats from './components/DailyStats'
import { PrivacyBanner, DataManagement } from './components/PrivacyComponents'
import { secureStorage, validateMealData } from './utils/security'
import LegalFooter from './components/LegalFooter'

function App() {
  const [meals, setMeals] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasPrivacyConsent, setHasPrivacyConsent] = useState(false)
  const [showDataManagement, setShowDataManagement] = useState(false)

  // Lade gespeicherte Mahlzeiten beim Start
  useEffect(() => {
    // Prüfe Datenschutz-Einwilligung
    const consent = localStorage.getItem('nutrition-tracker-privacy-consent')
    if (consent === 'accepted') {
      setHasPrivacyConsent(true)
      loadMealsData()
    } else {
      setIsLoaded(true)
    }
  }, [])

  const loadMealsData = () => {
    try {
      const savedMeals = secureStorage.getItem('nutrition-tracker-meals')
      if (savedMeals && Array.isArray(savedMeals)) {
        // Validiere alle geladenen Mahlzeiten
        const validatedMeals = savedMeals.map(meal => validateMealData(meal))
        setMeals(validatedMeals)
        console.log('Loaded meals from secure storage:', validatedMeals.length, 'meals')
      }
    } catch (error) {
      console.error('Error loading meals from secure storage:', error)
      // Lösche korrupte Daten
      secureStorage.removeItem('nutrition-tracker-meals')
    } finally {
      setIsLoaded(true)
    }
  }

  // Speichere Mahlzeiten bei Änderungen (nur nach dem ersten Laden und mit Einwilligung)
  useEffect(() => {
    if (isLoaded && hasPrivacyConsent) {
      try {
        const success = secureStorage.setItem('nutrition-tracker-meals', meals)
        if (success) {
          console.log('Saved meals to secure storage:', meals.length, 'meals')
        }
      } catch (error) {
        console.error('Error saving meals to secure storage:', error)
      }
    }
  }, [meals, isLoaded, hasPrivacyConsent])

  const addMeal = (meal) => {
    // Validiere und sanitize die Eingaben
    const validatedMeal = validateMealData({
      ...meal,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0]
    })
    
    setMeals(prevMeals => [...prevMeals, validatedMeal])
  }

  const deleteMeal = (id) => {
    setMeals(meals.filter(meal => meal.id !== id))
  }

  const getTodayMeals = () => {
    const today = new Date().toISOString().split('T')[0]
    return meals.filter(meal => meal.date === today)
  }

  // Datenschutz-Handler
  const handlePrivacyAccept = () => {
    setHasPrivacyConsent(true)
    loadMealsData()
  }

  const handlePrivacyDecline = () => {
    setHasPrivacyConsent(false)
    // Lösche alle möglicherweise vorhandenen Daten
    secureStorage.clearAll()
    setMeals([])
  }

  const handleDeleteAllData = () => {
    secureStorage.clearAll()
    localStorage.removeItem('nutrition-tracker-privacy-consent')
    localStorage.removeItem('nutrition-tracker-privacy-date')
    setMeals([])
    setHasPrivacyConsent(false)
    setShowDataManagement(false)
  }

  // Debug-Funktion für localStorage
  const debugLocalStorage = () => {
    const savedData = secureStorage.getItem('nutrition-tracker-meals')
    console.log('Current secure storage data:', savedData)
    alert(`Gespeicherte Daten: ${savedData ? savedData.length : 0} Mahlzeiten`)
  }

  // Debug function to inspect localStorage
  const inspectLocalStorage = () => {
    console.log('=== localStorage Inspection ===');
    const keys = Object.keys(localStorage);
    console.log('All localStorage keys:', keys);
    
    keys.forEach(key => {
      if (key.startsWith('nutrition-tracker')) {
        const value = localStorage.getItem(key);
        console.log(`Key: ${key}`);
        console.log(`Raw Value: ${value}`);
        console.log(`Length: ${value ? value.length : 0} characters`);
        console.log('---');
      }
    });
    
    alert(`localStorage enthält ${keys.filter(k => k.startsWith('nutrition-tracker')).length} nutrition-tracker Keys. Siehe Konsole für Details.`);
  };

  return (
    <div className="app">
      {/* Datenschutz-Banner */}
      <PrivacyBanner 
        onAccept={handlePrivacyAccept}
        onDecline={handlePrivacyDecline}
      />

      <header className="app-header">
        <h1>🍽️ Ernährungs-Tracker</h1>
        <p>Verfolgen Sie Ihre täglichen Mahlzeiten und Kalorien</p>
        <div className="header-buttons">
          <button 
            onClick={debugLocalStorage}
            style={{
              marginTop: '10px',
              padding: '5px 10px',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '5px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '12px',
              marginRight: '10px'
            }}
          >
            🔍 Gespeicherte Daten prüfen
          </button>
          <button 
            onClick={inspectLocalStorage}
            style={{
              marginTop: '10px',
              padding: '5px 10px',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '5px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '12px',
              marginRight: '10px'
            }}
          >
            🔍 localStorage Debug
          </button>
          <button 
            onClick={() => setShowDataManagement(!showDataManagement)}
            style={{
              marginTop: '10px',
              padding: '5px 10px',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '5px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            🛡️ Datenschutz & Rechte
          </button>
        </div>
      </header>

      {/* Datenschutz-Management */}
      {showDataManagement && (
        <div className="data-management-overlay">
          <DataManagement onDeleteAllData={handleDeleteAllData} />
          <button 
            onClick={() => setShowDataManagement(false)}
            className="close-data-management"
          >
            ✕ Schließen
          </button>
        </div>
      )}

      <main className="app-main">
        {hasPrivacyConsent ? (
          <div className="container">
            <div className="grid">
              <div className="card">
                <h2>Neue Mahlzeit hinzufügen</h2>
                <MealForm onAddMeal={addMeal} />
              </div>

              <div className="card">
                <h2>Tagesstatistik</h2>
                <DailyStats meals={getTodayMeals()} />
              </div>
            </div>

            <div className="card">
              <h2>Heutige Mahlzeiten</h2>
              <MealList meals={getTodayMeals()} onDeleteMeal={deleteMeal} />
            </div>
          </div>
        ) : (
          <div className="privacy-required">
            <div className="privacy-message">
              <h2>🔒 Datenschutz-Einwilligung erforderlich</h2>
              <p>
                Um die App nutzen zu können, benötigen wir Ihre Einwilligung zur 
                lokalen Speicherung Ihrer Ernährungsdaten.
              </p>
              <p>
                Ihre Daten bleiben dabei immer auf Ihrem Gerät und werden nicht 
                an externe Server übertragen.
              </p>
            </div>
          </div>
        )}
      </main>
      
      <LegalFooter />
    </div>
  )
}

export default App
