// Login Function


function login() {


    let username = document.getElementById("username").value;


    if(username === "") {
        alert("Please enter username");
        return;
    }


    // Save user session
    localStorage.setItem("dashboardUser", username);


    showDashboard();
}


// Logout Function


document.getElementById("logoutBtn").addEventListener("click", function(){


    localStorage.removeItem("dashboardUser");


    document.getElementById("dashboardContent").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
});


// Show Dashboard


function showDashboard(){


    let user = localStorage.getItem("dashboardUser");


    if(user){


        document.getElementById("welcomeUser").innerText =
            "Welcome, " + user;


        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboardContent").style.display = "block";


        loadCharts();
    }
}


// Load Charts


function loadCharts(){


    // Bar Chart


    const barCtx = document.getElementById('barChart');


    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue',
                data: [1200, 1900, 3000, 2500, 4200, 5000],
                backgroundColor: '#2563eb'
            }]
        }
    });


    // Line Chart


    const lineCtx = document.getElementById('lineChart');


    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            datasets: [{
                label: 'Active Users',
                data: [120, 190, 300, 500, 200, 350],
                borderColor: '#10b981',
                fill: false,
                tension: 0.4
            }]
        }
    });
}

function showSection(sectionId) {

    let sections = document.querySelectorAll('.content-section');

    sections.forEach(section => {
        section.style.display = 'none';
    });

    document.getElementById(sectionId).style.display = 'block';
}

// Check Session on Page Load


window.onload = function(){
    showDashboard();
}
