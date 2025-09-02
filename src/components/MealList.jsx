const MealList = ({ meals, onDeleteMeal }) => {
  if (meals.length === 0) {
    return (
      <div className="empty-state">
        <p>Noch keine Mahlzeiten heute hinzugefügt.</p>
        <p>Fügen Sie Ihre erste Mahlzeit oben hinzu! 🍎</p>
      </div>
    )
  }

  const getMealTypeIcon = (mealType) => {
    const icons = {
      'Frühstück': '🌅',
      'Mittagessen': '☀️',
      'Abendessen': '🌙',
      'Snack': '🥨'
    }
    return icons[mealType] || '🍽️'
  }

  return (
    <div className="meal-list">
      {meals.map(meal => (
        <div key={meal.id} className="meal-item">
          <div className="meal-header">
            <div className="meal-info">
              <span className="meal-icon">{getMealTypeIcon(meal.mealType)}</span>
              <div>
                <h3>{meal.name}</h3>
                <span className="meal-meta">
                  {meal.mealType} • {meal.time}
                  {meal.portion && <span> • {meal.portion}</span>}
                </span>
              </div>
            </div>
            <button 
              onClick={() => onDeleteMeal(meal.id)}
              className="delete-btn"
              title="Mahlzeit löschen"
            >
              ✕
            </button>
          </div>
          
          <div className="meal-nutrition">
            <div className="nutrition-item calories">
              <span className="nutrition-value">{meal.calories}</span>
              <span className="nutrition-label">kcal</span>
            </div>
            {meal.protein > 0 && (
              <div className="nutrition-item">
                <span className="nutrition-value">{meal.protein}g</span>
                <span className="nutrition-label">Protein</span>
              </div>
            )}
            {meal.carbs > 0 && (
              <div className="nutrition-item">
                <span className="nutrition-value">{meal.carbs}g</span>
                <span className="nutrition-label">Kohlenhydrate</span>
              </div>
            )}
            {meal.fat > 0 && (
              <div className="nutrition-item">
                <span className="nutrition-value">{meal.fat}g</span>
                <span className="nutrition-label">Fett</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MealList
