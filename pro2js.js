let events = [];
let selectedEvent = null;

// Elements
const eventForm = document.getElementById("eventForm");
const registerForm = document.getElementById("registerForm");
const eventsList = document.getElementById("eventsList");
const selectedEventInput = document.getElementById("selectedEvent");

// Create Event
eventForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("evTitle").value;
  const desc = document.getElementById("evDesc").value;
  const date = document.getElementById("evDate").value;
  const price = document.getElementById("evPrice").value;

  const newEvent = {
    id: Date.now(),
    title,
    desc,
    date,
    price,
    attendees: []
  };
  events.push(newEvent);
  document.getElementById("createStatus").textContent = "✅ Event created!";
  eventForm.reset();
  renderEvents();
});

// Render Events
function renderEvents() {
  eventsList.innerHTML = "";
  if (events.length === 0) {
    eventsList.innerHTML = "<li>No events available</li>";
    return;
  }
  events.forEach(ev => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${ev.title}</strong> <br>
        <small>${new Date(ev.date).toLocaleString()} • ₹${ev.price}</small>
      </div>
      <button onclick="selectEvent(${ev.id})">Select</button>
    `;
    eventsList.appendChild(li);
  });
}

// Select Event
function selectEvent(id) {
  const ev = events.find(e => e.id === id);
  selectedEvent = ev;
  selectedEventInput.value = ev.title;
}

// Register Attendee
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedEvent) {
    document.getElementById("registerStatus").textContent = "⚠️ Please select an event.";
    return;
  }
  const name = document.getElementById("attName").value;
  const email = document.getElementById("attEmail").value;

  const attendee = { name, email, ticketId: "TKT" + Date.now() };
  selectedEvent.attendees.push(attendee);

  document.getElementById("registerStatus").textContent =
    `🎟️ Registered! Ticket ID: ${attendee.ticketId}`;
  registerForm.reset();
}
);
function renderEvents() {
  eventsList.innerHTML = "";
  if (events.length === 0) {
    eventsList.innerHTML = "<li>No events available</li>";
    return;
  }
  events.forEach(ev => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${ev.title}</strong> <br>
        <small>${new Date(ev.date).toLocaleString()} • ₹${ev.price}</small>
      </div>
      <div>
        <button onclick="selectEvent(${ev.id})">Select</button>
        <button onclick="viewAttendees(${ev.id})">View Attendees</button>
      </div>
    `;
    eventsList.appendChild(li);
  });
}


// function viewAttendees(id) {
//   const ev = events.find(e => e.id === id);
//   const attendeesList = document.getElementById("attendeesList");
//   attendeesList.innerHTML = "";

//   if (!ev || ev.attendees.length === 0) {
//     attendeesList.innerHTML = "<li>No one registered yet.</li>";
//     return;
//   }

//   ev.attendees.forEach((att, i) => {
//     const li = document.createElement("li");
//     li.textContent = `${i + 1}. ${att.name} (${att.email}) — Ticket: ${att.ticketId}`;
//     attendeesList.appendChild(li);
//   });
// }
function viewAttendees(id) {
  const ev = events.find(e => e.id === id);
  const attendeesList = document.getElementById("attendeesList");
  const downloadBtn = document.getElementById("downloadBtn");

  attendeesList.innerHTML = "";

  if (!ev || ev.attendees.length === 0) {
    attendeesList.innerHTML = "<li>No one registered yet.</li>";
    downloadBtn.style.display = "none";
    return;
  }

  ev.attendees.forEach((att, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${att.name} (${att.email}) — Ticket: ${att.ticketId}`;
    attendeesList.appendChild(li);
  });

  // Show download button and attach event
  downloadBtn.style.display = "inline-block";
  downloadBtn.onclick = () => downloadCSV(ev);
}
function downloadCSV(event) {
  if (!event || event.attendees.length === 0) return;

  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Name,Email,Ticket ID\n";

  event.attendees.forEach(att => {
    csvContent += `${att.name},${att.email},${att.ticketId}\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `${event.title}_attendees.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


// Initialize
renderEvents();
