"use strict";
import beafCuisine from "../images/beaf_cuisine.jpg";
import friedChicken from "../images/fried_chicken.jpg";
import steakCuisine from "../images/steak_cuisine.jpg";

const menu = `
      <div class="menu">
        <div>
          <h1>Our Menu</h1>
        </div>
        <div>
          <div class="card">
            <div>
              <img src=${beafCuisine}  alt="" class="card-img" />
            </div>
            <div>
              <h3>Beef Cuisine</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button type="button">Buy</button>
            </div>
          </div>
          <div class="card">
            <div>
              <img src=${friedChicken} alt="" class="card-img" />
            </div>
            <div>
              <h3>Fried Chicken Cuisine</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button type="button">Buy</button>
            </div>
          </div>
          <div class="card">
            <div>
              <img src=${steakCuisine} alt="" class="card-img" />
            </div>
            <div>
              <h3>Steak Cuisine</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button type="button">Buy</button>
            </div>
          </div>
        </div>
      </div> 
`;

export { menu as default };
