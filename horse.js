(async function () {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('horse') || 'raju';

  const res = await fetch('horses.json');
  const data = await res.json();
  const horse = data.stallions.find(h => h.slug === slug);

  if (!horse) {
    document.body.innerHTML = "<p>Horse not found.</p>";
    return;
  }

  // Fill text fields
  document.getElementById('horse-name').textContent = horse.name;
  document.getElementById('farm-name').textContent = horse.farm_name;
  document.getElementById('horse-description').textContent = horse.description;
  document.getElementById('horse-age').textContent = horse.age;
  document.getElementById('horse-breed').textContent = horse.breed;
  document.getElementById('horse-height').textContent = horse.height;
  document.getElementById('horse-color').textContent = horse.color;
  document.getElementById('horse-studfee').textContent = horse.stud_fee;

  // Build carousel
  const carousel = document.getElementById('carousel');
  const slides = [];

  // Images
  horse.images.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    if (i === 0) img.classList.add('active');
    carousel.appendChild(img);
    slides.push(img);
  });

  // Optional video
  if (horse.video_url) {
    const iframe = document.createElement('iframe');
    iframe.src = horse.video_url;
    iframe.allowFullscreen = true;
    carousel.appendChild(iframe);
    slides.push(iframe);
  }

  // Controls
  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.innerHTML = `
    <button id="prev">&#10094;</button>
    <button id="next">&#10095;</button>
  `;
  carousel.appendChild(controls);

  let current = 0;
  document.getElementById('prev').addEventListener('click', () => {
    slides[current].classList.remove('active');
    current = (current - 1 + slides.length) % slides.length;
    slides[current].classList.add('active');
  });
  document.getElementById('next').addEventListener('click', () => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  });
})();
