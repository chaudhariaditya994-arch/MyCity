// Core functionality for City Survival Sangamner Edition
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initDarkMode();
    initChecklist();
    initSimulation();
    initAuth();
    initMap();
    loadContacts();
    loadChecklistData();
});

function initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Smooth scrolling
    document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function initDarkMode() {
    const toggle = document.getElementById('dark-toggle');
    const html = document.documentElement;
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateToggleIcon(savedTheme);
    
    toggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcon(newTheme);
    });
    
    function updateToggleIcon(theme) {
        toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

function initMap() {
    const getLocationBtn = document.getElementById('get-location');
    const status = document.getElementById('location-status');
    
    getLocationBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            status.textContent = 'Geolocation not supported';
            return;
        }
        
        showLoader(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                showLoader(false);
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                status.textContent = `Your location: ${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`;
                // Update map center (requires API for dynamic)
                console.log('User location:', lat, lng);
            },
            (error) => {
                showLoader(false);
                status.textContent = 'Location access denied';
            },
            { enableHighAccuracy: true }
        );
    });
}

async function loadContacts() {
    try {
        // First try JSON, fallback to hardcoded
        const response = await fetch('assets/emergency-contacts.json');
        const contacts = response.ok ? await response.json() : getDefaultContacts();
        renderContacts(contacts);
    } catch {
        renderContacts(getDefaultContacts());
    }
}

function getDefaultContacts() {
    return [
        { name: 'District Hospital Sangamner', phone: '02425-222038', type: 'hospital' },
        { name: 'Sangamner City Police', phone: '100', type: 'police' },
        { name: 'Fire Station Sangamner', phone: '101', type: 'fire' },
        { name: 'Ambulance', phone: '108', type: 'ambulance' },
        { name: 'Electricity Dept', phone: '1912', type: 'power' }
    ];
}

function renderContacts(contacts) {
    const container = document.getElementById('contacts-list');
    container.innerHTML = contacts.map(contact => `
        <div class="contact-item">
            <h3>${contact.name}</h3>
            <a href="tel:${contact.phone}" class="phone">${contact.phone}</a>
            <span class="type">${contact.type}</span>
        </div>
    `).join('');
}

function initChecklist() {
    const checklistItems = [
        'Water (3L/person/day)',
        'Dry food (3 days)',
        'Torch & batteries',
        'Power bank',
        'First aid kit',
        'Medicines',
        'Cash',
        'Important documents',
        'Whistle',
        'Multi-tool',
        'Blankets',
        'Sanitation items',
        'Radio',
        'Durable bag',
        'ID proof'
    ];
    
    const container = document.getElementById('checklist-items');
    container.innerHTML = checklistItems.map((item, index) => `
        <li class="checklist-item" data-index="${index}">
            <input type="checkbox" id="item-${index}">
            <label for="item-${index}">${item}</label>
        </li>
    `).join('');
    
    // Event listeners
    container.addEventListener('change', updateChecklistProgress);
    document.getElementById('reset-checklist').addEventListener('click', resetChecklist);
    document.getElementById('save-checklist').addEventListener('click', saveChecklist);
}

function updateChecklistProgress() {
    const checked = document.querySelectorAll('.checklist-item input:checked').length;
    const total = document.querySelectorAll('.checklist-item').length;
    document.getElementById('checklist-progress').textContent = `${checked}/${total} items`;
    
    // Show save button after some progress
    const saveBtn = document.getElementById('save-checklist');
    if (checked > 0) {
        saveBtn.style.display = 'inline-block';
    }
    
    // Visual feedback
    document.querySelectorAll('.checklist-item input:checked')
        .forEach(cb => cb.closest('.checklist-item').classList.add('checked'));
}

function resetChecklist() {
    document.querySelectorAll('.checklist-item input').forEach(cb => {
        cb.checked = false;
        cb.closest('.checklist-item').classList.remove('checked');
    });
    updateChecklistProgress();
}

async function saveChecklist() {
    const checkedItems = Array.from(document.querySelectorAll('.checklist-item input:checked'))
        .map(cb => cb.closest('.checklist-item').querySelector('label').textContent);
    
    if (checkedItems.length === 0) return;
    
    showLoader(true);
    try {
        const userId = getCurrentUserId();
        const response = await fetch('php/save_data.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'checklist',
                data: checkedItems,
                user_id: userId
            })
        });
        
        if (response.ok) {
            alert('Checklist saved!');
        }
    } catch (error) {
        console.error('Save failed:', error);
    }
    showLoader(false);
}

async function loadChecklistData() {
    // Load saved checklist (requires login)
    const userId = getCurrentUserId();
    if (!userId) return;
    
    try {
        const response = await fetch(`php/fetch_data.php?user_id=${userId}&type=checklist`);
        if (response.ok) {
            const data = await response.json();
            // Restore checklist
            data.forEach(item => {
                const cb = document.querySelector(`label[for*="${item.slice(0,20)}"]`); // Partial match
                if (cb) cb.previousElementSibling.checked = true;
            });
            updateChecklistProgress();
        }
    } catch {}
}

function initSimulation() {
    const scenarios = [
        {
            question: 'Flood warning in Sangamner. Heavy rain on Pravara River. What do you do FIRST?',
            choices: [
                { text: 'Pack essentials & move to higher ground', score: 25 },
                { text: 'Check news on phone', score: 10 },
                { text: 'Continue normal activities', score: 0 },
                { text: 'Drive across bridge to see water level', score: -20 }
            ],
            next: 1
        },
        {
            question: 'Power outage during monsoon. Your fridge food?',
            choices: [
                { text: 'Eat perishables first', score: 25 },
                { text: 'Keep fridge closed', score: 20 },
                { text: 'Leave door open for light', score: -10 },
                { text: 'Use phone flashlight inside', score: 15 }
            ]
        }
    ];
    
    let currentScenario = 0;
    let totalScore = 0;
    
    function renderScenario(index) {
        const scenario = scenarios[index];
        const container = document.querySelector('.scenario .choices');
        container.innerHTML = scenario.choices.map((choice, i) => `
            <button class="choice-btn" onclick="selectChoice(${index}, ${i})">
                ${choice.text}
            </button>
        `).join('');
        document.querySelector('.scenario h3').textContent = scenario.question;
    }
    
    window.selectChoice = function(scenarioIndex, choiceIndex) {
        const choice = scenarios[scenarioIndex].choices[choiceIndex];
        totalScore += choice.score;
        
        if (scenarios[scenarioIndex].next !== undefined) {
            currentScenario = scenarios[scenarioIndex].next;
            renderScenario(currentScenario);
        } else {
            showSimulationResult(totalScore);
        }
    };
    
    renderScenario(0);
    
    document.getElementById('restart-simulation').addEventListener('click', () => {
        currentScenario = 0;
        totalScore = 0;
        document.getElementById('simulation-score').style.display = 'none';
        document.querySelector('.scenario').style.display = 'block';
        renderScenario(0);
    });
}

function showSimulationResult(score) {
    document.querySelector('.scenario').style.display = 'none';
    const scoreEl = document.getElementById('score-value');
    scoreEl.textContent = score;
    
    // Save score
    const userId = getCurrentUserId();
    if (userId) {
        fetch('php/save_data.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'simulation',
                data: { score: score },
                user_id: userId
            })
        });
    }
    
    document.getElementById('simulation-score').style.display = 'block';
}

function initAuth() {
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const logoutLink = document.getElementById('logout-link');
    const modal = document.getElementById('auth-modal');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showModal('login');
    });
    
    registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        showModal('register');
    });
    
    document.getElementById('switch-register').addEventListener('click', (e) => {
        e.preventDefault();
        showForm('register');
    });
    
    document.getElementById('switch-login').addEventListener('click', (e) => {
        e.preventDefault();
        showForm('login');
    });
    
    // Forms
    loginForm.querySelector('form').addEventListener('submit', handleLogin);
    registerForm.querySelector('form').addEventListener('submit', handleRegister);
    
    // Close modal
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    loadUserSession();
}

function showModal(type) {
    document.getElementById('auth-modal').style.display = 'block';
    showForm(type);
}

function showForm(type) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (type === 'register') {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    }
}

function closeModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

async function handleLogin(e) {
    e.preventDefault();
    showLoader(true);
    
    const formData = new FormData(e.target);
    const data = {
        email: formData.get('email'),
        password: formData.get('password')
    };
    
    try {
        const response = await fetch('php/login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        if (result.success) {
            updateAuthUI(result.user);
            closeModal();
        } else {
            alert(result.message || 'Login failed');
        }
    } catch {
        alert('Network error');
    }
    showLoader(false);
}

async function handleRegister(e) {
    e.preventDefault();
    showLoader(true);
    
    const formData = new FormData(e.target);
    const data = {
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password')
    };
    
    try {
        const response = await fetch('php/register.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        if (result.success) {
            alert('Registered! Please login.');
            showForm('login');
        } else {
            alert(result.message || 'Registration failed');
        }
    } catch {
        alert('Network error');
    }
    showLoader(false);
}

async function loadUserSession() {
    try {
        const response = await fetch('php/login.php', { method: 'GET' });
        const result = await response.json();
        if (result.success) {
            updateAuthUI(result.user);
        }
    } catch {}
}

function updateAuthUI(user) {
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const logoutLink = document.getElementById('logout-link');
    const dashboardLink = document.getElementById('dashboard-link');
    
    loginLink.style.display = 'none';
    registerLink.style.display = 'none';
    logoutLink.style.display = 'inline-block';
    logoutLink.textContent = `Logout (${user.username})`;
    dashboardLink.style.display = 'inline-block';
    
    // Show dashboard
    document.getElementById('dashboard').style.display = 'block';
    loadDashboard();
}

async function logout() {
    try {
        await fetch('php/logout.php');
        location.reload();
    } catch {}
}

function getCurrentUserId() {
    // Get from sessionStorage or PHP session via AJAX
    return sessionStorage.getItem('user_id') || null;
}

async function loadDashboard() {
    const userId = getCurrentUserId();
    if (!userId) return;
    
    try {
        const response = await fetch(`php/fetch_data.php?user_id=${userId}&type=dashboard`);
        const data = await response.json();
        
        // Update checklist status
        document.getElementById('dashboard-checklist').innerHTML = `
            <p>${data.checklist?.length || 0}/15 items saved</p>
        `;
        document.getElementById('dashboard-score').textContent = data.bestScore || 0;
    } catch {}
}

function showLoader(show) {
    document.getElementById('loader').style.display = show ? 'flex' : 'none';
}

// Global event for logout
document.getElementById('logout-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    logout();
});

