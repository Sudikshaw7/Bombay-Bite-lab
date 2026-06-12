import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ================================
// NAVBAR
// ================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  lastScroll = y;
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navDrawer = document.getElementById('navDrawer');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navDrawer.classList.toggle('open');
});

navDrawer.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navDrawer.classList.remove('open');
  });
});

// ================================
// HERO ENTRANCE — POP
// ================================
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
heroTl
  .from('#heroTitle', { y: 60, scale: 0.85, opacity: 0, duration: 1.2 })
  .from('#heroCta', { y: 40, scale: 0.8, opacity: 0, duration: 1 }, '-=0.6')
  .from('.scroll-indicator', { y: 20, opacity: 0, duration: 0.8 }, '-=0.4');

// (Parallax image layers replaced by hero-tunnel canvas animation)

// ================================
// FEATURED DISHES
// ================================
const dishes = [
  { name: 'Masala Dosa', price: '₹250', img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&q=80' },
  { name: 'Paneer Tikka', price: '₹320', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
  { name: 'Garlic Naan', price: '₹80', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80' },
  { name: 'Gulab Jamun', price: '₹120', img: 'https://images.unsplash.com/photo-1621266872008-88a3a3eac8cc?w=400&q=80' },
  { name: 'Chole Bhature', price: '₹200', img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80' },
  { name: 'Pav Bhaji', price: '₹180', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80' },
  { name: 'Dal Makhani', price: '₹280', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80' },
  { name: 'Samosas', price: '₹120', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80' },
  { name: 'Mango Lassi', price: '₹150', img: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80' },
];

const dishesGrid = document.getElementById('dishesGrid');
dishes.forEach((dish, i) => {
  const card = document.createElement('div');
  card.className = 'dish-card';
  card.innerHTML = `
    <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
    <div class="dish-info">
      <h3>${dish.name}</h3>
      <span>${dish.price}</span>
    </div>
  `;
  dishesGrid.appendChild(card);
});

// Dish cards — POP + ZOOM on scroll
const dishCards = gsap.utils.toArray('.dish-card');
dishCards.forEach((card, i) => {
  gsap.from(card, {
    scale: 0.5,
    opacity: 0,
    y: 60,
    duration: 1,
    ease: 'back.out(1.7)',
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
});

// ================================
// GALLERY
// ================================
const galleryImages = [
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80',
  'https://images.unsplash.com/photo-1593001872095-7d5b3868fb1d?w=400&q=80',
  'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
  'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80',
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
];

const galleryGrid = document.getElementById('galleryGrid');
galleryImages.forEach((img, i) => {
  const item = document.createElement('div');
  item.className = 'gallery-item';
  item.innerHTML = `<img src="${img}" alt="Gallery ${i + 1}" loading="lazy" />`;
  galleryGrid.appendChild(item);
});

// Gallery items — POP on scroll
const galleryItems = gsap.utils.toArray('.gallery-item');
galleryItems.forEach((item, i) => {
  gsap.from(item, {
    scale: 0.6,
    opacity: 0,
    duration: 0.8,
    ease: 'back.out(1.4)',
    delay: i * 0.08,
    scrollTrigger: {
      trigger: item,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
});

// ================================
// INSTAGRAM CAROUSEL
// ================================
const instaCarousel = document.getElementById('instaCarousel');
const instaImages = galleryImages.slice(0, 6);
instaImages.forEach((img, i) => {
  const item = document.createElement('div');
  item.className = 'insta-item';
  item.dataset.index = i;
  item.innerHTML = `<img src="${img}" alt="Instagram ${i + 1}" loading="lazy" />`;
  instaCarousel.appendChild(item);
});

let instaIndex = 0;
function updateInstaCarousel() {
  const items = instaCarousel.querySelectorAll('.insta-item');
  items.forEach((item, i) => {
    const offset = i - instaIndex;
    const x = offset * 130;
    const rotateY = offset * -30;
    const z = offset === 0 ? 50 : -Math.abs(offset) * 30;
    const scale = offset === 0 ? 1.2 : 0.85;
    const opacity = Math.abs(offset) > 2 ? 0 : 1;
    gsap.to(item, {
      x, rotationY: rotateY, z, scale, opacity,
      duration: 0.6,
      ease: 'power2.out',
    });
  });
}

updateInstaCarousel();
setInterval(() => {
  instaIndex = (instaIndex + 1) % 6;
  updateInstaCarousel();
}, 2000);

// ================================
// REVEAL-UP ELEMENTS — POP
// ================================
document.querySelectorAll('.reveal-up').forEach(el => {
  gsap.from(el, {
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
});

// ================================
// RESERVATION FORM
// ================================
const resForm = document.getElementById('reservationForm');
const feedback = document.getElementById('formFeedback');

const dateInput = document.getElementById('resDate');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);
dateInput.value = today;

resForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('resName').value.trim();
  const email = document.getElementById('resEmail').value.trim();
  const phone = document.getElementById('resPhone').value.trim();
  const guests = document.getElementById('resGuests').value;
  const date = document.getElementById('resDate').value;
  const time = document.getElementById('resTime').value;
  const notes = document.getElementById('resNotes').value.trim();

  if (!name || !email || !phone || !guests || !date || !time) {
    feedback.textContent = 'please fill in all required fields.';
    feedback.className = 'form-feedback error';
    return;
  }

  feedback.textContent = `thank you, ${name}! your table for ${guests} on ${date} at ${time} is reserved. we'll confirm via ${email}.`;
  feedback.className = 'form-feedback success';
  resForm.reset();
  dateInput.value = today;
});

// Initial call to set positions
ScrollTrigger.refresh();
