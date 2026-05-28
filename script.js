let currentImageIndex = 1;
let currentQuantity = 0;
let cartQuantity = 0;
const maxImages = 4;

const mainProductImg = document.getElementById('mainProductImg');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxMainImg = document.getElementById('lightboxMainImg');
const cartDropdown = document.getElementById('cartDropdown');
const cartBadge = document.getElementById('cartBadge');
const cartContent = document.getElementById('cartContent');
const qtyDisplay = document.getElementById('qtyDisplay');

function switchImage(index, isLightbox = false) {
  currentImageIndex = parseInt(index);
  const newSrc = `./images/image-product-${currentImageIndex}.jpg`;
  
  if (!isLightbox) {
    mainProductImg.src = newSrc;
    document.querySelectorAll('.product-gallery .thumb-container').forEach(thumb => {
      thumb.classList.toggle('active', thumb.dataset.index == currentImageIndex);
    });
  } else {
    lightboxMainImg.src = newSrc;
    document.querySelectorAll('.lightbox-thumbs .thumb-container').forEach(thumb => {
      thumb.classList.toggle('active', thumb.dataset.lightboxIndex == currentImageIndex);
    });
  }
}

document.querySelectorAll('.product-gallery .thumb-container').forEach(thumb => {
  thumb.addEventListener('click', () => switchImage(thumb.dataset.index, false));
});

document.querySelectorAll('.lightbox-thumbs .thumb-container').forEach(thumb => {
  thumb.addEventListener('click', () => switchImage(thumb.dataset.lightboxIndex, true));
});

mainProductImg.addEventListener('click', () => {
  if (window.innerWidth > 850) { // Tylko na desktopie
    lightboxModal.classList.add('open');
    switchImage(currentImageIndex, true);
  }
});

document.getElementById('lightboxClose').addEventListener('click', () => {
  lightboxModal.classList.remove('open');
});

document.getElementById('lightboxNext').addEventListener('click', () => {
  let idx = currentImageIndex + 1 > maxImages ? 1 : currentImageIndex + 1;
  switchImage(idx, true);
});
document.getElementById('lightboxPrev').addEventListener('click', () => {
  let idx = currentImageIndex - 1 < 1 ? maxImages : currentImageIndex - 1;
  switchImage(idx, true);
});

document.getElementById('mobileNext').addEventListener('click', () => {
  let idx = currentImageIndex + 1 > maxImages ? 1 : currentImageIndex + 1;
  switchImage(idx, false);
});
document.getElementById('mobilePrev').addEventListener('click', () => {
  let idx = currentImageIndex - 1 < 1 ? maxImages : currentImageIndex - 1;
  switchImage(idx, false);
});

const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  navLinks.classList.add('active');
  menuOverlay.classList.add('active');
});

const closeMenu = () => {
  navLinks.classList.remove('active');
  menuOverlay.classList.remove('active');
};
document.getElementById('mobileCloseBtn').addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

// --- LICZNIK SZTUK ---
document.getElementById('qtyPlus').addEventListener('click', () => {
  currentQuantity++;
  qtyDisplay.textContent = currentQuantity;
});

document.getElementById('qtyMinus').addEventListener('click', () => {
  if (currentQuantity > 0) {
    currentQuantity--;
    qtyDisplay.textContent = currentQuantity;
  }
});

// --- KOSZYK ---
document.getElementById('cartToggle').addEventListener('click', () => {
  cartDropdown.classList.toggle('open');
});

document.getElementById('addToCartBtn').addEventListener('click', () => {
  if (currentQuantity > 0) {
    cartQuantity += currentQuantity;
    currentQuantity = 0;
    qtyDisplay.textContent = 0;
    renderCart();
  }
});

function renderCart() {
  if (cartQuantity > 0) {
    cartBadge.textContent = cartQuantity;
    cartBadge.style.display = 'block';
    
    const total = (125.00 * cartQuantity).toFixed(2);
    cartContent.innerHTML = `
      <div class="cart-filled-item">
        <img src="./images/image-product-1-thumbnail.jpg" alt="" class="prod-thumb">
        <div class="item-info">
          <p>Fall Limited Edition Sneakers</p>
          <p>$125.00 x ${cartQuantity} <strong>$${total}</strong></p>
        </div>
        <button class="delete-item-btn" id="deleteItemBtn" aria-label="Usuń przedmiot">
          <img src="./images/icon-delete.svg" alt="">
        </button>
      </div>
      <button class="checkout-btn">Checkout</button>
    `;
    
    document.getElementById('deleteItemBtn').addEventListener('click', () => {
      cartQuantity = 0;
      renderCart();
    });
  } else {
    cartBadge.style.display = 'none';
    cartContent.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
  }
}