const API_KEY = "8ada9f1e8f16621cf9f7f267dd7472a8";
const CITY = "Kyiv,UA";
async function getWeather() {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&lang=ua&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error("Помилка завантаження даних");
    const data = await res.json();

    document.getElementById("data").textContent = new Date().toLocaleString(
      "uk-UA"
    );
    document.getElementById("city").textContent = data.name;
    document.getElementById("temp").textContent = `Температура: ${Math.round(
      data.main.temp
    )}°C (Відчувається як: ${Math.round(data.main.feels_like)}°C)`;
    document.getElementById("desc").textContent = data.weather[0].description;
    document.getElementById(
      "humidity"
    ).textContent = `Вологість: ${data.main.humidity}%`;
    document.getElementById(
      "pressure"
    ).textContent = `Тиск: ${data.main.pressure} гПа`;
    document.getElementById(
      "wind"
    ).textContent = `Вітер: ${data.wind.speed} м/с`;

    document.getElementById(
      "icon"
    ).src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  } catch (err) {
    alert(err.message);
  }
}
document.getElementById("refresh").addEventListener("click", getWeather);
getWeather();
