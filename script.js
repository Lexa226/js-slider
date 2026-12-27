const slides = [
  {
    title: "Rostov-on-Don, Admiral",
    city: "Rostov-on-Don\nLCD admiral",
    area: "81 m2",
    time: "3.5 months",
    cost: "Upon request",
    image: "images/admiral.jpg",
    alt: "Two armchairs by the window in the Admiral apartment"
  },
  {
    title: "Sochi Thieves",
    city: "Sochi\nThieves",
    area: "105 m2",
    time: "4 months",
    cost: "Upon request",
    image: "images/sochi.jpg",
    alt: "Dining table and a TV on a textured wall in Sochi"
  },
  {
    title: "Rostov-on-Don Patriotic",
    city: "Rostov-on-Don\nPatriotic",
    area: "93 m2",
    time: "3 months",
    cost: "Upon request",
    image: "images/patriotic.jpg",
    alt: "Living room with white shelves and an open kitchen in the Patriotic apartment"
  }
];

const slider = document.querySelector(".slider");
const photo = slider.querySelector(".slider__photo");
const city = slider.querySelector(".slider__city");
const area = slider.querySelector(".slider__area");
const time = slider.querySelector(".slider__time");
const cost = slider.querySelector(".slider__cost");
const links = slider.querySelector(".slider__links");
const dots = slider.querySelector(".slider__dots");
let currentSlide = 0;

// Для каждого проекта создаём одну ссылку и одну точку.
slides.forEach((slide, index) => {
  const link = document.createElement("a");
  link.className = "slider__link";
  link.href = slide.image;
  link.textContent = slide.title;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showSlide(index);
  });
  links.append(link);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slider__dot";
  dot.setAttribute("aria-label", "Show " + slide.title);
  dot.addEventListener("click", () => showSlide(index));
  dots.append(dot);
});

function showSlide(index) {
  // Если вышли за границу массива, переходим на другой его конец.
  if (index < 0) {
    index = slides.length - 1;
  } else if (index >= slides.length) {
    index = 0;
  }

  currentSlide = index;
  const slide = slides[currentSlide];
  photo.src = slide.image;
  photo.alt = slide.alt;
  city.textContent = slide.city;
  area.textContent = slide.area;
  time.textContent = slide.time;
  cost.textContent = slide.cost;

  for (let i = 0; i < slides.length; i++) {
    const active = i === currentSlide;
    const link = links.children[i];
    const dot = dots.children[i];
    link.classList.toggle("is-active", active);
    dot.classList.toggle("is-active", active);
    link.setAttribute("aria-current", active);
    dot.setAttribute("aria-current", active);
  }
}

slider.querySelector(".slider__prev").addEventListener("click", () => showSlide(currentSlide - 1));
slider.querySelector(".slider__next").addEventListener("click", () => showSlide(currentSlide + 1));

showSlide(0);
