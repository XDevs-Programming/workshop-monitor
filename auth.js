const loginScreen =
    document.getElementById('loginScreen');

const dashboardContainer =
    document.getElementById('dashboardContainer');

const loginButton =
    document.getElementById('loginButton');

const logoutButton =
    document.getElementById('logoutButton');

const usernameInput =
    document.getElementById('username');

const passwordInput =
    document.getElementById('password');

const loginError =
    document.getElementById('loginError');

// ==========================
// INDUSTRIAL USERS
// ==========================

const users = {
    admin: {
        password: 'admin123',
        role: 'admin'
    },
    engineer: {
        password: 'engineer123',
        role: 'engineer'
    },
    viewer: {
        password: 'view123',
        role: 'viewer'
    }
};

let currentUser = null;

// ==========================
// LOGIN
// ==========================

loginButton.addEventListener('click', () => {

    const username = usernameInput.value;
    const password = passwordInput.value;

    const user = users[username];

    if (user && user.password === password) {

        currentUser = {
            username,
            role: user.role
        };

        localStorage.setItem(
            'session',
            JSON.stringify(currentUser)
        );

        loginScreen.classList.add('hidden');
        dashboardContainer.classList.remove('hidden');

        applyPermissions(user.role);

    } else {

        loginError.style.display = 'block';
    }
});

// ==========================
// LOGOUT
// ==========================

logoutButton.addEventListener('click', () => {

    localStorage.removeItem('session');
    location.reload();
});

// ==========================
// AUTO LOGIN
// ==========================

const saved =
    JSON.parse(localStorage.getItem('session'));

if (saved) {

    currentUser = saved;

    loginScreen.classList.add('hidden');
    dashboardContainer.classList.remove('hidden');

    applyPermissions(saved.role);
}

// ==========================
// ROLE PERMISSIONS
// ==========================

function applyPermissions(role) {

    // ALWAYS re-enable everything first
    document.querySelectorAll('button').forEach(btn => {
        btn.disabled = false;
        btn.style.opacity = 1;
    });

    // =========================
    // VIEWER (read-only)
    // =========================
    if (role === 'viewer') {

        document.querySelectorAll('.danger-btn, .warning-btn')
            .forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = 0.4;
            });
    }

    // =========================
    // ENGINEER (limited control)
    // =========================
    if (role === 'engineer') {

        document.querySelectorAll('.danger-btn')
            .forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = 0.4;
            });
    }

    // =========================
    // ADMIN (full access)
    // =========================
    if (role === 'admin') {
        // nothing blocked
    }

    // =========================
    // CRITICAL FIX: ALWAYS KEEP LOGOUT ENABLED
    // =========================

    const logoutBtn =
        document.getElementById('logoutButton');

    if (logoutBtn) {
        logoutBtn.disabled = false;
        logoutBtn.style.opacity = 1;
    }
}