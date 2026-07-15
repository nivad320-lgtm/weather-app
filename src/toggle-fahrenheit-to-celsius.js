import convertFahrenheitToCelsius from "./convert-farenheit-to-celsius.js";


const initButton = (para, weather, div) => {    
    const btn = document.createElement('button');
    btn.textContent = "Convert"
    const fahrenheit = weather;
    const celsius = convertFahrenheitToCelsius(fahrenheit);

    const fahrenheitText = `Temperature: ${fahrenheit}°F`
    const celsiusText = `Temperature: ${celsius}°C`
    btn.addEventListener('click', (event) => {
        console.log(para.textContent);
        if (para.textContent === celsiusText) {
            para.textContent = fahrenheitText;
        } else if (para.textContent === fahrenheitText) {
            para.textContent = celsiusText
        }
    })
    div.appendChild(btn);
}

export default initButton;