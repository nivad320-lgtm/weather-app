import lazyLoadImage from "./lazy-load-image.js";

const generateImage = (container, imageName) => {
  const img = document.createElement('img');
  img.setAttribute('class', 'weatherIcon')
  container.appendChild(img);

  lazyLoadImage(imageName, img);
};

export default generateImage;