# 🍽️ Ernährungs-Tracker (Nutrition Tracker)

![Screenshot](images/screenshot.png)

![Disclaimer](images/disclaimer.png)

## 🎯 About This Project

This repository contains the result from our **Mob Vibe Coding Workshop** at Nürnberg Digital:

🔗 **Workshop Event:** https://nuernberg.digital/de/events/2025/you-don-t-build-it-but-you-ll-run-it-mob-vibe-coding-mit-simon-und-jannis-und-was-wir-daraus-fuer-unseren-beruf-als-software-entwickler-lernen

In our workshop, participants created this complete nutrition tracking application using only **voice input** with GitHub Copilot and Claude Sonnet 4 - no preparation, no special setup required!

## 🚀 What We Built

A fully functional German nutrition tracker with:

- 🔍 **Smart Food Search** - Autocomplete with 50+ German foods
- 📊 **Automatic Calorie Detection** - No manual calorie input needed
- 🥛 **Intelligent Units** - ml for liquids, g for solids
- 📈 **Daily Statistics** - Track calories, protein, carbs, and fat
- 🔒 **Privacy First** - GDPR-compliant with local data storage
- 🛡️ **Security Features** - AES encryption, XSS protection, input validation
- 📱 **Modern UI** - Responsive design with accessibility features

## 📋 Installation Instructions

### Prerequisites

Make sure you have the following installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nutrition-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   The app will be available at: `http://localhost:5173`

### Production Build

To create a production build:

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

## 🎮 How to Use

1. **Accept Privacy Policy** - Click "Akzeptieren" to enable data storage
2. **Search for Food** - Type at least 2 letters to see suggestions
3. **Add Meals** - Select food, meal type, and click "Mahlzeit hinzufügen"
4. **View Statistics** - See your daily nutrition breakdown
5. **Manage Data** - Use "Datenschutz & Rechte" to delete all data

## 🛡️ Privacy & Security Features

### Data Protection
- ✅ All data stored locally in browser
- ✅ No external server communication
- ✅ AES encryption for localStorage
- ✅ User-controlled data deletion

### Security Measures
- ✅ Input validation and sanitization
- ✅ XSS protection implemented
- ✅ Secure localStorage usage
- ✅ GDPR-compliant consent management

## 🏗️ Technical Stack

- **Frontend:** React 18 + Vite
- **Styling:** CSS3 with custom properties
- **Security:** crypto-js for AES encryption
- **Database:** 50+ German foods with nutritional data
- **Build Tool:** Vite with HMR support

## 📁 Project Structure

```
nutrition-tracker/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── MealForm.jsx   # Food input form
│   │   ├── MealList.jsx   # Meal display
│   │   ├── DailyStats.jsx # Statistics
│   │   ├── PrivacyComponents.jsx # GDPR compliance
│   │   └── LegalFooter.jsx # Legal information
│   ├── data/
│   │   └── foodDatabase.js # German food database
│   ├── utils/
│   │   └── security.js    # Encryption & validation
│   ├── App.jsx           # Main application
│   ├── App.css           # Styling
│   └── main.jsx          # Application entry point
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## ⚠️ Important Legal Notice

**This is a demonstration project created during a coding workshop.**

- ❌ **Not production-ready** without legal review
- ❌ **No guarantee of GDPR compliance** - requires expert legal assessment
- ❌ **No medical advice** - for educational purposes only
- ⚖️ **Legal review required** before any productive use

## 🎉 Workshop Results

This app was created entirely through **voice commands** during our mob coding session, demonstrating:

- The power of modern AI-assisted development
- How voice input can accelerate coding workflows
- Collaborative development without traditional setup
- Real-time problem solving with AI tools

## 🤝 Contributing

This project serves as a workshop example. For educational purposes, feel free to:

1. Fork the repository
2. Experiment with new features
3. Learn from the codebase
4. Share your improvements

## 📄 License

MIT License - See LICENSE file for details

---
