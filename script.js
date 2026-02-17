const RecipeApp = (function() {
  // Recipe data
  const recipes = [
    {
      id: 1,
      title: "Spaghetti Bolognese",
      ingredients: ["Spaghetti", "Ground Beef", "Tomato Sauce", "Onion", "Garlic", "Olive Oil"],
      steps: [
        "Boil spaghetti until al dente",
        {
          step: "Cook sauce",
          substeps: [
            "Heat olive oil in pan",
            "Add onions and garlic, sauté until golden",
            "Add ground beef and cook until browned",
            "Add tomato sauce and simmer 15 mins"
          ]
        },
        "Serve spaghetti with sauce"
      ]
    },
    {
      id: 2,
      title: "Pancakes",
      ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
      steps: [
        "Mix flour, milk, eggs, and sugar in a bowl",
        "Heat butter in pan",
        {
          step: "Cook pancakes",
          substeps: [
            "Pour batter into pan",
            "Flip when bubbles appear",
            "Cook other side until golden"
          ]
        },
        "Serve with syrup or toppings"
      ]
    },
    {
      id: 3,
      title: "Salad with Dressing",
      ingredients: ["Lettuce", "Tomatoes", "Cucumber", "Olive Oil", "Lemon", "Salt", "Pepper"],
      steps: [
        "Wash and chop vegetables",
        {
          step: "Make dressing",
          substeps: [
            "Mix olive oil, lemon juice, salt, and pepper",
            {
              step: "Adjust flavor",
              substeps: [
                "Taste and add more lemon if needed",
                "Add more salt if desired"
              ]
            }
          ]
        },
        "Toss vegetables with dressing and serve"
      ]
    }
  ];

  // Cache DOM
  const recipeContainer = document.querySelector("#recipe-container");

  // Recursive function to render steps
  function renderSteps(steps) {
    const ul = document.createElement("ul");
    steps.forEach(item => {
      const li = document.createElement("li");
      if (typeof item === "string") {
        li.textContent = item;
      } else if (item.step && item.substeps) {
        li.textContent = item.step;
        li.appendChild(renderSteps(item.substeps)); // recursion for nested steps
      }
      ul.appendChild(li);
    });
    return ul;
  }

  // Create a single recipe card
  function createRecipeCard(recipe) {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <button class="toggle-steps">Show Steps</button>
      <button class="toggle-ingredients">Show Ingredients</button>
      <div class="steps-container" style="display:none"></div>
      <div class="ingredients-container" style="display:none"></div>
    `;

    // Event delegation for toggle buttons
    card.addEventListener("click", function(e) {
      if (e.target.classList.contains("toggle-steps")) {
        const stepsDiv = card.querySelector(".steps-container");
        if (stepsDiv.style.display === "none") {
          stepsDiv.innerHTML = "";
          stepsDiv.appendChild(renderSteps(recipe.steps));
          stepsDiv.style.display = "block";
          e.target.textContent = "Hide Steps";
        } else {
          stepsDiv.style.display = "none";
          e.target.textContent = "Show Steps";
        }
      }

      if (e.target.classList.contains("toggle-ingredients")) {
        const ingDiv = card.querySelector(".ingredients-container");
        if (ingDiv.style.display === "none") {
          ingDiv.innerHTML = "<ul>" + recipe.ingredients.map(i => `<li>${i}</li>`).join("") + "</ul>";
          ingDiv.style.display = "block";
          e.target.textContent = "Hide Ingredients";
        } else {
          ingDiv.style.display = "none";
          e.target.textContent = "Show Ingredients";
        }
      }
    });

    return card;
  }

  // Initialize app
  function init() {
    recipeContainer.innerHTML = "";
    recipes.forEach(recipe => {
      recipeContainer.appendChild(createRecipeCard(recipe));
    });
  }

  // Expose only init
  return { init };
})();

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  RecipeApp.init();
});