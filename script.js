const STORAGE_KEY = "isabel_birthday_rsvp";

function loadRsvps() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveRsvps(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function renderRsvps(entries) {
  const list = document.getElementById("rsvp-list");
  if (!list) return;

  list.innerHTML = "";

  if (entries.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No RSVPs yet.";
    list.appendChild(empty);
    return;
  }

  entries.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = `${entry.name} — ${entry.phone}`;
    list.appendChild(item);
  });
}

function setupRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");

  if (!form || !status) return;

  const entries = loadRsvps();
  renderRsvps(entries);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!name || !phone) {
      status.textContent = "Please fill in both fields.";
      return;
    }

    entries.push({ name, phone });
    saveRsvps(entries);
    renderRsvps(entries);
    form.reset();
    status.textContent = "Thanks! Your RSVP has been saved.";
  });
}

setupRsvpForm();
