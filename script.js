// Calorie Tracker App - Multi-page version
class CalorieTracker {
    constructor() {
        this.foods = this.loadFromStorage() || [];
        this.dailyGoal = this.loadGoalFromStorage() || 2000;
        this.quickFoods = this.loadQuickFoodsFromStorage() || this.getDefaultQuickFoods();
        this.currentPage = 'dashboard';
        this.initializeElements();
        this.attachEventListeners();
        this.render();
    }

    // Default quick foods
    getDefaultQuickFoods() {
        return [
            { id: 1, name: 'Apple', calories: 95 },
            { id: 2, name: 'Banana', calories: 105 },
            { id: 3, name: 'Eggs', calories: 155 },
            { id: 4, name: 'Chicken Breast', calories: 165 },
            { id: 5, name: 'Rice', calories: 206 },
            { id: 6, name: 'Bread', calories: 79 }
        ];
    }

    // Elements
    initializeElements() {
        // Navigation
        this.navBtns = document.querySelectorAll('.nav-btn');

        // Form elements
        this.foodForm = document.getElementById('foodForm');
        this.foodNameInput = document.getElementById('foodName');
        this.foodCaloriesInput = document.getElementById('foodCalories');
        this.mealTypeSelect = document.getElementById('mealType');

        // Dashboard elements
        this.totalCaloriesDisplay = document.getElementById('totalCalories');
        this.remainingCaloriesDisplay = document.getElementById('remainingCalories');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.resetBtn = document.getElementById('resetBtn');
        this.goalDisplay = document.getElementById('goalDisplay');

        // Meal lists
        this.breakfastList = document.getElementById('breakfastList');
        this.lunchList = document.getElementById('lunchList');
        this.dinnerList = document.getElementById('dinnerList');
        this.snackList = document.getElementById('snackList');

        // Meal totals
        this.breakfastTotal = document.getElementById('breakfastTotal');
        this.lunchTotal = document.getElementById('lunchTotal');
        this.dinnerTotal = document.getElementById('dinnerTotal');
        this.snackTotal = document.getElementById('snackTotal');

        // Settings elements
        this.settingsGoalInput = document.getElementById('settingsGoalInput');
        this.saveGoalBtn = document.getElementById('saveGoalBtn');
        this.addQuickFoodBtn = document.getElementById('addQuickFoodBtn');
        this.quickFoodName = document.getElementById('quickFoodName');
        this.quickFoodCalories = document.getElementById('quickFoodCalories');
        this.quickFoodsContainer = document.getElementById('quickFoodsContainer');
        this.exportDataBtn = document.getElementById('exportDataBtn');
        this.clearAllBtn = document.getElementById('clearAllBtn');

        // History elements
        this.historyFilter = document.getElementById('historyFilter');
        this.historyList = document.getElementById('historyList');
        this.averageCalories = document.getElementById('averageCalories');
        this.totalEntries = document.getElementById('totalEntries');
        this.highestDay = document.getElementById('highestDay');

        // Quick add grid
        this.quickAddGrid = document.getElementById('quickAddGrid');

        // Set initial values
        this.settingsGoalInput.value = this.dailyGoal;
    }

    // Event Listeners
    attachEventListeners() {
        // Navigation
        this.navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Food form
        this.foodForm.addEventListener('submit', (e) => this.handleAddFood(e));

        // Dashboard buttons
        this.resetBtn.addEventListener('click', () => this.handleResetDay());

        // Settings buttons
        this.saveGoalBtn.addEventListener('click', () => this.handleSetGoal());
        this.addQuickFoodBtn.addEventListener('click', () => this.handleAddQuickFood());
        this.exportDataBtn.addEventListener('click', () => this.handleExportData());
        this.clearAllBtn.addEventListener('click', () => this.handleClearAllData());

        // History filter
        this.historyFilter.addEventListener('change', () => this.renderHistory());
    }

    // Navigation Handler
    handleNavigation(e) {
        const btn = e.currentTarget;
        const page = btn.dataset.page;

        // Update active button
        this.navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update page visibility
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(`${page}-page`).classList.add('active');

        this.currentPage = page;

        // Render specific page content
        if (page === 'history') {
            this.renderHistory();
        } else if (page === 'settings') {
            this.renderSettingsPage();
        }
    }

    // Add Food Handler
    handleAddFood(e) {
        e.preventDefault();

        const food = {
            id: Date.now(),
            name: this.foodNameInput.value.trim(),
            calories: parseInt(this.foodCaloriesInput.value),
            mealType: this.mealTypeSelect.value,
            date: new Date().toDateString()
        };

        // Check if it's a new day
        if (this.foods.length > 0) {
            const lastFoodDate = this.foods[0].date;
            if (lastFoodDate !== food.date) {
                this.foods = []; // Reset for new day
            }
        }

        this.foods.unshift(food);
        this.saveToStorage();
        this.foodForm.reset();
        this.render();
        this.showSuccessMessage('Food added successfully!');

        // Switch to dashboard
        this.navigateTo('dashboard');
    }

    // Reset Day Handler
    handleResetDay() {
        if (confirm('Are you sure you want to reset today\'s foods? This action cannot be undone.')) {
            this.foods = [];
            this.saveToStorage();
            this.render();
            this.showSuccessMessage('Day reset successfully!');
        }
    }

    // Set Daily Goal Handler
    handleSetGoal() {
        const goal = parseInt(this.settingsGoalInput.value);
        if (goal > 0) {
            this.dailyGoal = goal;
            this.saveGoalToStorage();
            this.render();
            this.showSuccessMessage('Daily goal updated!');
        } else {
            alert('Please enter a valid calorie goal.');
        }
    }

    // Add Quick Food Handler
    handleAddQuickFood() {
        const name = this.quickFoodName.value.trim();
        const calories = parseInt(this.quickFoodCalories.value);

        if (name && calories > 0) {
            const quickFood = {
                id: Date.now(),
                name: name,
                calories: calories
            };
            this.quickFoods.push(quickFood);
            this.saveQuickFoodsToStorage();
            this.renderSettingsPage();
            this.quickFoodName.value = '';
            this.quickFoodCalories.value = '';
            this.showSuccessMessage('Quick food added!');
        } else {
            alert('Please enter valid food name and calories.');
        }
    }

    // Delete Quick Food Handler
    deleteQuickFood(id) {
        this.quickFoods = this.quickFoods.filter(f => f.id !== id);
        this.saveQuickFoodsToStorage();
        this.renderSettingsPage();
        this.renderQuickAddGrid();
        this.showSuccessMessage('Quick food deleted!');
    }

    // Delete Food Handler
    deleteFood(id) {
        if (confirm('Delete this food item?')) {
            this.foods = this.foods.filter(food => food.id !== id);
            this.saveToStorage();
            this.render();
            this.showSuccessMessage('Food deleted!');
        }
    }

    // Export Data Handler
    handleExportData() {
        const data = {
            foods: this.foods,
            dailyGoal: this.dailyGoal,
            quickFoods: this.quickFoods,
            exportDate: new Date().toISOString()
        };
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `calorie-tracker-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        this.showSuccessMessage('Data exported successfully!');
    }

    // Clear All Data Handler
    handleClearAllData() {
        if (confirm('Are you sure you want to delete ALL data? This action cannot be undone.')) {
            if (confirm('This will delete all your food history and settings. Type YES to confirm.')) {
                this.foods = [];
                this.dailyGoal = 2000;
                this.quickFoods = this.getDefaultQuickFoods();
                this.saveToStorage();
                this.saveGoalToStorage();
                this.saveQuickFoodsToStorage();
                this.settingsGoalInput.value = this.dailyGoal;
                this.render();
                this.showSuccessMessage('All data cleared!');
            }
        }
    }

    // Calculate totals
    calculateTotals() {
        const today = new Date().toDateString();
        const todayFoods = this.foods.filter(f => f.date === today);

        return {
            total: todayFoods.reduce((sum, food) => sum + food.calories, 0),
            breakfast: todayFoods
                .filter(f => f.mealType === 'breakfast')
                .reduce((sum, food) => sum + food.calories, 0),
            lunch: todayFoods
                .filter(f => f.mealType === 'lunch')
                .reduce((sum, food) => sum + food.calories, 0),
            dinner: todayFoods
                .filter(f => f.mealType === 'dinner')
                .reduce((sum, food) => sum + food.calories, 0),
            snack: todayFoods
                .filter(f => f.mealType === 'snack')
                .reduce((sum, food) => sum + food.calories, 0)
        };
    }

    // Get all unique dates with totals
    getDailyTotals() {
        const dailyMap = {};
        this.foods.forEach(food => {
            if (!dailyMap[food.date]) {
                dailyMap[food.date] = 0;
            }
            dailyMap[food.date] += food.calories;
        });
        return dailyMap;
    }

    // Render main dashboard
    render() {
        const totals = this.calculateTotals();
        const remaining = Math.max(0, this.dailyGoal - totals.total);
        const progressPercentage = Math.min(100, (totals.total / this.dailyGoal) * 100);

        // Update displays
        this.totalCaloriesDisplay.textContent = totals.total;
        this.remainingCaloriesDisplay.textContent = remaining;
        this.goalDisplay.textContent = this.dailyGoal;
        this.progressFill.style.width = progressPercentage + '%';
        this.progressText.textContent = `${Math.round(progressPercentage)}% of your daily goal`;

        // Update meal totals
        this.breakfastTotal.textContent = `(${totals.breakfast} cal)`;
        this.lunchTotal.textContent = `(${totals.lunch} cal)`;
        this.dinnerTotal.textContent = `(${totals.dinner} cal)`;
        this.snackTotal.textContent = `(${totals.snack} cal)`;

        // Render meal lists
        this.renderMealList('breakfast', this.breakfastList);
        this.renderMealList('lunch', this.lunchList);
        this.renderMealList('dinner', this.dinnerList);
        this.renderMealList('snack', this.snackList);

        // Update progress fill color
        if (progressPercentage > 100) {
            this.progressFill.style.background = '#f56565';
        } else if (progressPercentage > 80) {
            this.progressFill.style.background = '#ed8936';
        } else {
            this.progressFill.style.background = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
        }

        // Render quick add grid and settings page if needed
        this.renderQuickAddGrid();
    }

    // Render individual meal list
    renderMealList(mealType, container) {
        const today = new Date().toDateString();
        const mealFoods = this.foods.filter(food => food.mealType === mealType && food.date === today);

        if (mealFoods.length === 0) {
            container.innerHTML = '<p class="empty-message">No foods added</p>';
            return;
        }

        container.innerHTML = mealFoods
            .map(food => this.createFoodItemHTML(food))
            .join('');

        container.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.dataset.id);
                this.deleteFood(foodId);
            });
        });
    }

    // Render quick add grid
    renderQuickAddGrid() {
        this.quickAddGrid.innerHTML = this.quickFoods
            .map(food => `
                <button class="quick-add-btn" data-id="${food.id}">
                    <span class="quick-add-icon">🍽️</span>
                    <span class="quick-add-name">${this.escapeHtml(food.name)}</span>
                    <span class="quick-add-cal">${food.calories} cal</span>
                </button>
            `)
            .join('');

        this.quickAddGrid.querySelectorAll('.quick-add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                const food = this.quickFoods.find(f => f.id === id);
                if (food) {
                    this.addQuickFood(food);
                }
            });
        });
    }

    // Add quick food to today
    addQuickFood(food) {
        const newFood = {
            id: Date.now(),
            name: food.name,
            calories: food.calories,
            mealType: 'snack',
            date: new Date().toDateString()
        };

        // Check if it's a new day
        if (this.foods.length > 0) {
            const lastFoodDate = this.foods[0].date;
            if (lastFoodDate !== newFood.date) {
                this.foods = [];
            }
        }

        this.foods.unshift(newFood);
        this.saveToStorage();
        this.render();
        this.showSuccessMessage(`${food.name} added!`);
        this.navigateTo('dashboard');
    }

    // Render history page
    renderHistory() {
        const filter = this.historyFilter.value;
        const dailyTotals = this.getDailyTotals();
        const dates = Object.keys(dailyTotals).sort((a, b) => new Date(b) - new Date(a));

        // Filter dates based on selection
        let filteredDates = dates;
        if (filter === 'week') {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            filteredDates = dates.filter(date => new Date(date) >= sevenDaysAgo);
        } else if (filter === 'month') {
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            filteredDates = dates.filter(date => new Date(date) >= thirtyDaysAgo);
        }

        // Calculate stats
        const values = filteredDates.map(date => dailyTotals[date]);
        const average = values.length > 0 ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
        const highest = values.length > 0 ? Math.max(...values) : 0;

        this.averageCalories.textContent = average;
        this.totalEntries.textContent = values.length;
        this.highestDay.textContent = highest;

        // Render history entries
        if (filteredDates.length === 0) {
            this.historyList.innerHTML = '<div class="no-history">No data available for this period</div>';
            return;
        }

        this.historyList.innerHTML = filteredDates
            .map(date => `
                <div class="history-entry">
                    <div>
                        <div class="entry-date">${this.formatDate(date)}</div>
                        <div class="entry-goal">${this.dailyGoal} cal goal</div>
                    </div>
                    <div class="entry-calories">${dailyTotals[date]}</div>
                </div>
            `)
            .join('');
    }

    // Render settings page
    renderSettingsPage() {
        this.quickFoodsContainer.innerHTML = this.quickFoods
            .map(food => `
                <div class="quick-food-item">
                    <span class="quick-food-name">${this.escapeHtml(food.name)}</span>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span class="quick-food-cal">${food.calories} cal</span>
                        <button class="quick-food-delete" data-id="${food.id}">Delete</button>
                    </div>
                </div>
            `)
            .join('');

        this.quickFoodsContainer.querySelectorAll('.quick-food-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                this.deleteQuickFood(id);
            });
        });
    }

    // Create food item HTML
    createFoodItemHTML(food) {
        return `
            <div class="food-item">
                <div class="food-info">
                    <div class="food-name">${this.escapeHtml(food.name)}</div>
                    <div class="food-calories">${food.calories} calories</div>
                </div>
                <div class="food-actions">
                    <button class="btn-delete" data-id="${food.id}">Delete</button>
                </div>
            </div>
        `;
    }

    // Format date nicely
    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (dateString === today.toDateString()) {
            return 'Today';
        } else if (dateString === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        }
    }

    // Navigate to page
    navigateTo(page) {
        const btn = document.querySelector(`[data-page="${page}"]`);
        if (btn) {
            btn.click();
        }
    }

    // Escape HTML
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    // LocalStorage Methods
    saveToStorage() {
        localStorage.setItem('calorieTrackerFoods', JSON.stringify(this.foods));
    }

    loadFromStorage() {
        const data = localStorage.getItem('calorieTrackerFoods');
        return data ? JSON.parse(data) : null;
    }

    saveGoalToStorage() {
        localStorage.setItem('calorieTrackerGoal', JSON.stringify(this.dailyGoal));
    }

    loadGoalFromStorage() {
        const data = localStorage.getItem('calorieTrackerGoal');
        return data ? JSON.parse(data) : null;
    }

    saveQuickFoodsToStorage() {
        localStorage.setItem('calorieTrackerQuickFoods', JSON.stringify(this.quickFoods));
    }

    loadQuickFoodsFromStorage() {
        const data = localStorage.getItem('calorieTrackerQuickFoods');
        return data ? JSON.parse(data) : null;
    }

    // Success message
    showSuccessMessage(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Add animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    new CalorieTracker();
});
