/*
  THE FORAGER SITE CONTENT
  Paste or edit menu items in this array. Leave it empty to show the call-us message.
  Prices are strings so values such as "MP" can be used.
*/
const MENU = [
  { category: "Starters", items: [
    { name: "Calamari", price: "18", description: "Poblano peppers / Peppadew peppers / Fra Diavlo" },
    { name: "Stuffed Dates", price: "16", description: "Medjool dates / Goat cheese / Bleu cheese / Applewood smoked bacon / Toasted almonds / Baby arugula" },
    { name: "Bruschetta", price: "13", description: "Vine-ripened tomato / Garlic / Parmesan cheese / Balsamic reduction" },
    { name: "Smoked Whitefish Dip", price: "16", description: "House-smoked whitefish / Toast points" },
    { name: "Mushroom Crostini", price: "13", description: "Rustic mushroom blend / Whipped goat cheese / Balsamic reduction. Served chilled." },
    { name: "Forager Truffle Fries", price: "10", description: "Truffle infused olive oil / Parmesan cheese / Garlic herb seasoning" }
  ]},
  { category: "Chef's Cuts", note: "Add: Mushrooms and onions $4 · Bleu cheese compound butter $3 · Sauteed shrimp $8 · Au Poivre $5", items: [
    { name: "USDA Prime Ribeye, 16 oz.", price: "MP" },
    { name: "New York Strip, 14 oz.", price: "42" },
    { name: "Sirloin, 8 oz.", price: "21" },
    { name: "Bone-In Porkchop, 14 oz.", price: "23", description: "Apple cranberry chutney" }
  ]},
  { category: "Field & Stream", note: "All Field and Stream and Chef's Cut items are served with a choice of potato and vegetable.", items: [
    { name: "Pork Schnitzel", price: "26", description: "Cognac mushroom & mustard gravy / Caramelized onions / Applewood smoked bacon" },
    { name: "Miller’s Amish Chicken", price: "20", description: "Herbs de Provence / Chicken gravy" },
    { name: "Forager Meatloaf", price: "20", description: "Ground bison and beef blend / Bacon / Rustic mushroom gravy" },
    { name: "North Road Salmon", price: "42", description: "Lemon caper crab butter" },
    { name: "Twin Crab Cakes", price: "36", description: "Blue crab / Whole grain mustard aioli / Lemon butter" },
    { name: "Great Lakes Walleye", price: "31", description: "Lemon caper beurre blanc" }
  ]},
  { category: "Sandwiches & Specialities", note: "Choice of Forager chips or fries. Upgrade to truffle fries or a side salad $3.25.", items: [
    { name: "Forager Burger", price: "16", description: "6 oz. patty / White cheddar / Mushroom blend / Garlic aioli" },
    { name: "Build Your Own Burger", price: "13", description: "6 oz. patty your way. Special toppings additional: Bacon $2.50, fried egg $2.50, mushroom blend $2.50" },
    { name: "Chicken Bacon Ranch Wrap", price: "16", description: "Crispy chicken / Ranch / Bacon / Romaine / Tomato / Cucumber / White cheddar" },
    { name: "BBQ Pork Sandwich", price: "15", description: "Slow roasted pulled pork / Smoked cheddar / Traverse City cherry BBQ" },
    { name: "Cuban Pork Tacos", price: "15", description: "Napa cabbage / Pico de gallo / White cheddar / Radish / Jalapeno / Cilantro lime creme" },
    { name: "Avocado BLT", price: "15", description: "Applewood smoked bacon / Vine-ripened tomato / Haas avocado / Lettuce / Mayo" },
    { name: "Fried Shrimp", price: "24", description: "Coleslaw" },
    { name: "French Dip", price: "18", description: "Shaved roast beef / Caramelized onion / Provolone / Au jus" },
    { name: "Sweet & Spicy Shrimp Tacos", price: "17", description: "Napa cabbage / Avocado / Jalapeno / Cilantro pineapple salsa / Sweet and spicy sauce" },
    { name: "Buttermilk Chicken Tenders", price: "16", description: "Coleslaw" }
  ]},
  { category: "Greens", items: [
    { name: "Beet & Goat Cheese Salad", price: "15", description: "Arcadia lettuce / Candied walnuts / Golden raisins / Truffle honey vinaigrette" },
    { name: "Caesar Salad", price: "13", description: "Romaine hearts / Croutons / Parmesan / House Caesar" },
    { name: "House Salad", price: "12", description: "Arcadia lettuce / Tomato / Cucumber / Croutons / Red onion" }
  ]},
  { category: "Soup", items: [
    { name: "French Onion Crock", price: "9", description: "Caramelized onions / Toasted bread / Guyere cheese" },
    { name: "Soup of the Day", price: "MP", description: "Cup or bowl" }
  ]},
  { category: "Sides", items: [
    { name: "Side House Salad", price: "6" },
    { name: "Side Caesar", price: "6" },
    { name: "Regular Fries", price: "6" },
    { name: "Mashed Potatoes", price: "5" },
    { name: "Baked Potato", price: "5", description: "After 4 PM" },
    { name: "Side Vegetables", price: "5" },
    { name: "Forager Coleslaw", price: "4" }
  ]}
];

const HOURS = {
  0: { open: 11 * 60, close: 19 * 60 },
  1: null,
  2: { open: 11 * 60, close: 21 * 60 },
  3: { open: 11 * 60, close: 21 * 60 },
  4: { open: 11 * 60, close: 21 * 60 },
  5: { open: 11 * 60, close: 22 * 60 },
  6: { open: 11 * 60, close: 22 * 60 }
};

const DIRECTIONS_URL = "https://maps.app.goo.gl/evbYLNfs9zvjQimW7";
const PHONE = "231-648-6052";
const EMAIL = "info@the-forager.com";

function icon(name) {
  const paths = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    phone: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
}

function renderHeader() {
  const current = document.body.dataset.page || "home";
  const links = [
    ["home", "Home", "index.html"],
    ["menu", "Menu", "menu.html"],
    ["about", "About", "about.html"],
    ["gift-cards", "Gift cards", "gift-cards.html"],
    ["reservations", "Reservations", "reservations.html"]
  ];
  const nav = links.map(([id, label, href]) =>
    `<a href="${href}"${current === id ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("");
  document.getElementById("site-header").innerHTML = `
    <header class="site-header">
      <a class="brand" href="index.html" aria-label="The Forager home">
        <span class="brand-name">The Forager</span>
        <span class="brand-tagline">BOLD GREAT LAKES CUISINE</span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav">
        ${icon("menu")}
      </button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">
        ${nav}
        <a class="nav-reserve" href="reservations.html">Reserve</a>
      </nav>
    </header>`;
  const toggle = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    toggle.innerHTML = icon(open ? "menu" : "close");
    mainNav.classList.toggle("is-open", !open);
  });
  mainNav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.innerHTML = icon("menu");
    }
  });
}

function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <div>
            <div class="footer-brand">The Forager</div>
            <div class="footer-contact">
              <p>101 E Edgerton St, Howard City, MI 49329</p>
              <p><a href="tel:+12316486052">${PHONE}</a></p>
              <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
            </div>
          </div>
          <nav class="footer-links" aria-label="Legal links">
            <a href="terms.html">Terms &amp; Conditions</a>
            <a href="privacy.html">Privacy Policy</a>
            <a href="accessibility.html">Accessibility Statement</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>© 2026 by The Forager</span>
          <span>Powered by <a href="https://simplytechmi.com/" target="_blank" rel="noopener noreferrer">SIMPLYtech</a></span>
        </div>
      </div>
    </footer>
    <div class="mobile-bar">
      <a href="tel:+12316486052">${icon("phone")}<span>Call</span></a>
      <a href="${DIRECTIONS_URL}" target="_blank" rel="noopener noreferrer">${icon("pin")}<span>Directions</span></a>
    </div>`;
}

function getMichiganParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Detroit",
    weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(date);
  const get = type => parts.find(part => part.type === type)?.value;
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { day: dayMap[get("weekday")], minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function updateOpenStatus() {
  const status = document.getElementById("open-status");
  if (!status) return;
  const detail = document.getElementById("status-detail");
  const dot = document.getElementById("status-dot");
  const now = getMichiganParts();
  const hours = HOURS[now.day];
  const open = Boolean(hours && now.minutes >= hours.open && now.minutes < hours.close);
  status.textContent = open ? "Open now" : "Closed";
  detail.textContent = hours
    ? (open ? "The Forager is currently open." : `Today's hours: ${formatTime(hours.open)} – ${formatTime(hours.close)} (Michigan time).`)
    : "Closed today. Monday hours are not listed.";
  dot.classList.toggle("is-open", open);
}
function formatTime(minutes) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const suffix = hour >= 12 ? "pm" : "am";
  const displayHour = hour % 12 || 12;
  return `${displayHour}${minute ? ":" + String(minute).padStart(2, "0") : ""}${suffix}`;
}

function renderMenu() {
  const container = document.getElementById("menu-content");
  if (!container) return;
  if (!Array.isArray(MENU) || MENU.length === 0) {
    const empty = document.createElement("p");
    empty.className = "menu-empty";
    empty.textContent = "Our menu is being updated. Call us at 231-648-6052.";
    container.appendChild(empty);
    return;
  }
  MENU.forEach(category => {
    const section = document.createElement("section");
    section.className = "menu-category";
    const heading = document.createElement("h2");
    heading.textContent = category.category;
    section.appendChild(heading);
    if (category.note) {
      const note = document.createElement("p");
      note.className = "menu-note";
      note.textContent = category.note;
      section.appendChild(note);
    }
    const items = document.createElement("div");
    items.className = "menu-items";
    category.items.forEach(item => {
      const article = document.createElement("article");
      article.className = "menu-item";
      const head = document.createElement("div");
      head.className = "menu-item-head";
      const name = document.createElement("span");
      name.textContent = item.name;
      const price = document.createElement("span");
      price.className = "menu-price";
      price.textContent = item.price;
      head.append(name, price);
      article.appendChild(head);
      if (item.description) {
        const description = document.createElement("p");
        description.className = "menu-description";
        description.textContent = item.description;
        article.appendChild(description);
      }
      items.appendChild(article);
    });
    section.appendChild(items);
    container.appendChild(section);
  });
  const extras = document.createElement("p");
  extras.className = "menu-note";
  extras.textContent = "Add cheese to any burger or sandwich $2.00: American / White Cheddar / Local Bleu / Smoked Cheddar / Provolone / Swiss. Add protein to any salad: Grilled Chicken +7, Steak +8, Shrimp +8, Salmon +20. House-made dressings: Balsamic Vinaigrette / Forager Ranch / Bleu Cheese / 1000 Island / Caesar / French / Truffle Honey Vinaigrette / Italian / Honey Mustard.";
  container.appendChild(extras);
  const caution = document.createElement("p");
  caution.className = "menu-note";
  caution.textContent = "For guests with allergies: The scratch-made kitchen cannot guarantee an allergy-free meal or prevent cross-contamination. Ask your server about menu items cooked to order or served raw. An 18% service charge is automatically added to groups of 6 or more.";
  container.appendChild(caution);
}

function setupReservationForm() {
  const form = document.getElementById("reservation-form");
  if (!form) return;
  const dateInput = form.elements.date;
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Detroit" }).format(new Date());
  dateInput.min = today;
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = [
      "Reservation request for The Forager",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Date: ${data.get("date")}`,
      `Time: ${data.get("time")}`,
      `Party size: ${data.get("party")}`,
      `Notes: ${data.get("notes") || "None"}`,
      "",
      "This is a reservation request, not a confirmed booking."
    ].join("\n");
    const subject = "Reservation request";
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.getElementById("form-message").textContent = "Your email app should open with the request ready to send. Your booking is not confirmed until the restaurant replies.";
    window.location.href = mailto;
  });
}

renderHeader();
renderFooter();
updateOpenStatus();
renderMenu();
setupReservationForm();
if (document.getElementById("open-status")) {
  window.setInterval(updateOpenStatus, 60000);
}
