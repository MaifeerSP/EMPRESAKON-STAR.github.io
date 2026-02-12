let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let total = JSON.parse(localStorage.getItem("total")) || 0;

document.addEventListener("DOMContentLoaded", actualizarCarrito);

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("active");
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  localStorage.setItem("total", JSON.stringify(total));
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  total += precio;
  guardarCarrito();
  actualizarCarrito();
}

function actualizarCarrito() {
  const contenedor = document.getElementById("cart-items");
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="empty-cart">Tu carrito está vacío</p>`;
    document.getElementById("cart-count").innerText = 0;
    document.getElementById("cart-total").innerText = "0.00";
    return;
  }

  carrito.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.nombre}</p>
      <span>$${item.precio.toFixed(2)}</span>
      <button onclick="eliminarItem(${index})">❌</button>

    `;
    contenedor.appendChild(div);
  });

  document.getElementById("cart-count").innerText = carrito.length;
  document.getElementById("cart-total").innerText = total.toFixed(2);
}
function eliminarItem(index) {
  carrito.splice(index, 1);

  // Recalcular el total correctamente
  total = carrito.reduce((suma, item) => suma + item.precio, 0);

  guardarCarrito();
  actualizarCarrito();
}
