import "./styles.css";
import plateImage from "./images/plate_of_veggies.png";

const imageContainer = document.querySelector(".image-container");
const img = document.createElement("img");
img.src = plateImage;
img.classList.add("rotate-img");

imageContainer.insertAdjacentElement("beforeend", img);

// alert("The best restaurant in the world");
