// Global Chart Instances
let myBarChart;
let myLineChart;

// Check Theme on Load
function initTheme() {
    let theme = localStorage.getItem("dashboardTheme") || "light";
    document.documentElement.setAttribute("data-theme", theme);
    
    // Update theme icon initially
    const themeIcon = document.getElementById("themeIcon");
    if(themeIcon && theme === "dark") {
        themeIcon.setAttribute("data-lucide", "sun");
    }

    document.getElementById("themeToggle").addEventListener("click", () => {
        let currentTheme = document.documentElement.getAttribute("data-theme");
        let newTheme = currentTheme === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("dashboardTheme", newTheme);
        
        // Toggle icon
        if(themeIcon) {
            themeIcon.setAttribute("data-lucide", newTheme === "dark" ? "sun" : "moon");
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    });
}

// Sidebar Mobile Toggle
function initSidebar() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    function toggleSidebar() {
        sidebar.classList.toggle("open");
        overlay.classList.toggle("show");
    }

    hamburgerBtn.addEventListener("click", toggleSidebar);
    overlay.addEventListener("click", toggleSidebar);

    // Close sidebar when a menu item is clicked on mobile
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            if (window.innerWidth <= 900) {
                sidebar.classList.remove("open");
                overlay.classList.remove("show");
            }
        });
    });
}

// Password Visibility Toggle
function initPasswordToggle() {
    const toggleBtn = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                toggleBtn.innerHTML = '<i data-lucide="eye-off" id="passwordEye"></i>';
            } else {
                passwordInput.type = "password";
                toggleBtn.innerHTML = '<i data-lucide="eye" id="passwordEye"></i>';
            }
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    }
}

// Customer Search
function initCustomerSearch() {
    const searchInput = document.getElementById("customerSearch");
    const tableRows = document.querySelectorAll("#customerTable tbody tr");

    if (searchInput) {
        searchInput.addEventListener("keyup", function() {
            let filter = this.value.toLowerCase();
            tableRows.forEach(row => {
                let text = row.innerText.toLowerCase();
                row.style.display = text.includes(filter) ? "" : "none";
            });
        });
    }
}

// Settings Mock Save
function saveSettings() {
    let btn = document.querySelector(".save-btn");
    btn.innerText = "Saved!";
    btn.style.background = "#10b981";
    setTimeout(() => {
        btn.innerText = "Save Changes";
        btn.style.background = "";
    }, 2000);
}

// Login Function
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("loginError");

    if(username === "" || password === "") {
        errorMsg.innerText = "Please enter both username and password";
        errorMsg.style.display = "block";
        return;
    }

    if (password !== "admin123") {
        errorMsg.innerText = "Invalid password. Hint: admin123";
        errorMsg.style.display = "block";
        return;
    }

    errorMsg.style.display = "none";
    localStorage.setItem("dashboardUser", username);
    showDashboard();
}

// Logout Function
document.getElementById("logoutBtn").addEventListener("click", function(){
    localStorage.removeItem("dashboardUser");
    document.getElementById("dashboardContent").style.display = "none";
    document.getElementById("analytics").style.display = "none";
    document.getElementById("customers").style.display = "none";
    document.getElementById("reports").style.display = "none";
    document.getElementById("settings").style.display = "none";
    document.getElementById("loginBox").style.display = "flex";
});

// Show Dashboard
function showDashboard(){
    let user = localStorage.getItem("dashboardUser");
    if(user){
        document.getElementById("welcomeUser").innerText = "Welcome, " + user;
        document.getElementById("loginBox").style.display = "none";
        
        showSection('dashboardContent', document.querySelector('.menu li'));
        loadCharts();
    }
}

// Section Navigation
function showSection(sectionId, element) {
    let sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });

    let target = document.getElementById(sectionId);
    if(target) target.style.display = 'block';

    if (element) {
        let items = document.querySelectorAll('.menu li');
        items.forEach(item => item.classList.remove('active'));
        element.classList.add('active');
    }
}

// Load Charts
function loadCharts(){
    if (myBarChart) myBarChart.destroy();
    if (myLineChart) myLineChart.destroy();

    const barCtx = document.getElementById('barChart');
    if(barCtx) {
        const ctx = barCtx.getContext('2d');
        const gradientBar = ctx.createLinearGradient(0, 0, 0, 400);
        gradientBar.addColorStop(0, 'rgba(99, 102, 241, 1)');
        gradientBar.addColorStop(1, 'rgba(99, 102, 241, 0.4)');

        myBarChart = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [1200, 1900, 3000, 2500, 4200, 5000],
                    backgroundColor: gradientBar,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { grid: { display: false } },
                    y: { grid: { borderDash: [5, 5] }, beginAtZero: true }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                }
            }
        });
    }

    const lineCtx = document.getElementById('lineChart');
    if(lineCtx) {
        const ctx = lineCtx.getContext('2d');
        const gradientLine = ctx.createLinearGradient(0, 0, 0, 400);
        gradientLine.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
        gradientLine.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

        myLineChart = new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                datasets: [{
                    label: 'Active Users',
                    data: [120, 190, 300, 500, 200, 350],
                    borderColor: '#10b981',
                    backgroundColor: gradientLine,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#10b981',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { grid: { display: false } },
                    y: { grid: { borderDash: [5, 5] }, beginAtZero: true }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                }
            }
        });
        
        // Dynamic Chart Updates (Simulating Live Traffic)
        if (!window.chartInterval) {
            window.chartInterval = setInterval(() => {
                if (myLineChart) {
                    let dataArray = myLineChart.data.datasets[0].data;
                    let lastValue = dataArray[dataArray.length - 1];
                    let randomFluctuation = Math.floor(Math.random() * 40) - 20; // -20 to +20
                    let newValue = Math.max(100, lastValue + randomFluctuation); // Keep it above 100
                    
                    dataArray[dataArray.length - 1] = newValue;
                    myLineChart.update();
                }
            }, 3000); // Every 3 seconds
        }
    }
}

// Initialize Everything on Load
window.onload = function(){
    initTheme();
    initSidebar();
    initPasswordToggle();
    initCustomerSearch();
    showDashboard();
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}
