const API_KEY = 'your-api-key-here'; // Substitua pela sua chave da OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherCard = document.getElementById('weatherCard');

// Elementos do card de clima
const cityName = document.getElementById('cityName');
const currentDate = document.getElementById('currentDate');
const temp = document.getElementById('temp');
const weatherIcon = document.getElementById('weatherIcon');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');

// Event listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Função principal para buscar o clima
async function searchWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Por favor, digite o nome de uma cidade.');
        return;
    }

    showLoading();
    
    try {
        const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`);
        
        if (!response.ok) {
            throw new Error('Cidade não encontrada');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (err) {
        showError('Cidade não encontrada. Verifique o nome e tente novamente.');
    }
}

// Exibir dados do clima
function displayWeather(data) {
    hideAll();
    
    // Informações básicas
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    currentDate.textContent = formatDate(new Date());
    
    // Temperatura
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Descrição
    description.textContent = data.weather[0].description;
    feelsLike.textContent = `Sensação térmica: ${Math.round(data.main.feels_like)}°C`;
    
    // Detalhes
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    
    weatherCard.classList.remove('hidden');
}

// Funções auxiliares
function showLoading() {
    hideAll();
    loading.classList.remove('hidden');
}

function showError(message) {
    hideAll();
    error.querySelector('p').textContent = message;
    error.classList.remove('hidden');
}

function hideAll() {
    loading.classList.add('hidden');
    error.classList.add('hidden');
    weatherCard.classList.add('hidden');
}

function formatDate(date) {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return date.toLocaleDateString('pt-BR', options);
}

// Carregar clima de uma cidade padrão ao iniciar
window.addEventListener('load', () => {
    cityInput.value = 'São Paulo';
    // Descomente a linha abaixo se quiser carregar automaticamente
    // searchWeather();
});

// Dados de exemplo para demonstração (quando não há API key)
function loadExampleData() {
    const exampleData = {
        name: 'São Paulo',
        sys: { country: 'BR' },
        main: {
            temp: 23,
            feels_like: 25,
            humidity: 65,
            pressure: 1013
        },
        weather: [{
            description: 'céu limpo',
            icon: '01d'
        }],
        wind: { speed: 3.2 },
        visibility: 10000
    };
    
    displayWeather(exampleData);
}

// Se não houver API key, carrega dados de exemplo
if (API_KEY === 'your-api-key-here') {
    console.log('Para usar dados reais, adicione sua API key do OpenWeatherMap');
    setTimeout(loadExampleData, 1000);
}