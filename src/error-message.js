const form = document.querySelector("form");
const userInput = document.getElementById("userInput");
const error = document.getElementById("error");

const inputRegExp = /[a-zA-Z][a-zA-Z ]+/

// Check if the Input is valid
const isValidInput = () => {
  const validity = userInput.value.length !== 0 && inputRegExp.test(userInput.value);
  return validity;
};

// Update input class based on validity
const setInputClass = (isValid) => {
  userInput.className = isValid ? "valid" : "invalid";
};

// Update error message and visibility
const updateError = (isValid) => {
  if (isValid) {
    error.textContent = "";
    error.removeAttribute("class");
  } else {
    error.textContent = "Only Alphabets Are Accepted!";
    error.setAttribute("class", "active");
  }
};

// Handle input event to update email validity
const handleInput = () => {
  const validity = isValidInput();
  setInputClass(validity);
  updateError(validity);
};

// Handle form submission to show error if email is invalid
const handleSubmit = (event) => {
  event.preventDefault();

  const validity = isValidInput();
  setInputClass(validity);
  updateError(validity);
};

const initErrorMessage = () => {
    const validity = isValidInput();
    setInputClass(validity);
    userInput.addEventListener('input', handleInput);
    
    form.addEventListener('submit', handleSubmit);

}

export default initErrorMessage


