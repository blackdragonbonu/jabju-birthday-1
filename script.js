const STORAGE_KEY = "isabel_birthday_rsvp";

function getEndpoint() {
  return window.APP_CONFIG?.RSVP_ENDPOINT?.trim() ?? "";
}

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

async function sendToEndpoint(entry) {
  const endpoint = getEndpoint();
  if (!endpoint) return { ok: false, skipped: true };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...entry,
      submittedAt: new Date().toISOString(),
    }),
  });

  return { ok: response.ok, skipped: false };
}

function setupRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");

  if (!form || !status) return;

  const entries = loadRsvps();
  renderRsvps(entries);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!name || !phone) {
      status.textContent = "Please fill in both fields.";
      return;
    }

    const entry = { name, phone };

    entries.push(entry);
    saveRsvps(entries);
    renderRsvps(entries);

    try {
      const result = await sendToEndpoint(entry);
      if (result.skipped) {
        status.textContent = "Saved on this device. Add RSVP_ENDPOINT in config.js to receive all RSVPs centrally.";
      } else if (result.ok) {
        status.textContent = "Thanks! RSVP submitted successfully.";
      } else {
        status.textContent = "Saved locally, but remote RSVP endpoint returned an error.";
      }
    } catch {
      status.textContent = "Saved locally, but could not send RSVP to remote endpoint.";
    }

    form.reset();
  });
}

setupRsvpForm();
