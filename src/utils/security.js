// Sicherheits- und Datenschutz-Utilities
import CryptoJS from 'crypto-js'

// Verschlüsselungsschlüssel (in echter Anwendung sollte dieser sicherer generiert werden)
const ENCRYPTION_KEY = 'nutrition-tracker-secure-key-2025'

// Sichere localStorage-Funktionen
export const secureStorage = {
  // Daten verschlüsselt speichern
  setItem: (key, data) => {
    try {
      const jsonString = JSON.stringify(data)
      const encrypted = CryptoJS.AES.encrypt(jsonString, ENCRYPTION_KEY).toString()
      localStorage.setItem(key, encrypted)
      return true
    } catch (error) {
      console.error('Error encrypting data:', error)
      return false
    }
  },

  // Daten entschlüsselt laden
  getItem: (key) => {
    try {
      const encrypted = localStorage.getItem(key)
      if (!encrypted) return null
      
      const decrypted = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY)
      const jsonString = decrypted.toString(CryptoJS.enc.Utf8)
      
      if (!jsonString) return null
      
      return JSON.parse(jsonString)
    } catch (error) {
      console.error('Error decrypting data:', error)
      // Lösche korrupte Daten
      localStorage.removeItem(key)
      return null
    }
  },

  // Daten sicher löschen
  removeItem: (key) => {
    localStorage.removeItem(key)
  },

  // Alle App-Daten löschen
  clearAll: () => {
    const keysToRemove = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('nutrition-tracker-')) {
        keysToRemove.push(key)
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key))
  }
}

// Input-Validierung und Sanitization
export const sanitizeInput = (input, type = 'text') => {
  if (typeof input !== 'string') {
    input = String(input)
  }

  switch (type) {
    case 'text':
      // Entferne HTML-Tags und gefährliche Zeichen
      return input
        .replace(/<[^>]*>/g, '') // HTML-Tags entfernen
        .replace(/[<>&"']/g, '') // Gefährliche Zeichen entfernen
        .trim()
        .substring(0, 100) // Maximale Länge begrenzen

    case 'number':
      const num = parseFloat(input)
      return isNaN(num) ? 0 : Math.max(0, Math.min(num, 10000)) // Werte zwischen 0-10000

    case 'portion':
      const portion = parseInt(input)
      return isNaN(portion) ? 100 : Math.max(1, Math.min(portion, 5000)) // 1-5000g/ml

    default:
      return sanitizeInput(input, 'text')
  }
}

// Validierung von Mahlzeiten-Daten
export const validateMealData = (meal) => {
  const validMealTypes = ['Frühstück', 'Mittagessen', 'Abendessen', 'Snack']
  
  return {
    name: sanitizeInput(meal.name, 'text'),
    calories: sanitizeInput(meal.calories, 'number'),
    protein: sanitizeInput(meal.protein, 'number'),
    carbs: sanitizeInput(meal.carbs, 'number'),
    fat: sanitizeInput(meal.fat, 'number'),
    mealType: validMealTypes.includes(meal.mealType) ? meal.mealType : 'Snack',
    portion: meal.portion ? sanitizeInput(meal.portion.replace(/[^\d]/g, ''), 'portion') + meal.portion.replace(/[\d]/g, '') : '',
    time: meal.time || new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    date: meal.date || new Date().toISOString().split('T')[0],
    id: meal.id || Date.now()
  }
}
