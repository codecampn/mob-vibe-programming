import { useState, useEffect } from 'react'
import { searchFood, findFood } from '../data/foodDatabase'
import { sanitizeInput } from '../utils/security'

const MealForm = ({ onAddMeal }) => {
  const [formData, setFormData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: 'Frühstück',
    portion: '100'
  })
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedFood, setSelectedFood] = useState(null)

  // Suche nach Lebensmitteln bei Eingabe
  useEffect(() => {
    if (formData.name.length >= 2) {
      const results = searchFood(formData.name)
      setSuggestions(results)
      setShowSuggestions(results.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [formData.name])

  // Berechne Nährwerte basierend auf Portion
  useEffect(() => {
    if (selectedFood && formData.portion) {
      const portionFactor = parseFloat(formData.portion) / 100
      setFormData(prev => ({
        ...prev,
        calories: Math.round(selectedFood.calories * portionFactor),
        protein: Math.round(selectedFood.protein * portionFactor * 10) / 10,
        carbs: Math.round(selectedFood.carbs * portionFactor * 10) / 10,
        fat: Math.round(selectedFood.fat * portionFactor * 10) / 10
      }))
    }
  }, [selectedFood, formData.portion])

  const getPortionUnit = () => {
    if (!selectedFood) return 'g'
    return selectedFood.type === 'liquid' ? 'ml' : 'g'
  }

  const getPortionLabel = () => {
    if (!selectedFood) return 'Menge (in Gramm):'
    return selectedFood.type === 'liquid' ? 'Menge (in Milliliter):' : 'Menge (in Gramm):'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.calories) {
      onAddMeal({
        name: formData.name,
        calories: parseFloat(formData.calories),
        protein: parseFloat(formData.protein) || 0,
        carbs: parseFloat(formData.carbs) || 0,
        fat: parseFloat(formData.fat) || 0,
        mealType: formData.mealType,
        portion: selectedFood ? `${formData.portion}${getPortionUnit()}` : '',
        time: new Date().toLocaleTimeString('de-DE', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      })
      setFormData({
        name: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        mealType: 'Frühstück',
        portion: '100'
      })
      setSelectedFood(null)
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    
    // Sanitize Input basierend auf Feldtyp
    let sanitizedValue = value
    if (name === 'name') {
      sanitizedValue = sanitizeInput(value, 'text')
    } else if (['calories', 'protein', 'carbs', 'fat'].includes(name)) {
      sanitizedValue = sanitizeInput(value, 'number')
    } else if (name === 'portion') {
      sanitizedValue = sanitizeInput(value, 'portion')
    }
    
    setFormData({
      ...formData,
      [name]: sanitizedValue
    })
    
    // Reset selected food if name changes
    if (name === 'name') {
      setSelectedFood(null)
    }
  }

  const selectFood = (food) => {
    setFormData(prev => ({
      ...prev,
      name: food.name
    }))
    setSelectedFood(food)
    setShowSuggestions(false)
  }

  return (
    <form onSubmit={handleSubmit} className="meal-form">
      <div className="form-group">
        <label htmlFor="name">Lebensmittel suchen:</label>
        <div className="autocomplete-container">
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="z.B. Apfel, Hähnchenbrust, Vollkornbrot..."
            required
            autoComplete="off"
            aria-label="Lebensmittel suchen"
            aria-describedby="name-help"
            aria-expanded={showSuggestions}
            aria-autocomplete="list"
            role="combobox"
          />
          <div id="name-help" className="sr-only">
            Geben Sie mindestens 2 Buchstaben ein, um Vorschläge zu erhalten
          </div>
          {showSuggestions && (
            <div className="suggestions-dropdown" role="listbox" aria-label="Lebensmittel-Vorschläge">
              {suggestions.map((food, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  onClick={() => selectFood(food)}
                  role="option"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      selectFood(food)
                    }
                  }}
                  aria-selected="false"
                >
                  <div className="suggestion-name">{food.name}</div>
                  <div className="suggestion-info">
                    {food.calories} kcal / {food.unit}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedFood && (
        <div className="form-group">
          <label htmlFor="portion">{getPortionLabel()}</label>
          <input
            type="number"
            id="portion"
            name="portion"
            value={formData.portion}
            onChange={handleChange}
            placeholder="100"
            min="1"
            step="1"
          />
          <small className="portion-hint">
            Referenz: {selectedFood.calories} kcal pro {selectedFood.unit}
            {selectedFood.type === 'liquid' && <span> • Flüssigkeit in ml eingeben</span>}
          </small>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="mealType">Mahlzeitentyp:</label>
        <select
          id="mealType"
          name="mealType"
          value={formData.mealType}
          onChange={handleChange}
        >
          <option value="Frühstück">Frühstück</option>
          <option value="Mittagessen">Mittagessen</option>
          <option value="Abendessen">Abendessen</option>
          <option value="Snack">Snack</option>
        </select>
      </div>

      <div className="nutrition-preview">
        <h4>Automatisch ermittelte Nährwerte:</h4>
        <div className="nutrition-grid">
          <div className="nutrition-field">
            <label htmlFor="calories">Kalorien:</label>
            <input
              type="number"
              id="calories"
              name="calories"
              value={formData.calories}
              onChange={handleChange}
              placeholder="kcal"
              min="0"
              step="0.1"
              required
              readOnly={selectedFood}
            />
          </div>

          <div className="nutrition-field">
            <label htmlFor="protein">Protein (g):</label>
            <input
              type="number"
              id="protein"
              name="protein"
              value={formData.protein}
              onChange={handleChange}
              placeholder="0"
              min="0"
              step="0.1"
              readOnly={selectedFood}
            />
          </div>

          <div className="nutrition-field">
            <label htmlFor="carbs">Kohlenhydrate (g):</label>
            <input
              type="number"
              id="carbs"
              name="carbs"
              value={formData.carbs}
              onChange={handleChange}
              placeholder="0"
              min="0"
              step="0.1"
              readOnly={selectedFood}
            />
          </div>

          <div className="nutrition-field">
            <label htmlFor="fat">Fett (g):</label>
            <input
              type="number"
              id="fat"
              name="fat"
              value={formData.fat}
              onChange={handleChange}
              placeholder="0"
              min="0"
              step="0.1"
              readOnly={selectedFood}
            />
          </div>
        </div>
        {selectedFood && (
          <p className="auto-calculation-note">
            ✨ Werte automatisch berechnet basierend auf {formData.portion}{getPortionUnit()} {selectedFood.name}
          </p>
        )}
      </div>

      <button type="submit" className="submit-btn">
        Mahlzeit hinzufügen
      </button>
    </form>
  )
}

export default MealForm
