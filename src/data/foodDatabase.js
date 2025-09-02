// Deutsche Lebensmitteldatenbank mit Nährwerten pro 100g
export const foodDatabase = [
  // Früchte
  { name: "Apfel", calories: 52, protein: 0.3, carbs: 14, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Banane", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, unit: "100g", type: "solid" },
  { name: "Orange", calories: 47, protein: 0.9, carbs: 12, fat: 0.1, unit: "100g", type: "solid" },
  { name: "Erdbeeren", calories: 32, protein: 0.7, carbs: 8, fat: 0.3, unit: "100g", type: "solid" },
  { name: "Weintrauben", calories: 69, protein: 0.7, carbs: 17, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Kiwi", calories: 61, protein: 1.1, carbs: 15, fat: 0.5, unit: "100g", type: "solid" },
  { name: "Mango", calories: 60, protein: 0.8, carbs: 15, fat: 0.4, unit: "100g", type: "solid" },
  { name: "Ananas", calories: 50, protein: 0.5, carbs: 13, fat: 0.1, unit: "100g", type: "solid" },

  // Gemüse
  { name: "Brokkoli", calories: 34, protein: 2.8, carbs: 7, fat: 0.4, unit: "100g", type: "solid" },
  { name: "Karotten", calories: 41, protein: 0.9, carbs: 10, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Tomaten", calories: 18, protein: 0.9, carbs: 4, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Gurken", calories: 16, protein: 0.7, carbs: 4, fat: 0.1, unit: "100g", type: "solid" },
  { name: "Paprika", calories: 31, protein: 1, carbs: 7, fat: 0.3, unit: "100g", type: "solid" },
  { name: "Spinat", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, unit: "100g", type: "solid" },
  { name: "Salat", calories: 15, protein: 1.4, carbs: 3, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Zwiebeln", calories: 40, protein: 1.1, carbs: 9, fat: 0.1, unit: "100g", type: "solid" },

  // Getreide & Brot
  { name: "Vollkornbrot", calories: 247, protein: 9, carbs: 43, fat: 4, unit: "100g", type: "solid" },
  { name: "Weißbrot", calories: 265, protein: 9, carbs: 49, fat: 3.2, unit: "100g", type: "solid" },
  { name: "Reis gekocht", calories: 130, protein: 2.7, carbs: 28, fat: 0.3, unit: "100g", type: "solid" },
  { name: "Nudeln gekocht", calories: 131, protein: 5, carbs: 25, fat: 1.1, unit: "100g", type: "solid" },
  { name: "Haferflocken", calories: 389, protein: 16.9, carbs: 58.7, fat: 6.9, unit: "100g", type: "solid" },
  { name: "Quinoa gekocht", calories: 120, protein: 4.4, carbs: 22, fat: 1.9, unit: "100g", type: "solid" },

  // Fleisch & Fisch
  { name: "Hähnchenbrust", calories: 165, protein: 31, carbs: 0, fat: 3.6, unit: "100g", type: "solid" },
  { name: "Rindersteak", calories: 271, protein: 26, carbs: 0, fat: 18, unit: "100g", type: "solid" },
  { name: "Schweineschnitzel", calories: 154, protein: 30, carbs: 0, fat: 3.5, unit: "100g", type: "solid" },
  { name: "Lachs", calories: 208, protein: 20, carbs: 0, fat: 13, unit: "100g", type: "solid" },
  { name: "Thunfisch", calories: 144, protein: 30, carbs: 0, fat: 1, unit: "100g", type: "solid" },
  { name: "Garnelen", calories: 106, protein: 20, carbs: 1, fat: 1.7, unit: "100g", type: "solid" },

  // Milchprodukte
  { name: "Vollmilch", calories: 64, protein: 3.3, carbs: 4.8, fat: 3.6, unit: "100ml", type: "liquid" },
  { name: "Fettarme Milch", calories: 47, protein: 3.4, carbs: 4.9, fat: 1.8, unit: "100ml", type: "liquid" },
  { name: "Griechischer Joghurt", calories: 133, protein: 10, carbs: 4, fat: 10, unit: "100g", type: "solid" },
  { name: "Magerquark", calories: 72, protein: 12, carbs: 4, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Käse Gouda", calories: 356, protein: 25, carbs: 2, fat: 27, unit: "100g", type: "solid" },
  { name: "Mozzarella", calories: 280, protein: 18, carbs: 2, fat: 22, unit: "100g", type: "solid" },
  { name: "Butter", calories: 717, protein: 0.9, carbs: 0.6, fat: 81, unit: "100g", type: "solid" },

  // Nüsse & Samen
  { name: "Mandeln", calories: 579, protein: 21, carbs: 22, fat: 50, unit: "100g", type: "solid" },
  { name: "Walnüsse", calories: 654, protein: 15, carbs: 14, fat: 65, unit: "100g", type: "solid" },
  { name: "Erdnüsse", calories: 567, protein: 26, carbs: 16, fat: 49, unit: "100g", type: "solid" },
  { name: "Sonnenblumenkerne", calories: 584, protein: 21, carbs: 20, fat: 51, unit: "100g", type: "solid" },
  { name: "Chiasamen", calories: 486, protein: 17, carbs: 42, fat: 31, unit: "100g", type: "solid" },

  // Eier
  { name: "Hühnerei", calories: 155, protein: 13, carbs: 1.1, fat: 11, unit: "100g", type: "solid" },
  { name: "Ei gekocht", calories: 155, protein: 13, carbs: 1.1, fat: 11, unit: "1 Stück", type: "solid" },
  { name: "Rührei", calories: 154, protein: 10, carbs: 1.6, fat: 12, unit: "100g", type: "solid" },

  // Getränke
  { name: "Orangensaft", calories: 45, protein: 0.7, carbs: 10, fat: 0.2, unit: "100ml", type: "liquid" },
  { name: "Apfelsaft", calories: 46, protein: 0.1, carbs: 11, fat: 0.1, unit: "100ml", type: "liquid" },
  { name: "Cola", calories: 42, protein: 0, carbs: 10.6, fat: 0, unit: "100ml", type: "liquid" },
  { name: "Bier", calories: 43, protein: 0.5, carbs: 3.6, fat: 0, unit: "100ml", type: "liquid" },
  { name: "Wasser", calories: 0, protein: 0, carbs: 0, fat: 0, unit: "100ml", type: "liquid" },
  { name: "Kaffee schwarz", calories: 2, protein: 0.3, carbs: 0, fat: 0, unit: "100ml", type: "liquid" },
  { name: "Tee grün", calories: 1, protein: 0, carbs: 0, fat: 0, unit: "100ml", type: "liquid" },
  { name: "Energy Drink", calories: 45, protein: 0, carbs: 11, fat: 0, unit: "100ml", type: "liquid" },

  // Süßigkeiten & Snacks
  { name: "Schokolade Vollmilch", calories: 534, protein: 7.6, carbs: 56, fat: 30, unit: "100g", type: "solid" },
  { name: "Gummibärchen", calories: 343, protein: 6.9, carbs: 77, fat: 0.2, unit: "100g", type: "solid" },
  { name: "Chips", calories: 536, protein: 6, carbs: 53, fat: 35, unit: "100g", type: "solid" },
  { name: "Kekse", calories: 502, protein: 6.3, carbs: 62, fat: 25, unit: "100g", type: "solid" },

  // Fertiggerichte (typische Portionen)
  { name: "Pizza Margherita", calories: 266, protein: 11, carbs: 33, fat: 10, unit: "100g", type: "solid" },
  { name: "Spaghetti Bolognese", calories: 151, protein: 8, carbs: 18, fat: 6, unit: "100g", type: "solid" },
  { name: "Lasagne", calories: 135, protein: 8, carbs: 9, fat: 8, unit: "100g", type: "solid" },
  { name: "Döner Kebab", calories: 200, protein: 15, carbs: 15, fat: 10, unit: "100g", type: "solid" },
  { name: "Hamburger", calories: 295, protein: 17, carbs: 29, fat: 14, unit: "100g", type: "solid" },

  // Öle & Fette
  { name: "Olivenöl", calories: 884, protein: 0, carbs: 0, fat: 100, unit: "100ml", type: "liquid" },
  { name: "Sonnenblumenöl", calories: 884, protein: 0, carbs: 0, fat: 100, unit: "100ml", type: "liquid" },
  { name: "Avocado", calories: 160, protein: 2, carbs: 9, fat: 15, unit: "100g", type: "solid" }
]

// Funktion zur Suche in der Datenbank
export const searchFood = (query) => {
  if (!query || query.length < 2) return []
  
  const searchTerm = query.toLowerCase().trim()
  
  return foodDatabase.filter(food => 
    food.name.toLowerCase().includes(searchTerm)
  ).sort((a, b) => {
    // Exact matches first
    if (a.name.toLowerCase() === searchTerm) return -1
    if (b.name.toLowerCase() === searchTerm) return 1
    
    // Then matches that start with the search term
    if (a.name.toLowerCase().startsWith(searchTerm)) return -1
    if (b.name.toLowerCase().startsWith(searchTerm)) return 1
    
    return 0
  }).slice(0, 10) // Limit to 10 results
}

// Funktion um ein spezifisches Lebensmittel zu finden
export const findFood = (name) => {
  return foodDatabase.find(food => 
    food.name.toLowerCase() === name.toLowerCase()
  )
}
