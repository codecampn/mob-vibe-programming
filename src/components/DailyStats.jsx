const DailyStats = ({ meals }) => {
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0)
  const totalFat = meals.reduce((sum, meal) => sum + meal.fat, 0)

  const mealCount = meals.length

  // Empfohlene Tagesziele (können später konfigurierbar gemacht werden)
  const dailyGoals = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65
  }

  const getPercentage = (current, goal) => {
    return goal > 0 ? Math.min((current / goal) * 100, 100) : 0
  }

  const formatNumber = (num) => {
    return Math.round(num * 10) / 10
  }

  return (
    <div className="daily-stats">
      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-number">{mealCount}</div>
          <div className="stat-label">Mahlzeiten</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Math.round(totalCalories)}</div>
          <div className="stat-label">Kalorien</div>
        </div>
      </div>

      <div className="nutrition-progress">
        <div className="progress-item">
          <div className="progress-header">
            <span>Kalorien</span>
            <span>{Math.round(totalCalories)} / {dailyGoals.calories} kcal</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill calories-fill"
              style={{ width: `${getPercentage(totalCalories, dailyGoals.calories)}%` }}
            ></div>
          </div>
        </div>

        {totalProtein > 0 && (
          <div className="progress-item">
            <div className="progress-header">
              <span>Protein</span>
              <span>{formatNumber(totalProtein)} / {dailyGoals.protein} g</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill protein-fill"
                style={{ width: `${getPercentage(totalProtein, dailyGoals.protein)}%` }}
              ></div>
            </div>
          </div>
        )}

        {totalCarbs > 0 && (
          <div className="progress-item">
            <div className="progress-header">
              <span>Kohlenhydrate</span>
              <span>{formatNumber(totalCarbs)} / {dailyGoals.carbs} g</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill carbs-fill"
                style={{ width: `${getPercentage(totalCarbs, dailyGoals.carbs)}%` }}
              ></div>
            </div>
          </div>
        )}

        {totalFat > 0 && (
          <div className="progress-item">
            <div className="progress-header">
              <span>Fett</span>
              <span>{formatNumber(totalFat)} / {dailyGoals.fat} g</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill fat-fill"
                style={{ width: `${getPercentage(totalFat, dailyGoals.fat)}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {totalCalories > 0 && (
        <div className="calorie-breakdown">
          <h4>Kalorienverteilung</h4>
          <div className="breakdown-items">
            {totalProtein > 0 && (
              <div className="breakdown-item">
                <span className="breakdown-color protein-color"></span>
                <span>Protein: {Math.round((totalProtein * 4 / totalCalories) * 100)}%</span>
              </div>
            )}
            {totalCarbs > 0 && (
              <div className="breakdown-item">
                <span className="breakdown-color carbs-color"></span>
                <span>Kohlenhydrate: {Math.round((totalCarbs * 4 / totalCalories) * 100)}%</span>
              </div>
            )}
            {totalFat > 0 && (
              <div className="breakdown-item">
                <span className="breakdown-color fat-color"></span>
                <span>Fett: {Math.round((totalFat * 9 / totalCalories) * 100)}%</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default DailyStats
