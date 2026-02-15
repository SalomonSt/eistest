const STORAGE_KEY = "eisexpress.orders";

const orderForm = document.getElementById("order-form");
const kitchenList = document.getElementById("kitchen-list");
const kpiCreated = document.getElementById("kpi-created");
const kpiProgress = document.getElementById("kpi-progress");
const kpiDone = document.getElementById("kpi-done");

const productEl = document.getElementById("product");
const customerEl = document.getElementById("customer");
const qtyEl = document.getElementById("qty");
const noteEl = document.getElementById("note");

function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function nextStatus(status) {
  if (status === "Offen") return "In Arbeit";
  if (status === "In Arbeit") return "Fertig";
  return "Fertig";
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function render() {
  const orders = loadOrders().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  kitchenList.innerHTML = "";

  const counts = {
    created: orders.length,
    progress: orders.filter((o) => o.status === "In Arbeit").length,
    done: orders.filter((o) => o.status === "Fertig").length,
  };

  kpiCreated.textContent = String(counts.created);
  kpiProgress.textContent = String(counts.progress);
  kpiDone.textContent = String(counts.done);

  if (!orders.length) {
    kitchenList.innerHTML = "<li class='ticket'>Noch keine Bestellungen vorhanden.</li>";
    return;
  }

  for (const order of orders) {
    const li = document.createElement("li");
    li.className = "ticket";
    li.innerHTML = `
      <header>
        <strong>${order.qty}× ${order.product}</strong>
        <span class="badge ${statusClass(order.status)}">${order.status}</span>
      </header>
      <div><strong>Kunde/Tisch:</strong> ${order.customer}</div>
      <div><strong>Notiz:</strong> ${order.note || "-"}</div>
      <div><strong>Zeit:</strong> ${formatTime(order.createdAt)}</div>
      <div class="ticket-actions">
        <button data-id="${order.id}" data-action="next">Nächster Status</button>
        <button data-id="${order.id}" data-action="delete">Erledigt/Entfernen</button>
      </div>
    `;
    kitchenList.appendChild(li);
  }
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newOrder = {
    id: crypto.randomUUID(),
    customer: customerEl.value.trim(),
    product: productEl.value,
    qty: Number(qtyEl.value) || 1,
    note: noteEl.value.trim(),
    status: "Offen",
    createdAt: new Date().toISOString(),
  };

  const orders = loadOrders();
  orders.push(newOrder);
  saveOrders(orders);

  orderForm.reset();
  qtyEl.value = "1";
  render();
});

kitchenList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const id = target.dataset.id;
  const action = target.dataset.action;

  const orders = loadOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return;

  if (action === "next") {
    orders[index].status = nextStatus(orders[index].status);
  }

  if (action === "delete") {
    orders.splice(index, 1);
  }

  saveOrders(orders);
  render();
});

window.addEventListener("storage", render);

render();
