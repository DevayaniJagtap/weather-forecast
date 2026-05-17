const apiKey = "YOUR_OPENWEATHER_API_KEY";

const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const aqiValue = document.getElementById("aqiValue");
const visibility = document.getElementById("visibility");
const airPollution = document.getElementById("airPollution");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");
const weatherBackdrop = document.getElementById("weatherBackdrop");
const weatherVideo = document.getElementById("weatherVideo");
const dateLabel = document.getElementById("dateLabel");
const localTime = document.getElementById("localTime");
const outlookTag = document.getElementById("outlookTag");
const weatherMoodTitle = document.getElementById("weatherMoodTitle");
const weatherMoodText = document.getElementById("weatherMoodText");

const demoWeatherSamples = [
    {
        cityName: "Jaipur, IN",
        temp: "39\u00B0C",
        description: "Sunny",
        humidity: "28%",
        visibility: "10.0 km",
        feelsLike: "42\u00B0C",
        icon: "https://openweathermap.org/img/wn/01d@4x.png",
        outlook: "Great for outdoor plans",
        aqiValue: "96 - Moderate",
        airPollution: "PM10 - 52 ug/m3",
        mainCondition: "Clear",
    },
    {
        cityName: "Shimla, IN",
        temp: "7\u00B0C",
        description: "Snow",
        humidity: "72%",
        visibility: "4.0 km",
        feelsLike: "3\u00B0C",
        icon: "https://openweathermap.org/img/wn/13d@4x.png",
        outlook: "Travel with extra caution",
        aqiValue: "54 - Fair",
        airPollution: "PM2.5 - 16 ug/m3",
        mainCondition: "Snow",
    },
    {
        cityName: "Mumbai, IN",
        temp: "26\u00B0C",
        description: "Light Rain",
        humidity: "82%",
        visibility: "8.0 km",
        feelsLike: "29\u00B0C",
        icon: "https://openweathermap.org/img/wn/10d@4x.png",
        outlook: "Carry an umbrella",
        aqiValue: "74 - Fair",
        airPollution: "PM2.5 - 24 ug/m3",
        mainCondition: "Rain",
    },
    {
        cityName: "Kolkata, IN",
        temp: "24\u00B0C",
        description: "Thunderstorm",
        humidity: "88%",
        visibility: "6.0 km",
        feelsLike: "27\u00B0C",
        icon: "https://openweathermap.org/img/wn/11d@4x.png",
        outlook: "Carry an umbrella",
        aqiValue: "68 - Fair",
        airPollution: "NO2 - 20 ug/m3",
        mainCondition: "Thunderstorm",
    },
];

const weatherVideoMap = {
    clear: "https://cdn.coverr.co/videos/coverr-blue-sky-and-clouds-1560675741592?download=1080p",
    clouds: "https://cdn.coverr.co/videos/coverr-clouds-over-the-mountains-1560937909428?download=1080p",
    rain: "https://cdn.coverr.co/videos/coverr-rain-drops-on-window-1568863024670?download=1080p",
    storm: "https://cdn.coverr.co/videos/coverr-lightning-in-the-clouds-1572873678054?download=1080p",
    mist: "https://cdn.coverr.co/videos/coverr-fog-over-a-forest-1579766896948?download=1080p",
    snow: "https://cdn.coverr.co/videos/coverr-snow-falling-on-a-dark-forest-1578923798242?download=1080p",
};

const weatherBackdropMap = {
    clear: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1400&q=80",
    clouds: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1400&q=80",
    rain: "https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=1400&q=80",
    storm: "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?auto=format&fit=crop&w=1400&q=80",
    mist: "https://images.unsplash.com/photo-1486184885347-1464b5f10296?auto=format&fit=crop&w=1400&q=80",
    snow: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1400&q=80",
};

function setWeatherBackdrop(conditionText) {
    if (!weatherBackdrop) {
        return;
    }

    const condition = conditionText.toLowerCase();
    let nextSrc = weatherBackdropMap.clear;

    if (condition.includes("thunderstorm")) {
        nextSrc = weatherBackdropMap.storm;
    } else if (condition.includes("drizzle") || condition.includes("rain")) {
        nextSrc = weatherBackdropMap.rain;
    } else if (condition.includes("snow")) {
        nextSrc = weatherBackdropMap.snow;
    } else if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze") || condition.includes("smoke")) {
        nextSrc = weatherBackdropMap.mist;
    } else if (condition.includes("cloud")) {
        nextSrc = weatherBackdropMap.clouds;
    }

    if (weatherBackdrop.src !== nextSrc) {
        weatherBackdrop.src = nextSrc;
    }
}

function setWeatherVideo(conditionText) {
    if (!weatherVideo) {
        return;
    }

    const condition = conditionText.toLowerCase();
    let nextSrc = weatherVideoMap.clear;

    if (condition.includes("thunderstorm")) {
        nextSrc = weatherVideoMap.storm;
    } else if (condition.includes("drizzle") || condition.includes("rain")) {
        nextSrc = weatherVideoMap.rain;
    } else if (condition.includes("snow")) {
        nextSrc = weatherVideoMap.snow;
    } else if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze") || condition.includes("smoke")) {
        nextSrc = weatherVideoMap.mist;
    } else if (condition.includes("cloud")) {
        nextSrc = weatherVideoMap.clouds;
    }

    if (weatherVideo.src !== nextSrc) {
        weatherVideo.src = nextSrc;
        weatherVideo.load();
    }

    weatherVideo.classList.remove("is-hidden");
    weatherVideo.play().catch(() => {
        weatherVideo.classList.add("is-hidden");
    });
}

function formatDate() {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "Asia/Kolkata",
    }).format(new Date());
}

function formatISTTime() {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
    }).format(new Date());
}

function titleCase(value) {
    return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

function updateISTDateTime() {
    dateLabel.innerText = formatDate();
    localTime.innerText = formatISTTime();
}

function getOutlook(descriptionText) {
    const text = descriptionText.toLowerCase();

    if (text.includes("rain") || text.includes("drizzle") || text.includes("storm")) {
        return "Carry an umbrella";
    }

    if (text.includes("clear")) {
        return "Great for outdoor plans";
    }

    if (text.includes("snow") || text.includes("mist") || text.includes("fog")) {
        return "Travel with extra caution";
    }

    return "Check conditions before heading out";
}

function getAqiLabel(aqi) {
    const labels = {
        1: "Good",
        2: "Fair",
        3: "Moderate",
        4: "Poor",
        5: "Very Poor",
    };

    return labels[aqi] || "Unknown";
}

function getDisplayAqi(aqi) {
    const scaleMap = {
        1: 42,
        2: 76,
        3: 118,
        4: 168,
        5: 228,
    };

    return scaleMap[aqi] || "--";
}

function getPrimaryPollutant(components) {
    const entries = Object.entries({
        pm2_5: components.pm2_5,
        pm10: components.pm10,
        no2: components.no2,
        so2: components.so2,
        o3: components.o3,
        co: components.co,
    });

    const [name, value] = entries.sort((a, b) => b[1] - a[1])[0];
    const labels = {
        pm2_5: "PM2.5",
        pm10: "PM10",
        no2: "NO2",
        so2: "SO2",
        o3: "O3",
        co: "CO",
    };

    return `${labels[name]} - ${Math.round(value)} ug/m3`;
}

function applyWeatherTheme(mainCondition) {
    const condition = mainCondition.toLowerCase();
    const themeClasses = ["theme-clear", "theme-clouds", "theme-rain", "theme-storm", "theme-mist", "theme-snow"];
    const liveClasses = ["live-clear", "live-clouds", "live-rain", "live-storm", "live-mist", "live-snow"];

    document.body.classList.remove(...themeClasses);
    document.body.classList.remove(...liveClasses);
    setWeatherBackdrop(condition);
    setWeatherVideo(condition);

    if (condition.includes("thunderstorm")) {
        document.body.classList.add("theme-storm");
        document.body.classList.add("live-storm");
        weatherMoodTitle.innerText = "Storm Alert Energy";
        weatherMoodText.innerText = "Darker tones and electric highlights match unstable skies and heavier conditions.";
        return;
    }

    if (condition.includes("drizzle") || condition.includes("rain")) {
        document.body.classList.add("theme-rain");
        document.body.classList.add("live-rain");
        weatherMoodTitle.innerText = "Rainy Day Atmosphere";
        weatherMoodText.innerText = "Cool blue layers and moody gradients create a calm monsoon-style forecast screen.";
        return;
    }

    if (condition.includes("snow")) {
        document.body.classList.add("theme-snow");
        document.body.classList.add("live-snow");
        weatherMoodTitle.innerText = "Snowlight Scene";
        weatherMoodText.innerText = "A brighter icy palette reflects snowy conditions and softer winter visibility.";
        return;
    }

    if (condition.includes("mist") || condition.includes("fog") || condition.includes("haze") || condition.includes("smoke")) {
        document.body.classList.add("theme-mist");
        document.body.classList.add("live-mist");
        weatherMoodTitle.innerText = "Low Visibility Mood";
        weatherMoodText.innerText = "Muted layers and foggy tones echo hazy air and softer contrast outdoors.";
        return;
    }

    if (condition.includes("clouds")) {
        document.body.classList.add("theme-clouds");
        document.body.classList.add("live-clouds");
        weatherMoodTitle.innerText = "Overcast Balance";
        weatherMoodText.innerText = "Slate-blue gradients and softer highlights give cloudy weather a polished editorial feel.";
        return;
    }

    document.body.classList.add("theme-clear");
    document.body.classList.add("live-clear");
    weatherMoodTitle.innerText = "Bright Sky Mode";
    weatherMoodText.innerText = "Warmer highlights and cleaner blues mirror clear skies and sunnier conditions.";
}

function renderWeatherState(weatherState) {
    cityName.innerText = weatherState.cityName;
    temp.innerText = weatherState.temp;
    description.innerText = weatherState.description;
    humidity.innerText = weatherState.humidity;
    visibility.innerText = weatherState.visibility;
    feelsLike.innerText = weatherState.feelsLike;
    weatherIcon.src = weatherState.icon;
    weatherIcon.alt = weatherState.description;
    outlookTag.innerText = weatherState.outlook;
    aqiValue.innerText = weatherState.aqiValue;
    airPollution.innerText = weatherState.airPollution;
    applyWeatherTheme(weatherState.mainCondition);
}

function showRandomDemoWeather() {
    const sample = demoWeatherSamples[Math.floor(Math.random() * demoWeatherSamples.length)];
    renderWeatherState(sample);
}

async function checkWeather(city) {
    if (!city.trim()) {
        errorMsg.innerText = "Please enter a city name.";
        return;
    }

    if (apiKey === "YOUR_OPENWEATHER_API_KEY") {
        errorMsg.innerText = "Add your OpenWeather API key in script.js to enable live search.";
        return;
    }

    const searchBtn = document.getElementById("searchBtn");
    searchBtn.disabled = true;
    searchBtn.innerText = "Loading...";
    errorMsg.innerText = "";

    try {
        const weatherResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
        );
        const weatherData = await weatherResponse.json();

        if (!weatherResponse.ok) {
            errorMsg.innerText = weatherData.message ? titleCase(weatherData.message) : "Unable to fetch weather data.";
            weatherCard.style.display = "grid";
            return;
        }

        const pollutionResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/air_pollution?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${apiKey}`
        );
        const pollutionData = await pollutionResponse.json();
        const pollution = pollutionResponse.ok ? pollutionData.list?.[0] : null;

        cityName.innerText = `${weatherData.name}, ${weatherData.sys.country}`;
        temp.innerText = `${Math.round(weatherData.main.temp)}\u00B0C`;
        description.innerText = titleCase(weatherData.weather[0].description);
        humidity.innerText = `${weatherData.main.humidity}%`;
        visibility.innerText = `${(weatherData.visibility / 1000).toFixed(1)} km`;
        feelsLike.innerText = `${Math.round(weatherData.main.feels_like)}\u00B0C`;
        weatherIcon.src = `https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`;
        weatherIcon.alt = weatherData.weather[0].description;
        outlookTag.innerText = getOutlook(weatherData.weather[0].description);
        applyWeatherTheme(weatherData.weather[0].main);

        if (pollution) {
            aqiValue.innerText = `${getDisplayAqi(pollution.main.aqi)} - ${getAqiLabel(pollution.main.aqi)}`;
            airPollution.innerText = getPrimaryPollutant(pollution.components);
        } else {
            aqiValue.innerText = "--";
            airPollution.innerText = "Unavailable";
        }

    } catch (err) {
        console.error("Fetch error:", err);
        errorMsg.innerText = "Network error. Please try again.";
    } finally {
        searchBtn.disabled = false;
        searchBtn.innerText = "Check Weather";
    }
}

updateISTDateTime();
setInterval(updateISTDateTime, 1000);
showRandomDemoWeather();

if (weatherVideo) {
    weatherVideo.addEventListener("error", () => {
        weatherVideo.classList.add("is-hidden");
    });
}

document.getElementById("searchBtn").addEventListener("click", () => {
    checkWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(cityInput.value);
    }
});
