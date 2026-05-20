
// ==========================
// SYSTEM STATE STORAGE
// ==========================

const SystemState = {
    sensors: {
        temperature: true,
        smoke: true
    },
    machines: {
        lathe: true,
        cnc: true,
        grinder: false
    },
    emergency: false,
    faults: []
};

// ==========================
// SAVE STATE
// ==========================

function saveState() {
    localStorage.setItem(
        'systemState',
        JSON.stringify(SystemState)
    );
}

// ==========================
// LOAD STATE
// ==========================

function loadState() {

    const saved =
        JSON.parse(localStorage.getItem('systemState'));

    if (saved) {

        Object.assign(SystemState, saved);
    }
}


// ==========================
// FAULT ENGINE
// ==========================

function injectFault() {

    const faults = [

        'TEMP_SENSOR_DRIFT',
        'SMOKE_SENSOR_LAG',
        'MACHINE_OVERLOAD',
        'NETWORK_DELAY',
        'BEACON_FAILURE'
    ];

    const fault =
        faults[Math.floor(Math.random() * faults.length)];

    SystemState.faults.push(fault);

    createToast(
        `SYSTEM FAULT: ${fault}`,
        'error'
    );

    addLog(`FAULT INJECTED: ${fault}`);
}

// every 20–40 seconds
setInterval(() => {

    if (Math.random() > 0.6) {
        injectFault();
    }

}, 25000);