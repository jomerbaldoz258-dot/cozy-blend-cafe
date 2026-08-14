/* ==========================================================================
   Cozy Blend Café — Interactive Forms & Reservations Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPickupDeliveryToggle();
  initReservationForm();
  initOrderForm();
  initContactForm();
});

/* Toggle Pickup / Delivery */
function initPickupDeliveryToggle() {
  const switchBtns = document.querySelectorAll('#order-type-switch .tab-switch-btn');
  const deliveryAddressGroup = document.getElementById('delivery-address-group');
  const orderTypeInput = document.getElementById('order-type-input');

  switchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.getAttribute('data-mode');
      if (orderTypeInput) orderTypeInput.value = mode;

      if (deliveryAddressGroup) {
        if (mode === 'delivery') {
          deliveryAddressGroup.style.display = 'block';
        } else {
          deliveryAddressGroup.style.display = 'none';
        }
      }
    });
  });
}

/* Reservation Form */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('res-name').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;

    if (window.showToast) {
      window.showToast(`Table reserved for ${name}! ${guests} guest(s) on ${date} at ${time}. We can't wait to see you!`);
    }

    form.reset();
  });
}

/* Online Order Form */
function initOrderForm() {
  const form = document.getElementById('online-order-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('order-name').value;
    const item = document.getElementById('order-drink-select').value;
    const type = document.getElementById('order-type-input')?.value || 'pickup';

    if (window.showToast) {
      window.showToast(`Order received, ${name}! Your ${item} for ${type} will be ready in ~15 mins. ☕`);
    }

    form.reset();
  });
}

/* Contact Form */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;

    if (window.showToast) {
      window.showToast(`Thank you ${name}! Your inquiry has been sent to our café team. We'll reply within 24 hours.`);
    }

    form.reset();
  });
}
