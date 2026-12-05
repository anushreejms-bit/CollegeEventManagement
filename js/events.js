
// ======================================
// CAMPUSCONNECT - EVENT MANAGEMENT
// ======================================


// Get saved events from localStorage

let events = JSON.parse(
    localStorage.getItem("campusEvents")
);


// Create sample events if none exist

if (events === null) {

    events = [

        {
            id: 1,
            name: "TechFest 2026",
            category: "Technology",
            date: "2026-12-10",
            venue: "College Auditorium",
            description: "A technical festival featuring coding competitions and innovation."
        },

        {
            id: 2,
            name: "Cultural Fiesta",
            category: "Cultural",
            date: "2026-12-15",
            venue: "College Main Stage",
            description: "A celebration of music, dance and student talent."
        },

        {
            id: 3,
            name: "Annual Sports Meet",
            category: "Sports",
            date: "2026-12-20",
            venue: "College Ground",
            description: "An exciting day of sports and team competitions."
        }

    ];

    saveEvents();

}


// Save events to localStorage

function saveEvents() {

    localStorage.setItem(
        "campusEvents",
        JSON.stringify(events)
    );

}


// Display all events

function displayEvents() {

    const container =
        document.getElementById("eventContainer");

    container.innerHTML = "";

    if (events.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No events available.";

        container.appendChild(message);

        return;

    }


    events.forEach(function(event) {

        const card = document.createElement("div");

        card.className = "event-card";


        const details = document.createElement("div");

        details.className = "event-details";


        const heading = document.createElement("h3");

        heading.textContent = event.name;


        const category = document.createElement("p");

        category.textContent = "Category: " + event.category;


        const date = document.createElement("p");

        date.textContent = "Date: " + event.date;


        const venue = document.createElement("p");

        venue.textContent = "Venue: " + event.venue;


        const description = document.createElement("p");

        description.textContent = event.description;


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Event";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            deleteEvent(event.id);

        });


        details.appendChild(heading);
        details.appendChild(category);
        details.appendChild(date);
        details.appendChild(venue);
        details.appendChild(description);
        details.appendChild(deleteButton);

        card.appendChild(details);

        container.appendChild(card);

    });

}


// Add a new event

const eventForm = document.getElementById("eventForm");


eventForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const newEvent = {

        id: Date.now(),

        name: document.getElementById("eventName").value,

        category: document.getElementById("eventCategory").value,

        date: document.getElementById("eventDate").value,

        venue: document.getElementById("eventVenue").value,

        description: document.getElementById("eventDescription").value

    };


    events.push(newEvent);

    saveEvents();

    displayEvents();

    eventForm.reset();

    alert("Event added successfully!");

});


// Delete an event

function deleteEvent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this event?"
    );

    if (confirmDelete) {

        events = events.filter(function(event) {

            return event.id !== id;

        });

        saveEvents();

        displayEvents();

        alert("Event deleted successfully!");

    }

}


// Display events when page loads

displayEvents();
const eventSearch = document.getElementById("eventSearch");

if (eventSearch) {
    eventSearch.addEventListener("input", function () {
        const searchValue = eventSearch.value.toLowerCase();

        const filteredEvents = events.filter(function (event) {
            return (
                event.name.toLowerCase().includes(searchValue) ||
                event.category.toLowerCase().includes(searchValue) ||
                event.venue.toLowerCase().includes(searchValue)
            );
        });

        displayEvents(filteredEvents);
    });
}