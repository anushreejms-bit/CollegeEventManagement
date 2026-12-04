
// ======================================
// CAMPUSCONNECT - ADMIN DASHBOARD
// ======================================


// Retrieve saved events and registrations

let events = [];

let registrations = [];


// Load data from localStorage

function loadDashboardData() {

    events = JSON.parse(
        localStorage.getItem("campusEvents") || "[]"
    );

    registrations = JSON.parse(
        localStorage.getItem("campusRegistrations") || "[]"
    );

}


// Calculate dashboard statistics

function displayStatistics() {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const todayString =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    const upcoming = events.filter(function(event) {

        return event.date >= todayString;

    });


    document.getElementById("totalEvents").textContent =
        events.length;

    document.getElementById("totalRegistrations").textContent =
        registrations.length;

    document.getElementById("upcomingEvents").textContent =
        upcoming.length;

}


// Display all events

function displayAdminEvents() {

    const eventList =
        document.getElementById("adminEventList");

    eventList.innerHTML = "";


    if (events.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent = "No events available.";

        row.appendChild(cell);

        eventList.appendChild(row);

        return;

    }


    events.forEach(function(event) {

        const row = document.createElement("tr");


        const name = document.createElement("td");

        name.textContent = event.name;


        const category = document.createElement("td");

        category.textContent = event.category;


        const date = document.createElement("td");

        date.textContent = event.date;


        const venue = document.createElement("td");

        venue.textContent = event.venue;


        row.appendChild(name);

        row.appendChild(category);

        row.appendChild(date);

        row.appendChild(venue);


        eventList.appendChild(row);

    });

}


// Display student registrations with search

function displayRegistrations(searchValue = "") {

    const registrationList =
        document.getElementById("adminRegistrationList");

    registrationList.innerHTML = "";


    const filteredRegistrations = registrations.filter(
        function(registration) {

            return (
                (registration.studentName || "").toLowerCase().includes(searchValue) ||
                (registration.email || "").toLowerCase().includes(searchValue) ||
                (registration.eventName || "").toLowerCase().includes(searchValue)
            );

        }
    );


    if (filteredRegistrations.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent = searchValue
            ? "No matching registrations found."
            : "No student registrations yet.";

        row.appendChild(cell);

        registrationList.appendChild(row);

        return;

    }


    filteredRegistrations.forEach(function(registration) {

        const row = document.createElement("tr");


        const name = document.createElement("td");

        name.textContent = registration.studentName;


        const email = document.createElement("td");

        email.textContent = registration.email;


        const phone = document.createElement("td");

        phone.textContent = registration.phone;


        const event = document.createElement("td");

        event.textContent = registration.eventName;


        row.appendChild(name);

        row.appendChild(email);

        row.appendChild(phone);

        row.appendChild(event);


        registrationList.appendChild(row);

    });

}


// Connect search box to registration table

const registrationSearch =
    document.getElementById("registrationSearch");

registrationSearch.addEventListener("input", function() {

    const searchValue =
        registrationSearch.value.toLowerCase().trim();

    displayRegistrations(searchValue);

});


// Refresh the entire dashboard

function refreshDashboard() {

    loadDashboardData();

    displayStatistics();

    displayAdminEvents();

    displayRegistrations(
        registrationSearch.value.toLowerCase().trim()
    );

}


// Load dashboard when page opens

refreshDashboard();
