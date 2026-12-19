# 🥦 PantryPanic ("Leftover Graveyard") 🪦

> **The Meme Problem:** Buying fresh vegetables with high hopes of becoming healthy ➡️ The bag of spinach turns into a green puddle at the bottom of your fridge while you order \$25 DoorDash.
> 
> **The Anti-Waste Solution:** Input the 3 dying ingredients sitting in your fridge, and get a 10-minute rescue recipe before they become an irreversible biohazard.

---

## ⚡ Key Features

- **The Leftover Graveyard Produce Selector**:
  - Interactive selection cards with hilarious decay status (e.g. *Liquefying Spinach*, *Bendy Carrot*, *Sprouting Onion*, *Wrinkled Tomato*, *Tendril Garlic*, *Concrete Bread*).
  - Add any custom expiring item directly into the rescue hopper.
  - "Randomize My Sad Fridge" button for rapid simulation.
- **Biohazard Decay Urgency Gauge**:
  - Visual decay meter: Level 1 (Limp & Sad) ➡️ Level 2 (Suspiciously Soft) ➡️ Level 3 (☣️ Sentient Green Puddle Alert).
- **10-Minute Rescue Recipe Engine**:
  - **Spoonacular Recipe API Integration**: Live ingredient-based recipe search (`findByIngredients` + detailed instructions).
  - **Offline Emergency Rescue Cookbook**: Built-in curated rescue database that works 100% out-of-the-box with zero API keys or network connection required.
  - Single-pan and no-cook speed filters.
- **Interactive 10-Minute Rescue Countdown Timer**:
  - Digital countdown timer with Web Audio API sound alerts and confetti fanfare upon rescue completion.
- **The DoorDash Expense Shame Counter**:
  - Live financial tracker calculating money saved on delivery surcharges, service fees, driver tips, and cold fries.
  - Landfill diversion metric (grams of produce saved from turning into methane in the landfill).
  - Guilt reduction meter.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18/19, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom biohazard palette (`slime`, `decay`, `graveyard`)
- **API**: [Spoonacular Recipe API](https://spoonacular.com/food-api) + Built-in offline emergency cookbook
- **Icons & Effects**: [Lucide React](https://lucide.dev/), [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti), Web Audio API Synthesizers

---

## 🚀 Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
npm start
```

### 3. Optional: Spoonacular Recipe API Key
Click **API Settings** in the top navigation bar to paste your free Spoonacular API key. If omitted, the app will automatically use the built-in Emergency Rescue Cookbook!
