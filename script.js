const EventBus = {

    listeners: {},

    emit(event, data) {

        if (!this.listeners[event]) return;

        this.listeners[event].forEach(fn => fn(data));
    },

    on(event, callback) {

        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }

        this.listeners[event].push(callback);
    }
};


// =====================================================
// SAFE ENGINE HOOKS (optional integration)
// =====================================================

const SystemState =
    window.SystemState || {
        sensors: {
            temperature: true,
            smoke: true
        },
        emergency: false,
        faults: []
    };

// Optional engine functions
const saveState =
    window.saveState || function () {};

const loadState =
    window.loadState || function () {};

// Load state if engine exists
loadState();

// =====================================================
// ELEMENTS
// =====================================================

const alarmButton =
    document.getElementById('alarmButton');

const beaconButton =
    document.getElementById('beaconButton');

const resetButton =
    document.getElementById('resetButton');

const temperature =
    document.getElementById('temperature');

const smokeLevel =
    document.getElementById('smokeLevel');

const machines =
    document.getElementById('machines');

const beacons =
    document.getElementById('beacons');

const logs =
    document.getElementById('logs');

const alertPopup =
    document.getElementById('alertPopup');

const clock =
    document.getElementById('clock');

const uptime =
    document.getElementById('uptime');

const notificationContainer =
    document.getElementById('notificationContainer');

const emergencyBanner =
    document.getElementById('emergencyBanner');

// =====================================================
// SENSOR STATES
// =====================================================

let temperatureSensorEnabled = true;
let smokeSensorEnabled = true;

// =====================================================
// SYSTEM STATES
// =====================================================

let beaconActive = true;
let emergencyMode = false;

let secondsRunning = 0;

let latestTemp = 24;
let latestSmoke = 'NORMAL';

const TEMP_SAFE_MAX = 27;
const SMOKE_SAFE = 'NORMAL';

// =====================================================
// CLOCK
// =====================================================

function updateClock() {

    const now = new Date();

    if (clock)
        clock.textContent = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// =====================================================
// UPTIME
// =====================================================

function updateUptime() {

    secondsRunning++;

    const hours =
        String(Math.floor(secondsRunning / 3600)).padStart(2, '0');

    const minutes =
        String(Math.floor((secondsRunning % 3600) / 60)).padStart(2, '0');

    const seconds =
        String(secondsRunning % 60).padStart(2, '0');

    if (uptime)
        uptime.textContent =
            `UPTIME: ${hours}:${minutes}:${seconds}`;
}

setInterval(updateUptime, 1000);

// =====================================================
// LOG SYSTEM
// =====================================================

function addLog(message) {

    if (!logs) return;

    const time =
        new Date().toLocaleTimeString();

    const log =
        document.createElement('div');

    log.classList.add('log');

    log.textContent =
        `[${time}] ${message}`;

    logs.prepend(log);
}

// =====================================================
// TOAST SYSTEM
// =====================================================

function createToast(message, type) {

    if (!notificationContainer) return;

    const toast =
        document.createElement('div');

    toast.classList.add('toast', type);

    toast.textContent = message;

    notificationContainer.appendChild(toast);

    setTimeout(() => toast.remove(), 4000);
}

// =====================================================
// EMERGENCY SYSTEM
// =====================================================

function enableEmergencyMode(reason) {

    if (emergencyMode) return;

    emergencyMode = true;

    if (SystemState)
        SystemState.emergency = true;

    document.body.classList.add('emergency-mode');

    if (emergencyBanner)
        emergencyBanner.classList.remove('hidden');

    createToast(`CRITICAL: ${reason}`, 'error');

    addLog(`EMERGENCY: ${reason}`);
}

function disableEmergencyMode() {

    emergencyMode = false;

    if (SystemState)
        SystemState.emergency = false;

    document.body.classList.remove('emergency-mode');

    if (emergencyBanner)
        emergencyBanner.classList.add('hidden');

    createToast('System normalised', 'success');

    addLog('Emergency cleared.');
}

// =====================================================
// SAFETY CHECK
// =====================================================

function checkSystemSafety(temp, smoke) {

    return temp <= TEMP_SAFE_MAX && smoke === SMOKE_SAFE;
}

// =====================================================
// SENSOR SIMULATION
// =====================================================

function updateSensors() {

    // respect engine sensor state if available
    if (SystemState?.sensors) {

        if (!SystemState.sensors.temperature && !temperatureSensorEnabled) return;
    }

    const randomTemp =
        Math.floor(Math.random() * 10) + 20;

    latestTemp = randomTemp;

    if (temperature)
        temperature.textContent = `${randomTemp}°C`;

    const activeMachines =
        Math.floor(Math.random() * 8) + 1;

    if (machines)
        machines.textContent = activeMachines;

    // =========================
    // TEMPERATURE LOGIC
    // =========================

    if (temperatureSensorEnabled) {

        if (randomTemp > TEMP_SAFE_MAX) {

            latestSmoke = 'WARNING';

            if (smokeLevel) {
                smokeLevel.textContent = 'WARNING';
                smokeLevel.style.color = '#f59e0b';
            }

            addLog('Temperature threshold exceeded.');

            enableEmergencyMode(
                `Overheating detected: ${randomTemp}°C`
            );

        } else {

            latestSmoke = 'NORMAL';

            if (smokeLevel) {
                smokeLevel.textContent = 'NORMAL';
                smokeLevel.style.color = '#22c55e';
            }
        }
    }

    // =========================
    // SMOKE RANDOM EVENTS
    // =========================

    if (smokeSensorEnabled) {

        const smokeChance = Math.random();

        if (smokeChance > 0.92) {

            latestSmoke = 'WARNING';

            if (smokeLevel) {
                smokeLevel.textContent = 'WARNING';
                smokeLevel.style.color = '#f59e0b';
            }

            enableEmergencyMode(
                'Smoke contamination detected'
            );
        }
    }

    // =========================
    // AUTO RECOVERY
    // =========================

    if (
        emergencyMode &&
        checkSystemSafety(latestTemp, latestSmoke)
    ) {

        disableEmergencyMode();
    }
}
function systemTick() {

    // 1. Generate sensor data
    const temp =
        Math.floor(Math.random() * 10) + 20;

    const machines =
        Math.floor(Math.random() * 8) + 1;

    const smokeEvent =
        Math.random() > 0.92 ? 'WARNING' : 'NORMAL';

    // 2. Emit sensor update event
    EventBus.emit('SENSOR_UPDATE', {
        temp,
        machines,
        smoke: smokeEvent
    });

    // 3. Emergency check event
    EventBus.emit('EMERGENCY_CHECK');

    // 4. UI refresh event
    EventBus.emit('UI_REFRESH');
}

setInterval(systemTick, 5000);

// =====================================================
// BUTTON CONTROLS
// =====================================================

alarmButton?.addEventListener('click', () => {

    document.body.style.backgroundColor = '#3f0000';

    alertPopup?.classList.remove('hidden');

    addLog('Emergency alarm activated.');

    createToast('Alarm triggered', 'error');
});

beaconButton?.addEventListener('click', () => {

    beaconActive = !beaconActive;

    if (beacons) {
        beacons.textContent =
            beaconActive ? 'ACTIVE' : 'OFFLINE';
    }

    addLog('Beacon toggled.');
});

resetButton?.addEventListener('click', () => {

    document.body.style.backgroundColor = '#0f172a';

    alertPopup?.classList.add('hidden');

    disableEmergencyMode();

    addLog('System reset complete.');

    createToast('System reset complete', 'success');
});

// =====================================================
// SIDEBAR NAVIGATION
// =====================================================

const menuItems =
    document.querySelectorAll('.menu-item');

const pages =
    document.querySelectorAll('.page');

menuItems.forEach(item => {

    item.addEventListener('click', () => {

        menuItems.forEach(btn =>
            btn.classList.remove('active')
        );

        item.classList.add('active');

        pages.forEach(page =>
            page.classList.remove('active-page')
        );

        const target =
            document.getElementById(
                item.dataset.page
            );

        if (target)
            target.classList.add('active-page');
    });
});

// =====================================================
// RANDOM EVENTS ENGINE
// =====================================================

const randomEvents = [

    { message: 'Temperature spike detected', type: 'warning' },
    { message: 'Smoke detected in Zone 2', type: 'error' },
    { message: 'System calibration complete', type: 'success' },
    { message: 'Machine vibration warning', type: 'warning' }
];

function generateRandomEvent() {

    const event =
        randomEvents[
            Math.floor(Math.random() * randomEvents.length)
        ];

    createToast(event.message, event.type);

    addLog(event.message);
}

setInterval(generateRandomEvent, 12000);

// =====================================================
// STATE SAVE (ENGINE SUPPORT)
// =====================================================

setInterval(() => {

    if (typeof saveState === 'function') {
        saveState();
    }

}, 5000);