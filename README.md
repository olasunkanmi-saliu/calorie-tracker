# Calorie Tracker

A lightweight, single-page calorie tracking application built with vanilla HTML, CSS, and JavaScript. All data is saved locally using the browser's localStorage API, so no backend is required.

## Features

### Dashboard 📊
- ✅ **Real-time Progress Tracking** - View your daily calorie intake with live progress bar
- ✅ **Daily Goal Display** - See your goal and remaining calories at a glance
- ✅ **Meal Categories** - Organize foods into Breakfast, Lunch, Dinner, and Snacks
- ✅ **Reset Day** - Clear all foods and start fresh (with confirmation)

### Log Meal ➕
- ✅ **Add Food Items** - Track foods by name, calories, and meal type
- ✅ **Quick Add Buttons** - Instantly add commonly used foods
- ✅ **Custom Food Form** - Detailed food entry with all meal options
- ✅ **Auto-redirect** - Switches to dashboard after adding food

### History 📋
- ✅ **Historical Data** - View all past calorie entries organized by date
- ✅ **Statistics** - See average daily intake, total entries, and highest day
- ✅ **Time Filters** - Filter by all time, last 7 days, or last 30 days
- ✅ **Daily Breakdown** - Clear view of calories consumed each day

### Settings ⚙️
- ✅ **Daily Goal Management** - Update your calorie goal anytime
- ✅ **Quick Food Library** - Create and manage your quick add foods
- ✅ **Data Export** - Export all your data as JSON for backup
- ✅ **Data Management** - Clear all data with safety confirmations
- ✅ **App Information** - View app details and usage instructions

### Core Features
- ✅ **Persistent Storage** - All data is saved in browser localStorage and persists across sessions
- ✅ **Automatic Daily Reset** - Foods automatically reset when a new day begins
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ✅ **No Dependencies** - Pure vanilla JavaScript, HTML, and CSS (no frameworks or external libraries)
- ✅ **Multi-page Navigation** - Clean tab-based navigation between features
- ✅ **Delete Foods** - Remove individual food items from your daily log

## Usage

### Opening the App
Simply open `index.html` in your web browser. No server or build process required.

### Navigation
The app features a tab-based navigation at the top with four main sections:
- **Dashboard** - View today's progress and meal breakdown
- **Log Meal** - Add new foods or use quick add buttons
- **History** - Review past entries and statistics
- **Settings** - Configure goals, quick foods, and data

### Dashboard 📊
1. View your daily calorie summary at the top
2. Check the progress bar to see how close you are to your goal
3. See foods organized by meal type (Breakfast, Lunch, Dinner, Snacks)
4. Delete individual foods using the delete button
5. Click "Reset Day" to clear all entries

### Log Meal ➕
**Manual Entry:**
1. Enter the food name (e.g., "Apple", "Chicken Breast")
2. Enter the calories for that food item
3. Select the meal type (Breakfast, Lunch, Dinner, or Snack)
4. Click "Add Food" button
5. You'll automatically return to the Dashboard

**Quick Add:**
1. Scroll down to see your saved quick foods
2. Click any quick food button to instantly add it as a snack
3. The food is added and you return to Dashboard

### History 📋
1. View all your food entries sorted by date (newest first)
2. See statistics: average daily intake, total entries, and highest calorie day
3. Filter by:
   - **All Time** - See all recorded data
   - **Last 7 Days** - Recent week summary
   - **Last 30 Days** - Monthly overview
4. Click any date to see the calorie total for that day

### Settings ⚙️
**Daily Goal:**
1. Enter your target daily calories (default: 2000)
2. Click "Save Goal" to update
3. Your goal will be saved and used for all calculations

**Quick Foods:**
1. See your current quick foods list
2. Click "Delete" to remove foods you don't use
3. Add new quick foods:
   - Enter food name and calories
   - Click "Add" button
   - Foods appear immediately in Log Meal section

**Data Management:**
- **Export Data** - Downloads a JSON file with all your food history, goals, and settings
- **Clear All Data** - Deletes everything (requires confirmation)

### Tracking Progress
- **Dashboard Bar Colors:**
  - Green/Purple: On track
  - Orange: Approaching goal (80%+)
  - Red: Over goal (100%+)

## Technical Details

### Architecture
- **HTML** (`index.html`): Semantic markup with multi-page structure and form inputs
- **CSS** (`styles.css`): Pure CSS styling with gradients, flexbox, grid, and responsive design
- **JavaScript** (`script.js`): ES6 class-based application with multi-page routing

### Pages
1. **Dashboard** - Displays today's progress and meal breakdown
2. **Log Meal** - Form for adding foods and quick add buttons
3. **History** - Statistics and historical data with filtering
4. **Settings** - Configuration for goals, quick foods, and data management

### Data Storage
All data is stored in the browser's localStorage in three separate keys:
- `calorieTrackerFoods`: Array of food objects
- `calorieTrackerGoal`: User's daily calorie goal
- `calorieTrackerQuickFoods`: Array of quick food presets

### Food Object Structure
```javascript
{
  id: 1234567890,           // Timestamp ID
  name: "Apple",            // Food name
  calories: 95,             // Calorie count
  mealType: "breakfast",    // Meal type (breakfast, lunch, dinner, snack)
  date: "Sat May 24 2026"   // Date string
}
```

### Quick Food Object Structure
```javascript
{
  id: 1234567890,      // Timestamp ID
  name: "Apple",       // Food name
  calories: 95         // Calorie count
}
```

### Key Features
- **Multi-page Navigation**: Tab-based routing without page reloads
- **Smart Daily Reset**: Automatically detects new days and clears old data
- **Data Export**: JSON export for backup and analysis
- **Default Quick Foods**: Comes with 6 pre-loaded quick foods

## Browser Compatibility

Works with all modern browsers that support:
- ES6 JavaScript
- localStorage API
- CSS Grid and Flexbox
- CSS Gradients

Tested on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Tips

1. **Meal Planning**: Use the daily goal feature to set realistic targets based on your nutritional needs
2. **Accuracy**: Try to add foods as soon as you eat them for better tracking
3. **Backup**: Your data is stored locally - clearing browser data will delete your food history
4. **Mobile Friendly**: The app is fully responsive and works great on mobile devices

## File Structure

```
calorie-tracker/
├── index.html      # Main HTML file
├── styles.css      # Styling (vanilla CSS)
├── script.js       # Application logic (vanilla JS)
└── README.md       # Documentation
```

## No External Dependencies

This app uses:
- ❌ No frameworks (React, Vue, Angular, etc.)
- ❌ No CSS framework (Tailwind, Bootstrap, etc.)
- ❌ No build tools (Webpack, Rollup, etc.)
- ❌ No backend (Node.js, Python, etc.)
- ✅ Pure HTML, CSS, and JavaScript
- ✅ Browser's built-in localStorage API

## License

This project is open source and available for personal and commercial use.

## Future Enhancement Ideas

- Export data to CSV
- Charts and statistics view
- Multiple daily entries
- Food database/search
- Barcode scanning
- Nutrition macros tracking
- Dark mode
- Multi-language support
