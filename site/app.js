const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const filter = document.getElementById("status-filter");
const list = document.getElementById("service-list");

function renderServices() {
  const selected = filter.value;

  const filtered = services.filter(service =>
    selected === "All" || service.status === selected
  );

  list.replaceChildren();

  if (filtered.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No services match this status.";
    list.appendChild(message);
    return;
  }

  filtered.forEach(service => {
    const card = document.createElement("div");
    card.className = "service";

    const title = document.createElement("h3");
    title.textContent = service.name;

    const badge = document.createElement("span");
    badge.className = `badge ${service.status.toLowerCase()}`;
    badge.textContent = service.status;

    const update = document.createElement("p");
    update.textContent = service.update;

    card.append(title, badge, update);
    list.appendChild(card);
  });
}

filter.addEventListener("change", renderServices);
renderServices();

document.getElementById("incident-form")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const service = document.getElementById("service").value;
    const summary = document.getElementById("summary").value.trim();

    const serviceError = document.getElementById("service-error");
    const summaryError = document.getElementById("summary-error");
    const confirmation = document.getElementById("confirmation");

    serviceError.textContent = "";
    summaryError.textContent = "";
    confirmation.textContent = "";

    let valid = true;

    if (!service) {
      serviceError.textContent = "Please select a service.";
      valid = false;
    }

    if (summary.length < 10 || summary.length > 120) {
      summaryError.textContent =
        "Summary must contain 10–120 characters.";
      valid = false;
    }

    if (!valid) return;

    confirmation.textContent =
      `Demo report accepted for ${service}.`;
  });