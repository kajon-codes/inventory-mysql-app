const API_URL = "http://localhost:5000/api/products";

const productIdInput = document.getElementById("productId");
const nameInput = document.getElementById("name");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const tableBody = document.querySelector("#productsTable tbody");

async function loadProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  tableBody.innerHTML = "";
  products.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.quantity}</td>
      <td>${p.price}</td>
      <td>
        <button class="edit-btn" onclick="editProduct(${p.id}, '${p.name}', ${p.quantity}, ${p.price})">Edit</button>
        <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

async function saveProduct() {
  const id = productIdInput.value;
  const name = nameInput.value.trim();
  const quantity = parseInt(quantityInput.value);
  const price = parseFloat(priceInput.value);

  if (!name || isNaN(quantity) || isNaN(price)) {
    alert("Please enter name, quantity and price");
    return;
  }

  const payload = { name, quantity, price };

  if (id) {
    // update
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } else {
    // create
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }

  clearForm();
  loadProducts();
}

function editProduct(id, name, quantity, price) {
  productIdInput.value = id;
  nameInput.value = name;
  quantityInput.value = quantity;
  priceInput.value = price;
}

async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadProducts();
}

function clearForm() {
  productIdInput.value = "";
  nameInput.value = "";
  quantityInput.value = "";
  priceInput.value = "";
}

saveBtn.addEventListener("click", saveProduct);
clearBtn.addEventListener("click", clearForm);

loadProducts();
