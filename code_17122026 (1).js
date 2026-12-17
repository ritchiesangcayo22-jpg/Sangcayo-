// Show / Hide Forms
function showRegister(){
    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('registerBox').classList.remove('hidden');
}

function showLogin(){
    document.getElementById('registerBox').classList.add('hidden');
    document.getElementById('loginBox').classList.remove('hidden');
}

// Register
function register(){
    const fullname = document.getElementById('fullname').value.trim();
    const username = document.getElementById('username').value.trim();
    const idno = document.getElementById('idno').value.trim();
    const regEmail = document.getElementById('regEmail').value.trim();
    const regPass = document.getElementById('regPass').value;
    const confirmPass = document.getElementById('confirmPass').value;

    if(!fullname || !username || !idno || !regEmail || !regPass){
        alert("Please fill all fields!");
        return;
    }

    if(regPass !== confirmPass){
        alert("Passwords do NOT match!");
        return;
    }

    let users = JSON.parse(localStorage.getItem('students')) || [];

    const exist = users.some(u => u.username === username || u.idno === idno || u.email === regEmail);
    if(exist){
        alert("Username, ID, or Email already exists!");
        return;
    }

    users.push({
        fullname,
        username,
        idno,
        email: regEmail,
        password: regPass
    });

    localStorage.setItem('students', JSON.stringify(users));
    alert("Account Created Successfully!");
    showLogin();
}

// Email Login
function login(){
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value;
    let users = JSON.parse(localStorage.getItem('students')) || [];

    const found = users.find(u => u.email === email && u.password === pass);
    if(found){
        localStorage.setItem('currentUser', JSON.stringify(found));
        loadDashboard();
    }else{
        alert("Invalid Email or Password!");
    }
}

// Simulated Google Login
function simulateGoogleLogin(){
    alert("✅ Simulated Google Sign-in successful!\n(Real Google OAuth requires a backend/server)");
    const dummyUser = {
        fullname: "Google User",
        username: "googleuser",
        idno: "GOOGLE-001",
        email: "user@gmail.com"
    };
    localStorage.setItem('currentUser', JSON.stringify(dummyUser));
    loadDashboard();
}

// Load Dashboard
function loadDashboard(){
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if(!user) return;

    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('registerBox').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');

    document.getElementById('dispName').innerText = user.fullname;
    document.getElementById('dispUser').innerText = user.username;
    document.getElementById('dispID').innerText = user.idno;
    document.getElementById('dispEmail').innerText = user.email;
}

// Logout
function logout(){
    localStorage.removeItem('currentUser');
    document.getElementById('dashboard').classList.add('hidden');
    showLogin();
}

// Auto-load if already logged in
window.onload = function(){
    if(localStorage.getItem('currentUser')){
        loadDashboard();
    }
}
