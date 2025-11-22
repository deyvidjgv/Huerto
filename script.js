/* jshint esversion: 6 */
/* jshint browser: true */
/* global emailjs */

document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll Effect ---
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scroll');
    } else {
      header.classList.remove('scroll');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('#main-nav a');

  if (menuToggle && mainNav) {
    // Toggle menu on button click
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mainNav.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
      }
    });
  }

  // --- Lightbox Functionality ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTriggers = document.querySelectorAll('.card img[data-full]');

  function openLightbox(element) {
    const fullSrc = element.getAttribute('data-full');
    lightboxImg.src = fullSrc;
    lightbox.classList.add('active');
  }

  lightboxTriggers.forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      lightbox.classList.remove('active');
      lightboxImg.src = '';
    }
  });

  // --- Slider con botones ---
  const imagenes = document.querySelectorAll('.slider ul li');
  let indiceActual = 0;

  function mostrarImagen(indice) {
    imagenes.forEach((img, i) => {
      img.style.display = i === indice ? 'block' : 'none';
    });
  }

  const btnAnterior = document.getElementById('anterior');
  const btnSiguiente = document.getElementById('siguiente');

  if (btnAnterior && btnSiguiente && imagenes.length > 0) {
    btnAnterior.addEventListener('click', function () {
      indiceActual = indiceActual > 0 ? indiceActual - 1 : imagenes.length - 1;
      mostrarImagen(indiceActual);
    });

    btnSiguiente.addEventListener('click', function () {
      indiceActual = indiceActual < imagenes.length - 1 ? indiceActual + 1 : 0;
      mostrarImagen(indiceActual);
    });

    mostrarImagen(indiceActual);
  }

  // --- Validación de formulario ---
  const contactForm = document.querySelector('#contacto form');

  function validarFormulario(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();

    if (nombre === '') {
      return;
    }
    if (email === '') {
      return;
    }
    if (telefono === '') {
      return;
    }

    // Convertir el número a entero
    const numTel = parseInt(telefono);

    // Validar rango colombiano
    if (isNaN(numTel) || numTel < 3000000000 || numTel > 3999999999) {
      alert(
        'El número debe ser un celular colombiano válido (10 dígitos que comienzan con 3).'
      );
      return;
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', validarFormulario);
  }
});

/*tienda de carrito*/
let cart = [];

function updateCart() {
  const items = document.getElementById('items');
  const total = document.getElementById('total');
  const count = document.getElementById('count');

  items.innerHTML = '';
  let totalPrice = 0;
  let totalItems = 0;

  if (cart.length === 0) {
    items.innerHTML = `<tr><td colspan="5" id="empty">El carrito está vacío.</td></tr>`;
  } else {
    cart.forEach((item) => {
      const itemTotal = item.price * item.quantity;
      totalPrice += itemTotal;
      totalItems += item.quantity;

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.name}</td>
        <td>$${item.price.toLocaleString()}</td>
        <td>
          <div class="qtybox">
            <button class="qtybtn minus" data-id="${item.id}">-</button>
            <input type="number" class="qty" value="${
              item.quantity
            }" min="1" max="99" data-id="${item.id}">
            <button class="qtybtn plus" data-id="${item.id}">+</button>
          </div>
        </td>
        <td>$${itemTotal.toLocaleString()}</td>
        <td><button class="remove" data-id="${item.id}">🗑️</button></td>
      `;
      items.appendChild(row);
    });
  }

  total.textContent = `$${totalPrice.toLocaleString()}`;
  count.textContent = totalItems;

  // Eventos para botones de eliminar
  document.querySelectorAll('.remove').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      removeItem(id);
    });
  });

  // Eventos para botones + y -
  document.querySelectorAll('.plus').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      const item = cart.find((i) => i.id === id);
      if (item) {
        updateQty(id, item.quantity + 1);
      }
    });
  });

  document.querySelectorAll('.minus').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      const item = cart.find((i) => i.id === id);
      if (item && item.quantity > 1) {
        updateQty(id, item.quantity - 1);
      }
    });
  });

  // Evento para input manual
  document.querySelectorAll('.qty').forEach((input) => {
    input.addEventListener('change', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      const newQty = parseInt(e.currentTarget.value);
      if (newQty > 0) {
        updateQty(id, newQty);
      } else {
        updateCart(); // Restaurar valor si es inválido
      }
    });
  });
}

function addItem(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

function updateQty(id, newQty) {
  const item = cart.find((item) => item.id === id);
  if (item && newQty > 0) {
    item.quantity = parseInt(newQty);
    updateCart();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const opencart = document.getElementById('opencart');
  const close = document.getElementById('close');
  const continueBtn = document.getElementById('continue');

  // Abrir modal
  opencart.addEventListener('click', () => {
    modal.style.display = 'flex';
  });

  // Cerrar modal
  close.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  continueBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Cerrar al hacer click fuera del modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Agregar productos al carrito
  document.querySelectorAll('.comprar').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.dataset.id);
      const name = e.currentTarget.dataset.name;
      const price = parseFloat(e.currentTarget.dataset.price);

      addItem({ id, name, price });
    });
  });

  updateCart();
});

// email js
(function () {
  // Inicializa EmailJS con tu user ID (obténlo en https://www.emailjs.com)
  emailjs.init('hJFycI19wMT0fvy3C'); // <- reemplaza TU_USER_ID

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (!form) {
    console.error('Formulario no encontrado');
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.style.display = 'none';

    // Validación de campos
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !telefono || !mensaje) {
      status.textContent = 'Por favor completa todos los campos.';
      status.style.color = 'red';
      status.style.display = '';
      return;
    }

    // Enviar el formulario con EmailJS
    emailjs.sendForm('service_eqeclyx', 'template_mnik8qv', form).then(
      function (response) {
        console.log('Correo enviado exitosamente:', response);
        status.textContent =
          'Mensaje enviado correctamente. ¡Gracias! El comprobante ha sido recibido.';
        status.style.color = 'green';
        status.style.display = '';
        form.reset();
      },
      function (error) {
        console.error('Error completo:', error);
        console.error('Código de error:', error.status);
        console.error('Texto de error:', error.text);
        let mensajeError = 'Error al enviar el correo.';
        if (error.text) {
          mensajeError = 'Error: ' + error.text;
        } else if (error.status) {
          mensajeError =
            'Error ' + error.status + '. Verifica tu configuración en EmailJS.';
        }
        status.textContent = mensajeError;
        status.style.color = 'red';
        status.style.display = '';
      }
    );
  });
})(); // finalizar compra
const facturaModal = document.getElementById('factura');
const facturaTabla = document.querySelector('#facturaTabla tbody');
const facturaTotal = document.getElementById('facturaTotal');
const cerrarFactura = document.getElementById('cerrarFactura');
const closeFactura = document.getElementById('closeFactura');

// Botón checkout
const checkoutBtn = document.getElementById('checkout');

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('El carrito está vacío. Por favor agrega productos.');
      return;
    }

    facturaTabla.innerHTML = ''; // limpiar tabla
    let total = 0;

    cart.forEach((item) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>$${item.price.toLocaleString()}</td>
        <td>$${subtotal.toLocaleString()}</td>
      `;
      facturaTabla.appendChild(row);
    });

    facturaTotal.textContent = `Total: $${total.toLocaleString()}`;

    // Mostrar factura sin cerrar el carrito
    facturaModal.style.display = 'flex';
  });
}

// Cerrar modal de factura
if (cerrarFactura) {
  cerrarFactura.addEventListener(
    'click',
    () => (facturaModal.style.display = 'none')
  );
}
if (closeFactura) {
  closeFactura.addEventListener(
    'click',
    () => (facturaModal.style.display = 'none')
  );
}
if (facturaModal) {
  facturaModal.addEventListener('click', (e) => {
    if (e.target === facturaModal) facturaModal.style.display = 'none';
  });
}
