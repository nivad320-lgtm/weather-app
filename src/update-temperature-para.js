const temperaturePara = document.createElement('p');
temperaturePara.setAttribute('id', 'temperaturePara')

const updateTemperaturePara = (para, weather, div) => {
    para.textContent = `Temperature: ${weather}°F`;
    div.appendChild(para);
}

export { temperaturePara, updateTemperaturePara }