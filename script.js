const APIKEY = "d54b108e96c80d6717d844eba8dad9a6";
const URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");

// ✅ Speak function using Web Speech API
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US'; // Use 'hi-IN' for Hindi
  speechSynthesis.speak(utterance);
}

// ✅ Main weather function with voice
async function checkWeather(city = "Patna") {
  try {
    const res = await fetch(URL + city + `&appid=${APIKEY}`);
    const data = await res.json();

    if (data.cod === "404") {
      document.querySelector(".city").innerHTML = "City not found";
      document.querySelector(".temp").innerHTML = "--°C";
      document.querySelector(".humidity").innerHTML = "--%";
      document.querySelector(".wind").innerHTML = "-- Km/h";
      speak("Sorry, I could not find the city you entered.");
      return;
    }

    // Update UI
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.floor(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";

    // Prepare and speak the weather summary
    const weatherSummary = `The current weather in ${data.name} is ${Math.floor(data.main.temp)} degrees Celsius, humidity is ${data.main.humidity} percent, and wind speed is ${data.wind.speed} kilometers per hour.`;
    speak(weatherSummary);
  } catch (error) {
    console.error("Error fetching weather:", error);
    speak("Something went wrong while fetching the weather.");
  }
}

// 🔘 Events
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchBox.value);
  }
});

// 🌤️ Load default weather on page load
checkWeather();


