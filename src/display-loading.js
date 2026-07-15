const loader = document.querySelector('#loading');

function displayLoading() {
    loader.textContent = "Loading";
}

function hideLoading(){
    loader.textContent = "";
}

export {displayLoading, hideLoading}