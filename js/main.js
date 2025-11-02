const API_KEY = "4e75289f543a419a802143316253110";

document.getElementById("find").addEventListener("click", () => {
  const city = document.getElementById("search").value.trim();
  if (city) getWeather(city);
});

let typingTimer;
document.getElementById("search").addEventListener("keyup", () => {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    const city = document.getElementById("search").value.trim();
    if (city) getWeather(city);
  }, 600);
});

async function getWeather(city = "Cairo") {
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3`
    );
    const data = await res.json();
    displayWeather(data);
    console.log(data);
    
  } catch (error) {
    console.error(error);
  }
}

function displayWeather(data) {
  const container = document.getElementById("weatherCards");
  container.innerHTML = "";

  data.forecast.forecastday.forEach((day) => {
    const date = new Date(day.date);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const icon = "https:" + day.day.condition.icon;

    const card = document.createElement("div");
    card.className = "col-lg-4 col-md-6";
    card.innerHTML = `
      <div class="weather-card h-100">
        <div class="d-flex justify-content-between">
          <h6>${dayName}</h6>
          <small>${day.date}</small>
        </div>
        <h3 class="mt-2">${data.location.name}</h3>
        <h2>${day.day.avgtemp_c}°C</h2>
        <img src="${icon}" alt="weather icon">
        <p class="text-blue mt-2">${day.day.condition.text}</p>
        <div class="d-flex justify-content-around mt-3 small">
          <span>💧 ${day.day.avghumidity}%</span>
          <span>🌬️ ${day.day.maxwind_kph} km/h</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

getWeather();


const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});
