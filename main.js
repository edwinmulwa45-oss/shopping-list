let items = JSON.parse(localStorage.getItem("items")) || [];

const list = document.getElementById("list");
const totalEl = document.getElementById("total");

// ADD
document.getElementById("add").onclick = () => {
  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value);

  if (!name || isNaN(price)) return;

  items.push({
    id: Date.now(),
    name,
    price,
    done: false
  });

  save();
  render();

  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
};

// CLEAR
document.getElementById("clear").onclick = () => {
  items = [];
  save();
  render();
};

// SAVE
function save() {
  localStorage.setItem("items", JSON.stringify(items));
}

// RENDER
function render() {
  list.innerHTML = "";

  items.forEach(item => {
    const li = document.createElement("li");

    if (item.done) li.classList.add("done");

    li.innerHTML = `
      <span>${item.name}</span>
      <span>ksh${item.price}</span>
    `;

    // TOGGLE (click anywhere)
    li.onclick = () => {
      item.done = !item.done;
      save();
      render();
    };

    list.appendChild(li);
  });

  updateTotal();
}

// TOTAL = ONLY UNCHECKED
function updateTotal() {
  const total = items
    .filter(item => !item.done) // 👈 key change
    .reduce((sum, item) => sum + item.price, 0);

  totalEl.textContent = total.toFixed(2);
}

render();