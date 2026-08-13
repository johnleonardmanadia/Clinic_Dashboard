// ============================================================================
// SYSTEM DATA STATE (In-Memory Dummy Data Store Simulation)
// ============================================================================
let appointments = [
    {
        id: "REF-1001",
        name: "Jonathan Wick",
        contact: "09171112233",
        purpose: "Pre-employment",
        date: "2026-06-20",
        time: "08:30",
        queueNo: "Q-101",
        status: "Released"
    },
    {
        id: "REF-1002",
        name: "Clarissa Starling",
        contact: "09184445566",
        purpose: "Driver's License",
        date: "2026-06-20",
        time: "09:15",
        queueNo: "Q-102",
        status: "Processing"
    },
    {
        id: "REF-1003",
        name: "Bruce Banner",
        contact: "09197778899",
        purpose: "Random Company Audit",
        date: "2026-06-20",
        time: "10:00",
        queueNo: "Q-103",
        status: "Pending"
    },
    {
        id: "REF-1004",
        name: "Diana Prince",
        contact: "09225557711",
        purpose: "Pre-employment",
        date: "2026-06-21",
        time: "11:00",
        queueNo: "Q-104",
        status: "Pending"
    }
];

// Tracking pointer variables for live queue serving operations
let currentServingQueueIndex = 1; // Corresponds to Q-102 currently on dashboard mock
let trackingSearchRecord = null; // Memory cache holding active client modifications inside result view

// ============================================================================
// SYSTEM APPLICATION INITIALIZATION RUNNERS
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initLogout();
    syncSystemUIModules();
});

// ============================================================================
// SECURITY HANDLER SUB-MODULE (Login Portal validation Engine)
// ============================================================================
function handleLogin(event) {
    event.preventDefault();
    
    const userInp = document.getElementById("username").value.trim();
    const passInp = document.getElementById("password").value;

    // Standard local authentication gateway checks
    if (userInp === "admin" && passInp === "admin123") {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("app-container").classList.remove("hidden");
        syncSystemUIModules();
    } else {
        alert("Authentication Failure: Invalid administrative credentials. Please verify credentials.");
    }
}

function initLogout() {
    document.getElementById("logout-btn").addEventListener("click", (e) => {
        e.preventDefault();
        if (confirm("Confirm system workspace safe logout?")) {
            // Flush inputs and clean state view orientation tracking
            document.getElementById("username").value = "";
            document.getElementById("password").value = "";
            document.getElementById("app-container").classList.add("hidden");
            document.getElementById("login-container").classList.remove("hidden");
            // Direct presentation tracking vector back to main screen link layout orientation reset
            switchNavigationTab("dashboard-section");
            document.querySelector(`[data-target="dashboard-section"]`).classList.add("active");
        }
    });
}

// ============================================================================
// NAVIGATION ENGINE (Single-Page View Toggling Module)
// ============================================================================
function initNavigation() {
    const navLinks = document.querySelectorAll(".menu-item:not(#logout-btn)");
    
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Remove active display indicators from all clickable nodes
            navLinks.forEach(item => item.classList.remove("active"));
            
            // Focus current clickable element node layout selection state orientation target
            link.classList.add("active");
            const targetSectionId = link.getAttribute("data-target");
            
            switchNavigationTab(targetSectionId);
        });
    });
}

function switchNavigationTab(sectionId) {
    // Hide all functional block module sections
    document.querySelectorAll(".view-section").forEach(section => {
        section.classList.add("hidden");
    });

    // Make target section structure visible
    document.getElementById(sectionId).classList.remove("hidden");
    
    // Header section contextual dynamic text content updater rendering
    const sectionTitles = {
        "dashboard-section": "Dashboard Overview",
        "appointments-section": "Appointment Scheduling Hub",
        "queue-section": "Live Queue Control Management Console",
        "results-section": "Diagnostic Laboratory Results Tracker"
    };
    document.getElementById("section-title").innerText = sectionTitles[sectionId] || "Clinic Portal";

    // Synchronize UI array changes to visual interface grids
    syncSystemUIModules();
}

// ============================================================================
// METRICS ENGINE & DATA CONTEXT HARMONIZATION SYNC
// ============================================================================
function syncSystemUIModules() {
    renderMetricCards();
    renderDashboardTable();
    renderAppointmentsTable();
    renderQueueSectionDashboard();
    renderGlobalResultsLog();
}

function renderMetricCards() {
    const total = appointments.length;
    const waiting = appointments.filter(a => a.status === "Pending").length;
    const completed = appointments.filter(a => a.status === "Processing" || a.status === "Released").length;
    const released = appointments.filter(a => a.status === "Released").length;

    document.getElementById("metric-total").innerText = total;
    document.getElementById("metric-waiting").innerText = waiting;
    document.getElementById("metric-completed").innerText = completed;
    document.getElementById("metric-released").innerText = released;
}

// ============================================================================
// DATA TABLES POPULATION ENGINE LAYER
// ============================================================================
function renderDashboardTable() {
    const tbody = document.querySelector("#recent-appointments-table tbody");
    tbody.innerHTML = "";
    
    // Slice operation parsing to present the top latest four global rows sequentially
    const records = appointments.slice(-4).reverse();
    
    if(records.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No registration logs found.</td></tr>`;
        return;
    }

    records.forEach(data => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${data.id}</strong></td>
            <td>${data.name}</td>
            <td>${data.purpose}</td>
            <td><span class="badge badge-processing">${data.queueNo}</span></td>
            <td><span class="badge badge-${data.status.toLowerCase()}">${data.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function renderAppointmentsTable() {
    const tbody = document.querySelector("#all-appointments-table tbody");
    tbody.innerHTML = "";

    if(appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No scheduled appointment logs available.</td></tr>`;
        return;
    }

    [...appointments].reverse().forEach(data => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${data.id}</strong></td>
            <td>${data.name}</td>
            <td>${data.purpose}</td>
            <td>${data.date} <small class="text-muted">@ ${data.time}</small></td>
            <td><span class="badge badge-processing">${data.queueNo}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function renderGlobalResultsLog() {
    const tbody = document.querySelector("#global-results-table tbody");
    tbody.innerHTML = "";

    if(appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No diagnostic logs stored in operational memory.</td></tr>`;
        return;
    }

    appointments.forEach(data => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${data.id}</strong></td>
            <td>${data.name}</td>
            <td>${data.purpose}</td>
            <td><span class="badge badge-${data.status.toLowerCase()}">${data.status}</span></td>
            <td><button class="btn btn-secondary" style="padding: 0.25rem 0.5rem; font-size:0.8rem;" onclick="directTraceRecord('${data.id}')">Inspect / Edit</button></td>
        `;
        tbody.appendChild(row);
    });
}

// ============================================================================
// 3. APPOINTMENT SCHEDULING OPERATIONS MODULE
// ============================================================================
function handleCreateAppointment(event) {
    event.preventDefault();

    const nameField = document.getElementById("client-name");
    const contactField = document.getElementById("client-contact");
    const purposeField = document.getElementById("test-purpose");
    const dateField = document.getElementById("appointment-date");
    const timeField = document.getElementById("appointment-time");

    // Primary verification sequence generation algorithms
    const generatedRefId = "REF-" + Math.floor(1004 + Math.random() * 9000);
    const queueSequenceId = "Q-" + (101 + appointments.length);

    const newAppointmentObject = {
        id: generatedRefId,
        name: nameField.value.trim(),
        contact: contactField.value.trim(),
        purpose: purposeField.value,
        date: dateField.value,
        time: timeField.value,
        queueNo: queueSequenceId,
        status: "Pending"
    };

    // Commit changes directly to system global dynamic arrays
    appointments.push(newAppointmentObject);
    
    // Clear functional inputs
    document.getElementById("appointment-form").reset();
    
    // Update local structures seamlessly
    syncSystemUIModules();
    
    alert(`Success: Appointment generated successfully!\nClient: ${newAppointmentObject.name}\nReference Code: ${generatedRefId}\nQueue Number Assigned: ${queueSequenceId}`);
}

// ============================================================================
// 4. QUEUE CONTROL MANAGEMENT FUNCTIONALITIES
// ============================================================================
function renderQueueSectionDashboard() {
    const waitingQueueLineup = appointments.filter(a => a.status === "Pending" || a.status === "Processing");
    
    const activeServingRecord = appointments.find(a => a.status === "Processing");
    const pendingLineupPool = appointments.filter(a => a.status === "Pending");

    // Render active monitors
    if (activeServingRecord) {
        document.getElementById("current-queue-display").innerText = activeServingRecord.queueNo;
        document.getElementById("current-client-name").innerText = activeServingRecord.name;
    } else {
        document.getElementById("current-queue-display").innerText = "--";
        document.getElementById("current-client-name").innerText = "No Active Patient";
    }

    // Render next item line indicator previews
    if (pendingLineupPool.length > 0) {
        document.getElementById("next-queue-display").innerText = pendingLineupPool[0].queueNo;
        document.getElementById("next-client-name").innerText = pendingLineupPool[0].name;
    } else {
        document.getElementById("next-queue-display").innerText = "--";
        document.getElementById("next-client-name").innerText = "Queue Empty";
    }

    // Process line breakdown table view
    const tbody = document.querySelector("#waiting-queue-table tbody");
    tbody.innerHTML = "";

    if (waitingQueueLineup.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No pending patients present inside the queue line matrix.</td></tr>`;
        return;
    }

    waitingQueueLineup.forEach(data => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${data.queueNo}</strong></td>
            <td>${data.id}</td>
            <td>${data.name}</td>
            <td>${data.purpose}</td>
            <td><span class="badge badge-${data.status.toLowerCase()}">${data.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function advanceQueue() {
    // Check if there is an item currently being processed
    const activeServingRecord = appointments.find(a => a.status === "Processing");
    if (activeServingRecord) {
        alert(`Notice: Window processing structure busy. Please complete testing or change status tracking parameters for current patient (${activeServingRecord.queueNo}) prior to calling the next client.`);
        return;
    }

    const nextInlineRecord = appointments.find(a => a.status === "Pending");
    if (!nextInlineRecord) {
        alert("Queue Clear: No additional patients currently waiting inside the clinic registration buffer.");
        return;
    }

    // Progress target item status parameter setting configurations
    nextInlineRecord.status = "Processing";
    syncSystemUIModules();
}

function completeCurrentTest() {
    const activeServingRecord = appointments.find(a => a.status === "Processing");
    if (!activeServingRecord) {
        alert("Operation Halt: There is no patient currently registered in the 'Now Serving' partition.");
        return;
    }

    // Transition state from active testing pipeline over to structural analysis registry log data sets
    activeServingRecord.status = "Released";
    syncSystemUIModules();
    alert(`Status Updated: Assessment complete for ${activeServingRecord.name}. Results have been transmitted to the tracking registry log system.`);
}

// ============================================================================
// 5. RESULTS SEARCH & DIAGNOSTIC TRACKING FUNCTIONS
// ============================================================================
function handleSearchRecords() {
    const searchVal = document.getElementById("search-ref-input").value.trim().toUpperCase();
    if (!searchVal) {
        alert("Required: Input a tracking Reference Number sequence to proceed.");
        return;
    }

    const matchedRecord = appointments.find(a => a.id === searchVal);
    const displayCard = document.getElementById("search-result-card");

    if (!matchedRecord) {
        displayCard.classList.add("hidden");
        trackingSearchRecord = null;
        alert(`Search Error: Reference code "${searchVal}" does not match any entry in the database records.`);
        return;
    }

    // Populate data parameters inside tracking results card display view layer
    trackingSearchRecord = matchedRecord;
    
    document.getElementById("res-ref").innerText = matchedRecord.id;
    document.getElementById("res-queue").innerText = matchedRecord.queueNo;
    document.getElementById("res-name").innerText = matchedRecord.name;
    document.getElementById("res-contact").innerText = matchedRecord.contact;
    document.getElementById("res-purpose").innerText = matchedRecord.purpose;
    document.getElementById("res-time").innerText = `${matchedRecord.date} @ ${matchedRecord.time}`;
    
    const badge = document.getElementById("result-badge");
    badge.innerText = matchedRecord.status;
    badge.className = `badge badge-${matchedRecord.status.toLowerCase()}`;

    // Synchronize selector drop status state
    document.getElementById("update-status-select").value = matchedRecord.status;

    // Reveal view container grid interface layout
    displayCard.classList.remove("hidden");
}

function updateRecordStatus() {
    if (!trackingSearchRecord) return;

    const chosenStatusValue = document.getElementById("update-status-select").value;
    
    // Mutate state directly via reference manipulation parameters
    trackingSearchRecord.status = chosenStatusValue;
    
    // Re-trigger search layout view components refresh cycles synchronization sequence routines
    const badge = document.getElementById("result-badge");
    badge.innerText = chosenStatusValue;
    badge.className = `badge badge-${chosenStatusValue.toLowerCase()}`;
    
    syncSystemUIModules();
    alert(`System Message: Diagnostic status tracking parameter for ${trackingSearchRecord.id} successfully set to "${chosenStatusValue}".`);
}

function clearSearch() {
    document.getElementById("search-ref-input").value = "";
    document.getElementById("search-result-card").classList.add("hidden");
    trackingSearchRecord = null;
}

// System deep-link shortcut navigation tracer utility function
function directTraceRecord(refId) {
    switchNavigationTab("results-section");
    
    // Highlight the sidebar menu item to match the active tab
    document.querySelectorAll(".menu-item").forEach(item => item.classList.remove("active"));
    document.querySelector(`[data-target="results-section"]`).classList.add("active");
    
    document.getElementById("search-ref-input").value = refId;
    handleSearchRecords();
}