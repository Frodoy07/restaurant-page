import "./styles.css";
import home from "./pages/home.js";
import about from "./pages/about.js";
import menu from "./pages/menu.js";

const contentBox = document.querySelector("#content");
const homeBtn = document.querySelector(".home-button");
const aboutBtn = document.querySelector(".about-button");
const menuBtn = document.querySelector(".menu-button");

let content = home;
contentBox.insertAdjacentHTML("beforeend", content);

function changeContent(parameter) {
  contentBox.innerHTML = "";

  contentBox.insertAdjacentHTML("beforeend", parameter);
}

homeBtn.addEventListener("click", () => {
  changeContent(home);
});
menuBtn.addEventListener("click", () => {
  changeContent(menu);
});
aboutBtn.addEventListener("click", () => {
  changeContent(about);
});
