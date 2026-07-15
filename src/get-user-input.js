import getWeather from "./get-weather.js";
import { temperaturePara, updateTemperaturePara } from "./update-temperature-para.js";
import initButton from "./toggle-fahrenheit-to-celsius.js";
import { conditionPara, updateCondition } from "./update-condition.js";
import generateImage from "./generate-image.js";
import { displayLoading, hideLoading } from "./display-loading.js";

const weatherForm = document.querySelector('form');
const userInput = document.querySelector('#userInput');
const paraContainer = document.querySelector('#paraContainer');
const error = document.getElementById("error");

const initWeatherForm = async () => {
    
    weatherForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        paraContainer.innerHTML="";

        const paraDiv = document.createElement('div');
        
        const userInputValue = userInput.value;
        try {
            displayLoading();
            const weatherObj = await getWeather(userInputValue);
            hideLoading();
            
            paraDiv.setAttribute = ('class', 'paraDiv');
            generateImage(paraDiv,  weatherObj.condition);
            updateTemperaturePara(temperaturePara, weatherObj.temperature, paraDiv);
            initButton(temperaturePara, weatherObj.temperature, paraDiv);
    
            paraContainer.appendChild(paraDiv);
            error.textContent = "";
            error.removeAttribute("class", 'active');
            
        } catch {
            hideLoading()
            error.textContent = "Cannot find the city, try another city.";
            error.setAttribute("class", 'active');
        }
    });

}


export default initWeatherForm;