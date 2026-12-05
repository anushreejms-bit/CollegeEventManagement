
// ======================================
// CAMPUSCONNECT - STUDENT REGISTRATION
// ======================================


// Get events saved by the Events page

let events = JSON.parse(
    localStorage.getItem("campusEvents") || "[]"
);


// Get previously saved registrations

let registrations = JSON.parse(
    localStorage.getItem("campusRegistrations") || "[]"
);


// Get HTML elements

const registrationForm =
    document.getElementById("registrationForm");

const eventSelect =
    document.getElementById("selectedEvent");

const message =
    document.getElementById("registrationMessage");

const registerButton =
    document.getElementById("registerButton");


// Display available events in dropdown

function loadEvents() {

    eventSelect.innerHTML =
        '<option value="">Choose an event</option>';

    const now = new Date();

    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    const availableEvents = events.filter(function(event) {
        return event.date >= today;
    });

    availableEvents.forEach(function(event) {

        const option = document.createElement("option");

        option.value = event.id;

        option.textContent =
            event.name + " - " + event.date;

        eventSelect.appendChild(option);

    });


    // Disable registration if no upcoming events exist

    if (availableEvents.length === 0) {

        const option = document.createElement("option");

        option.value = "";

        option.textContent = "No upcoming events available";

        option.disabled = true;

        eventSelect.appendChild(option);

        registerButton.disabled = true;

    } else {

        registerButton.disabled = false;

    }

}


// Handle student registration

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("studentName").value.trim();

    const email =
        document.getElementById("studentEmail").value.trim();

    const confirmEmail =
        document.getElementById("confirmEmail").value.trim();

    const phone =
        document.getElementById("studentPhone").value.trim();

    const eventId = eventSelect.value;

    // Check whether email addresses match

    if (email.toLowerCase() !== confirmEmail.toLowerCase()) {

    message.textContent = "Email addresses do not match!";

    message.className = "registration-message error";

    return;

    }


    // Find selected event

    const selectedEvent = events.find(function(item) {

        return String(item.id) === eventId;

    });


    if (!selectedEvent) {

        message.textContent = "Please select a valid event.";

        message.className = "registration-message error";

        return;

    }


    // Prevent duplicate registrations

    const alreadyRegistered = registrations.some(function(registration) {

        return registration.email.toLowerCase() === email.toLowerCase()
            && String(registration.eventId) === eventId;

    });


    if (alreadyRegistered) {

        message.textContent =
            "You have already registered for this event.";

        message.className = "registration-message error";

        return;

    }


    // Create registration record

    const newRegistration = {

        id: Date.now(),

        studentName: name,

        email: email,

        phone: phone,

        eventId: selectedEvent.id,

        eventName: selectedEvent.name,

        registrationDate: new Date().toLocaleDateString()

    };


    // Save registration

    registrations.push(newRegistration);

    localStorage.setItem(
        "campusRegistrations",
        JSON.stringify(registrations)
    );


    // Display confirmation

    message.textContent =
        "Registration successful! You are registered for "
        + selectedEvent.name + ".";

    message.className = "registration-message success";


    // Clear form

    registrationForm.reset();

});


// Load available events when page opens

loadEvents();
