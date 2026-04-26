# 🧮 Dual Calculator Web App

A modern, responsive React web application that features two premium calculator interfaces—**iOS Style** and **Android Style**. This project showcases how to build a unified mathematical logic layer (custom React hook) that powers multiple, distinctly themed UI components.

## ✨ Features

- **Gen-Z Aurora Home Screen**: A stunning landing page featuring an ultra-dark background with subtle magenta and purple ambient glows, vibrant text gradients, and glassmorphic selection cards with dynamic hover elevations.
- **Unified Logic (`useCalculator`)**: Both calculators share the exact same brain! A custom hook manages state, builds the mathematical expressions, and safely evaluates the final result.
- **Expression-Based Display**: Unlike simple calculators where numbers disappear after pressing an operator, this app displays your entire typed expression (e.g., `10+20+30`) until you hit `=`.
- **Smart Line Wrapping**: Employs zero-width spaces to ensure that extremely long calculations will smartly wrap onto the next line **only** at the mathematical operators, never splitting a number in half.
- **iOS Style Calculator**:
  - Circular buttons with signature orange operator keys.
  - Pitch black calculator body on a sleek Apple-standard dark gray (`#1c1c1e`) background.
  - Responsive compress and brightness animations when interacting with buttons.
- **Android Style Calculator**:
  - Material Design inspired rounded cards with pastel functional colors.
  - High-contrast ripple-like animations when pressing keys.
- **Backspace & Blinking Cursor**: A dynamic, animated blinking cursor (`|`) follows your input, and a sleek Backspace icon allows you to delete characters one by one.

## 🛠️ Tech Stack

- **Framework**: React (Bootstrapped with Vite)
- **Routing**: `react-router-dom`
- **Styling**: Tailwind CSS (Utility-first styling, custom theme variables, animations)
- **Icons**: `lucide-react`

## 🚀 How to Run Locally

To get a local copy up and running, follow these simple steps:

### Prerequisites
Make sure you have Node.js and npm installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   ```
2. Navigate into the project directory:
   ```bash
   cd dual-calculator
   ```
3. Install NPM packages:
   ```bash
   npm install
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser and visit `http://localhost:5173/` to view the app!

## 💡 What I Learned
- Structuring complex React applications by separating logic (Custom Hooks) from the UI Presentation components.
- Translating complex custom CSS layouts and animations into Tailwind CSS utility classes and extending the Tailwind theme.
- Managing string manipulation for mathematical expressions and safely evaluating them in JavaScript.
- Controlling word-breaks and typography layouts dynamically.

---
*Created with ❤️ using React and Vite.*
