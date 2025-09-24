// Application Data
const appData = {
  powerData: {
    solar: {
      currentKW: 15.2,
      dailyKWh: 89.5,
      percentage: 76
    },
    wind: {
      currentKW: 8.7,
      dailyKWh: 45.2,
      percentage: 43
    },
    total: {
      currentKW: 23.9,
      dailyKWh: 134.7,
      percentage: 85
    }
  },
  batteryData: {
    percentage: 78,
    health: "Good",
    chargingRate: 5.2,
    status: "Charging"
  },
  consumptionData: {
    currentLoad: 18.9,
    loadPercentage: 75,
    surplus: 5.0,
    breakdown: {
      households: 65,
      school: 15,
      clinic: 10,
      shops: 10
    }
  },
  systemHealth: {
    inverterStatus: "Active",
    gridConnection: "Unstable",
    activeAlerts: 2
  },
  alerts: [
    {
      type: "critical",
      title: "Inverter Fault",
      message: "Inverter 2 not responding",
      time: "2 hours ago",
      status: "Active"
    },
    {
      type: "warning",
      title: "Grid Connection",
      message: "Grid connectivity unstable", 
      time: "3 hours ago",
      status: "Active"
    },
    {
      type: "resolved",
      title: "Low Battery",
      message: "Battery level below 20%",
      time: "5 hours ago",
      status: "Resolved"
    }
  ],
  villages: [
    {name: "Village A - Rajasthan", status: "Online", generation: 23.9},
    {name: "Village B - Gujarat", status: "Online", generation: 18.5},
    {name: "Village C - Tamil Nadu", status: "Offline", generation: 0.0},
    {name: "Village D - Karnataka", status: "Online", generation: 21.2}
  ],
  historicalData: {
    hourly: [12.5, 18.3, 22.1, 28.4, 31.2, 29.8, 26.5, 23.1, 19.7, 15.2, 11.8, 8.4],
    labels: ["6AM", "7AM", "8AM", "9AM", "10AM", "11AM", "12PM", "1PM", "2PM", "3PM", "4PM", "5PM"]
  },
  user: {
    name: "Raj Kumar",
    id: "OP001",
    role: "Community Operator",
    contact: "+91-9876543210",
    location: "Village A - Rajasthan"
  }
};

// Global variables
let currentUser = null;
let powerChart = null;
let comparisonChart = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize Application
function initializeApp() {
  setupEventListeners();
  updateLastUpdateTime();
  
  // Update time every minute
  setInterval(updateLastUpdateTime, 60000);
  
  // Simulate real-time data updates every 10 seconds
  setInterval(simulateDataUpdates, 10000);
}

// Setup Event Listeners
function setupEventListeners() {
  // Authentication
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  // Logout
  const logoutBtn = document.getElementById('logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
  
  // Navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const module = this.getAttribute('data-module');
      if (module) {
        switchModule(module);
      }
    });
  });
  
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Export buttons
  const exportPdf = document.getElementById('export-pdf');
  const exportExcel = document.getElementById('export-excel');
  
  if (exportPdf) {
    exportPdf.addEventListener('click', () => simulateExport('PDF'));
  }
  
  if (exportExcel) {
    exportExcel.addEventListener('click', () => simulateExport('Excel'));
  }
  
  // Help and support buttons
  const helpBtn = document.getElementById('help-btn');
  const forgotPassword = document.getElementById('forgot-password');
  
  if (helpBtn) {
    helpBtn.addEventListener('click', () => showMessage('Help system is available 24/7. Contact: +91-1800-MICROGRID'));
  }
  
  if (forgotPassword) {
    forgotPassword.addEventListener('click', () => showMessage('Password reset link will be sent to your registered mobile number.'));
  }
  
  // Feedback form
  const feedbackForm = document.querySelector('.feedback-form');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showMessage('Feedback submitted successfully. Thank you for your input!');
      this.reset();
    });
  }
  
  // Support buttons
  const supportButtons = document.querySelectorAll('.support-options .btn');
  supportButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const text = this.textContent.trim();
      if (text.includes('Call')) {
        showMessage('Connecting to technician support...');
      } else if (text.includes('Report')) {
        showMessage('Issue reporting form opened.');
      } else if (text.includes('WhatsApp')) {
        showMessage('Redirecting to WhatsApp support...');
      }
    });
  });
}

// Handle Login
function handleLogin(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const operatorId = formData.get('operator-id');
  const password = formData.get('password');
  const role = formData.get('role');
  const location = formData.get('posting-location');
  
  // Simple validation
  if (!operatorId || !password || !role || !location) {
    showMessage('Please fill in all required fields.', 'error');
    return;
  }
  
  // Simulate authentication
  if (password.length < 4) {
    showMessage('Invalid credentials. Please try again.', 'error');
    return;
  }
  
  // Set current user
  currentUser = {
    id: operatorId,
    name: appData.user.name,
    role: role,
    location: location
  };
  
  // Update UI
  document.getElementById('user-name').textContent = currentUser.name;
  document.getElementById('user-role').textContent = currentUser.role;
  
  // Show admin panel if admin/technician
  if (role === 'Admin' || role === 'Technician') {
    document.querySelector('.admin-only').classList.add('show');
  }
  
  // Switch to main app
  document.getElementById('auth-module').classList.remove('active');
  document.getElementById('main-app').classList.add('active');
  
  // Initialize dashboard
  switchModule('dashboard');
  
  showMessage('Login successful! Welcome to the Microgrid Monitor.', 'success');
}

// Handle Logout
function handleLogout() {
  currentUser = null;
  
  // Hide admin panel
  document.querySelector('.admin-only').classList.remove('show');
  
  // Switch to auth module
  document.getElementById('main-app').classList.remove('active');
  document.getElementById('auth-module').classList.add('active');
  
  // Reset form
  document.getElementById('login-form').reset();
  
  showMessage('Logged out successfully.', 'success');
}

// Switch Module
function switchModule(moduleName) {
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  document.querySelector(`[data-module="${moduleName}"]`).classList.add('active');
  
  // Update content
  document.querySelectorAll('.content-module').forEach(module => {
    module.classList.remove('active');
  });
  
  document.getElementById(`${moduleName}-module`).classList.add('active');
  
  // Initialize module-specific content
  if (moduleName === 'dashboard') {
    initializeDashboard();
  } else if (moduleName === 'reports') {
    initializeReports();
  }
}

// Initialize Dashboard
function initializeDashboard() {
  updateDashboardData();
  initializePowerChart();
}

// Update Dashboard Data
function updateDashboardData() {
  // Power generation data
  document.getElementById('solar-kw').textContent = `${appData.powerData.solar.currentKW} kW`;
  document.getElementById('solar-kwh').textContent = `${appData.powerData.solar.dailyKWh} kWh today`;
  document.querySelector('.solar-gauge').style.width = `${appData.powerData.solar.percentage}%`;
  
  document.getElementById('wind-kw').textContent = `${appData.powerData.wind.currentKW} kW`;
  document.getElementById('wind-kwh').textContent = `${appData.powerData.wind.dailyKWh} kWh today`;
  document.querySelector('.wind-gauge').style.width = `${appData.powerData.wind.percentage}%`;
  
  document.getElementById('total-kw').textContent = `${appData.powerData.total.currentKW} kW`;
  document.getElementById('total-kwh').textContent = `${appData.powerData.total.dailyKWh} kWh today`;
  document.querySelector('.total-gauge').style.width = `${appData.powerData.total.percentage}%`;
  
  // Battery data
  document.getElementById('battery-percentage').textContent = `${appData.batteryData.percentage}%`;
  document.getElementById('battery-level').style.height = `${appData.batteryData.percentage}%`;
  document.getElementById('battery-health').textContent = appData.batteryData.health;
  document.getElementById('charging-status').textContent = `⬆️ ${appData.batteryData.status} ${appData.batteryData.chargingRate} kW`;
  
  // Consumption data
  document.getElementById('current-load').textContent = appData.consumptionData.currentLoad;
  document.getElementById('surplus-deficit').textContent = `+${appData.consumptionData.surplus} kW`;
  
  // Update circular gauge
  const gauge = document.querySelector('.circular-gauge');
  const percentage = appData.consumptionData.loadPercentage;
  const degrees = (percentage / 100) * 270; // 270 degrees for 100%
  gauge.style.background = `conic-gradient(var(--color-primary) 0deg ${degrees}deg, var(--color-secondary) ${degrees}deg 360deg)`;
  
  // System health
  document.getElementById('alert-count').textContent = `${appData.systemHealth.activeAlerts} Issues`;
}

// Initialize Power Chart
function initializePowerChart() {
  const ctx = document.getElementById('power-chart');
  if (!ctx) return;
  
  if (powerChart) {
    powerChart.destroy();
  }
  
  powerChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: appData.historicalData.labels,
      datasets: [
        {
          label: 'Solar Power',
          data: appData.historicalData.hourly.map(val => val * 0.6), // 60% solar
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          tension: 0.4
        },
        {
          label: 'Wind Power',
          data: appData.historicalData.hourly.map(val => val * 0.4), // 40% wind
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          tension: 0.4
        },
        {
          label: 'Total Power',
          data: appData.historicalData.hourly,
          borderColor: '#5D878F',
          backgroundColor: 'rgba(93, 135, 143, 0.1)',
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Power Generation Over Time'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Power (kW)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Time'
          }
        }
      }
    }
  });
}

// Initialize Reports
function initializeReports() {
  initializeComparisonChart();
}

// Initialize Comparison Chart
function initializeComparisonChart() {
  const ctx = document.getElementById('comparison-chart');
  if (!ctx) return;
  
  if (comparisonChart) {
    comparisonChart.destroy();
  }
  
  const generateConsumption = appData.historicalData.hourly.map(val => val * 0.85);
  
  comparisonChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: appData.historicalData.labels,
      datasets: [
        {
          label: 'Generation',
          data: appData.historicalData.hourly,
          backgroundColor: '#1FB8CD',
          borderColor: '#1FB8CD',
          borderWidth: 1
        },
        {
          label: 'Consumption',
          data: generateConsumption,
          backgroundColor: '#FFC185',
          borderColor: '#FFC185',
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Generation vs Consumption Comparison'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Energy (kWh)'
          }
        }
      }
    }
  });
}

// Toggle Theme
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.getElementById('theme-toggle');
  
  if (body.getAttribute('data-theme') === 'dark') {
    body.removeAttribute('data-theme');
    themeToggle.textContent = '🌙 Dark Mode';
  } else {
    body.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️ Light Mode';
  }
}

// Simulate Data Updates
function simulateDataUpdates() {
  // Small random variations
  const solarVariation = (Math.random() - 0.5) * 2; // ±1 kW
  const windVariation = (Math.random() - 0.5) * 1.5; // ±0.75 kW
  
  appData.powerData.solar.currentKW = Math.max(0, appData.powerData.solar.currentKW + solarVariation);
  appData.powerData.wind.currentKW = Math.max(0, appData.powerData.wind.currentKW + windVariation);
  appData.powerData.total.currentKW = appData.powerData.solar.currentKW + appData.powerData.wind.currentKW;
  
  // Update percentages
  appData.powerData.solar.percentage = Math.min(100, (appData.powerData.solar.currentKW / 20) * 100);
  appData.powerData.wind.percentage = Math.min(100, (appData.powerData.wind.currentKW / 20) * 100);
  appData.powerData.total.percentage = Math.min(100, (appData.powerData.total.currentKW / 30) * 100);
  
  // Battery variation
  const batteryChange = (Math.random() - 0.5) * 2;
  appData.batteryData.percentage = Math.max(10, Math.min(100, appData.batteryData.percentage + batteryChange));
  
  // Load variation
  const loadVariation = (Math.random() - 0.5) * 3;
  appData.consumptionData.currentLoad = Math.max(5, appData.consumptionData.currentLoad + loadVariation);
  appData.consumptionData.surplus = appData.powerData.total.currentKW - appData.consumptionData.currentLoad;
  
  // Update UI if dashboard is active
  if (document.getElementById('dashboard-module').classList.contains('active')) {
    updateDashboardData();
  }
  
  updateLastUpdateTime();
}

// Update Last Update Time
function updateLastUpdateTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
  
  const updateElement = document.getElementById('last-update-time');
  if (updateElement) {
    updateElement.textContent = timeString;
  }
}

// Simulate Export
function simulateExport(type) {
  showMessage(`${type} export started. Download will begin shortly...`, 'success');
  
  // Simulate download delay
  setTimeout(() => {
    showMessage(`${type} report downloaded successfully!`, 'success');
  }, 2000);
}

// Show Message (Toast-like notification)
function showMessage(message, type = 'info') {
  // Remove existing messages
  const existingMessages = document.querySelectorAll('.toast-message');
  existingMessages.forEach(msg => msg.remove());
  
  const toast = document.createElement('div');
  toast.className = `toast-message status status--${type === 'error' ? 'error' : type === 'success' ? 'success' : 'info'}`;
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    padding: 12px 16px;
    border-radius: 8px;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Animate in
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
  });
  
  // Remove after 4 seconds
  setTimeout(() => {
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Language Support (basic implementation)
const translations = {
  en: {
    'dashboard': 'Dashboard',
    'reports': 'Reports & Analytics',
    'alerts': 'Alerts & Notifications'
  },
  hi: {
    'dashboard': 'डैशबोर्ड',
    'reports': 'रिपोर्ट और विश्लेषण',
    'alerts': 'अलर्ट और सूचनाएं'
  }
  // Add more languages as needed
};

// Switch Language (basic implementation)
function switchLanguage(lang) {
  // This would update all text content based on selected language
  // For now, just show a message
  showMessage(`Language switched to ${lang.toUpperCase()}`, 'success');
}

// Initialize tooltips and other interactive elements
function initializeInteractiveElements() {
  // Add hover effects for power cards
  const powerCards = document.querySelectorAll('.power-card');
  powerCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // Add click handlers for system controls
  const switches = document.querySelectorAll('.switch input');
  switches.forEach(switchEl => {
    switchEl.addEventListener('change', function() {
      const label = this.closest('.control-item').querySelector('.control-label').textContent;
      const status = this.checked ? 'ON' : 'OFF';
      showMessage(`${label} turned ${status}`, this.checked ? 'success' : 'warning');
    });
  });
}

// Call this after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeInteractiveElements();
});

// Export functions for global access
window.microgridApp = {
  switchModule,
  toggleTheme,
  simulateExport,
  showMessage
};