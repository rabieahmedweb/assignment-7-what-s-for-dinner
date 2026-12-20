/* =========================================================
   What's For Dinner - Random Recipes
   Practice: variables, functions, objects, arrays,
   Math.random(), Math.floor(), DOM, events, conditions,
   template literals.
   ========================================================= */

// Build the path of a recipe photo stored in assets/images
function imageUrl(fileName) {
  return `assets/images/${fileName}.jpg`;
}

// ---------- 1. DATA: every meal is an object inside one array ----------
const recipes = [
  {
    id: 1,
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    image: imageUrl("shrimp-scampi"),
    category: "Seafood",
    level: "Easy",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes"
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with fresh parsley and lemon zest. Serve immediately."
    ],
    nutrition: { calories: "550 kcal", protein: "35g", carbs: "58g", fat: "19g", fiber: "3g", sodium: "620mg" },
    tips: [
      "Don't overcook the shrimp - they turn rubbery fast",
      "Use a dry white wine you would enjoy drinking",
      "Pat shrimp dry before cooking for a better sear",
      "Save some pasta water to make the sauce silky"
    ]
  },
  {
    id: 2,
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: imageUrl("beef-burger"),
    category: "American",
    level: "Easy",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions and shape into patties. Make a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and sauce."
    ],
    nutrition: { calories: "650 kcal", protein: "35g", carbs: "40g", fat: "38g", fiber: "2g", sodium: "890mg" },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },
  {
    id: 3,
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: imageUrl("quinoa-bowl"),
    category: "Mediterranean",
    level: "Easy",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "1 cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1/2 red onion, sliced",
      "1/2 cup chickpeas",
      "1/4 cup feta cheese",
      "3 tablespoons tahini",
      "1 lemon, juiced",
      "1 clove garlic, minced"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and chickpeas.",
      "Sprinkle with feta cheese and drizzle with tahini dressing."
    ],
    nutrition: { calories: "480 kcal", protein: "18g", carbs: "58g", fat: "20g", fiber: "10g", sodium: "540mg" },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    id: 4,
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: imageUrl("spaghetti-carbonara"),
    category: "Italian",
    level: "Easy",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to a boil and cook spaghetti until al dente.",
      "Meanwhile, cook pancetta in a large pan over medium heat until crispy.",
      "Whisk eggs, Pecorino, Parmesan, and plenty of black pepper in a bowl.",
      "Reserve 1 cup pasta water, then drain the spaghetti.",
      "Off the heat, add pasta to the pancetta pan and pour in the egg mixture, tossing quickly.",
      "Add pasta water a little at a time until the sauce is creamy. Serve at once."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ]
  },
  {
    id: 5,
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: imageUrl("beef-tacos"),
    category: "American",
    level: "Easy",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1 cup shredded cheddar cheese",
      "Sour cream and salsa"
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa."
    ],
    nutrition: { calories: "450 kcal", protein: "26g", carbs: "30g", fat: "24g", fiber: "4g", sodium: "760mg" },
    tips: [
      "Drain excess fat from the beef for lighter tacos",
      "Warm the shells so they don't crack when filled",
      "Squeeze fresh lime over the tacos before serving",
      "Prepare all toppings first so assembly is quick"
    ]
  },
  {
    id: 6,
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    image: imageUrl("vegetable-curry"),
    category: "Asian",
    level: "Easy",
    rating: 4.6,
    reviews: 289,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Heat oil in a large pot. Cook onion until golden, about 5 minutes.",
      "Add garlic and curry powder, stir for 1 minute until fragrant.",
      "Add potatoes and carrots with 1 cup water. Cover and cook for 10 minutes.",
      "Add cauliflower and chickpeas, then pour in the coconut milk.",
      "Simmer for 15 minutes until all vegetables are tender.",
      "Stir in spinach until wilted. Season with salt and serve with rice."
    ],
    nutrition: { calories: "420 kcal", protein: "12g", carbs: "48g", fat: "22g", fiber: "11g", sodium: "480mg" },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ]
  },
  {
    id: 7,
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: imageUrl("lasagna-bolognese"),
    category: "Italian",
    level: "Intermediate",
    rating: 4.9,
    reviews: 478,
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
    instructions: [
      "Cook onion and carrots in olive oil until soft. Add beef and brown well.",
      "Add canned tomatoes, season, and simmer the sauce for 45 minutes.",
      "Preheat oven to 180°C (350°F). Cook lasagna sheets if needed.",
      "Layer sauce, pasta sheets, béchamel, and mozzarella in a baking dish. Repeat.",
      "Finish with béchamel, mozzarella, and parmesan on top.",
      "Bake for 40 minutes until golden. Rest 10 minutes, garnish with basil."
    ],
    nutrition: { calories: "680 kcal", protein: "38g", carbs: "52g", fat: "34g", fiber: "4g", sodium: "920mg" },
    tips: [
      "Simmer the meat sauce slowly for the deepest flavor",
      "Let the lasagna rest before cutting so layers hold",
      "Cover with foil for the first half of baking",
      "It tastes even better the next day"
    ]
  },
  {
    id: 8,
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: imageUrl("thai-green-curry"),
    category: "Asian",
    level: "Intermediate",
    rating: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a little coconut milk in a wok and fry the curry paste for 2 minutes.",
      "Add chicken and cook until it is no longer pink.",
      "Pour in the remaining coconut milk and bring to a gentle simmer.",
      "Add eggplant, green beans, and bell pepper. Cook for 10 minutes.",
      "Season with fish sauce and palm sugar.",
      "Stir in Thai basil and serve with jasmine rice."
    ],
    nutrition: { calories: "460 kcal", protein: "30g", carbs: "18g", fat: "30g", fiber: "5g", sodium: "850mg" },
    tips: [
      "Fry the curry paste first to release its aroma",
      "Balance salty, sweet, and spicy flavors to taste",
      "Add basil at the very end so it stays fresh",
      "Serve with jasmine rice to soak up the sauce"
    ]
  },
  {
    id: 9,
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: imageUrl("chicken-stir-fry"),
    category: "Asian",
    level: "Easy",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 cups cooked rice",
      "1 cup peas and carrots",
      "2 eggs, beaten",
      "3 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "3 green onions, sliced"
    ],
    instructions: [
      "Heat sesame oil in a wok over high heat. Cook chicken until golden, then set aside.",
      "Scramble the eggs in the same wok and set aside.",
      "Stir-fry garlic, peas, and carrots for 2-3 minutes.",
      "Add rice and soy sauce, tossing until heated through.",
      "Return chicken and eggs to the wok and mix well.",
      "Top with green onions and serve hot."
    ],
    nutrition: { calories: "410 kcal", protein: "32g", carbs: "42g", fat: "12g", fiber: "3g", sodium: "780mg" },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },
  {
    id: 10,
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: imageUrl("french-onion-soup"),
    category: "Mediterranean",
    level: "Intermediate",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 large onions, thinly sliced",
      "3 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup dry white wine",
      "2 sprigs fresh thyme",
      "1 baguette, sliced",
      "150g Gruyère cheese, grated",
      "Salt and black pepper"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes until deep golden.",
      "Pour in white wine and scrape the bottom of the pot.",
      "Add beef broth and thyme. Simmer for 20 minutes and season.",
      "Toast baguette slices until crisp.",
      "Ladle soup into oven-safe bowls, top with bread and Gruyère.",
      "Broil until the cheese is bubbly and golden."
    ],
    nutrition: { calories: "390 kcal", protein: "17g", carbs: "36g", fat: "19g", fiber: "4g", sodium: "1100mg" },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },
  {
    id: 11,
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    image: imageUrl("honey-garlic-salmon"),
    category: "Seafood",
    level: "Easy",
    rating: 4.9,
    reviews: 187,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Mix honey, soy sauce, garlic, and ginger in a small bowl.",
      "Pat salmon dry and season with salt and pepper.",
      "Heat olive oil in a pan over medium-high heat. Sear salmon skin-side up for 4 minutes.",
      "Flip the salmon and pour the honey garlic sauce into the pan.",
      "Cook for 4-5 minutes, spooning the glaze over the fish.",
      "Garnish with sesame seeds and green onions."
    ],
    nutrition: { calories: "430 kcal", protein: "36g", carbs: "24g", fat: "20g", fiber: "0g", sodium: "720mg" },
    tips: [
      "Pat the salmon dry for a perfect golden crust",
      "Don't move the fillets while they sear",
      "Lower the heat when adding honey so it doesn't burn",
      "Serve with rice or steamed vegetables"
    ]
  },
  {
    id: 12,
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: imageUrl("chicken-tikka-masala"),
    category: "Asian",
    level: "Intermediate",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in yogurt and half the tikka paste for at least 15 minutes.",
      "Cook chicken in a hot pan until charred on the edges. Set aside.",
      "In the same pan, cook onion, garlic, and ginger until soft.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and return the chicken. Simmer for 10 more minutes.",
      "Garnish with cilantro and serve with naan or basmati rice."
    ],
    nutrition: { calories: "540 kcal", protein: "40g", carbs: "20g", fat: "32g", fiber: "4g", sodium: "820mg" },
    tips: [
      "Marinate longer - overnight gives the best flavor",
      "Char the chicken well for a smoky taste",
      "Use coconut cream for a dairy-free version",
      "Warm naan in the oven while the curry simmers"
    ]
  }
];

// Nutrition card settings: label, icon and color for every key
const nutritionInfo = [
  { key: "calories", label: "Calories",      icon: "fa-fire",            color: "n-orange" },
  { key: "protein",  label: "Protein",       icon: "fa-dumbbell",        color: "n-blue" },
  { key: "carbs",    label: "Carbohydrates", icon: "fa-wheat-awn",       color: "n-yellow" },
  { key: "fat",      label: "Fat",           icon: "fa-droplet",         color: "n-red" },
  { key: "fiber",    label: "Fiber",         icon: "fa-seedling",        color: "n-green" },
  { key: "sodium",   label: "Sodium",        icon: "fa-cube",            color: "n-pink" }
];

const LONG_RECIPE_MINUTES = 45;

// ---------- 2. STATE ----------
let currentRecipe = null;
let activeTab = "ingredients";
let selectedCategory = "All";
let savedIds = [];     // ids of bookmarked recipes
let historyIds = [];   // ids of recently viewed recipes (newest first)

// ---------- 3. DOM ELEMENTS ----------
const recipeImage = document.getElementById("recipeImage");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const prepTimeEl = document.getElementById("prepTime");
const cookTimeEl = document.getElementById("cookTime");
const servingsEl = document.getElementById("servings");
const recipeLevel = document.getElementById("recipeLevel");
const recipeCategory = document.getElementById("recipeCategory");
const recipeName = document.getElementById("recipeName");
const recipeDescription = document.getElementById("recipeDescription");
const alertBox = document.getElementById("alertBox");
const tabContent = document.getElementById("tabContent");
const tabButtons = document.querySelectorAll(".tab-btn");
const detailsPanel = document.getElementById("detailsPanel");
const randomBtn = document.getElementById("randomBtn");
const bookmarkBtn = document.getElementById("bookmarkBtn");
const shareBtn = document.getElementById("shareBtn");
const savedList = document.getElementById("savedList");
const historyList = document.getElementById("historyList");
const categoryFilter = document.getElementById("categoryFilter");
const toastText = document.getElementById("toastText");
const appToast = new bootstrap.Toast(document.getElementById("appToast"), { delay: 2000 });

// ---------- 4. RANDOM SELECTION ----------
function getRandomRecipe() {
  // Only use recipes from the chosen category
  let pool = recipes;
  if (selectedCategory !== "All") {
    pool = recipes.filter(recipe => recipe.category === selectedCategory);
  }

  // If there is only one choice, return it
  if (pool.length === 1) {
    return pool[0];
  }

  // Pick a random index, and avoid showing the same meal twice in a row
  let randomRecipe;
  do {
    const randomIndex = Math.floor(Math.random() * pool.length);
    randomRecipe = pool[randomIndex];
  } while (currentRecipe !== null && randomRecipe.id === currentRecipe.id);

  return randomRecipe;
}

// ---------- 5. RENDER FUNCTIONS ----------
function renderIngredients(recipe) {
  const items = recipe.ingredients.map((item, index) => `
    <li class="ingredient-item">
      <span class="ingredient-num">${index + 1}</span>
      <span>${item}</span>
    </li>`).join("");

  return `
    <div class="ingredients-box">
      <ul class="list-unstyled mb-0 scroll-list">${items}</ul>
    </div>`;
}

function renderInstructions(recipe) {
  const steps = recipe.instructions.map((step, index) => `
    <div class="step-item">
      <span class="step-num">${index + 1}</span>
      <p class="step-text">${step}</p>
    </div>`).join("");

  return `<div class="scroll-list">${steps}</div>`;
}

function renderNutrition(recipe) {
  const cards = nutritionInfo.map(info => `
    <div class="col-sm-6">
      <div class="nutrition-card">
        <span class="nutrition-icon ${info.color}"><i class="fa-solid ${info.icon}"></i></span>
        <span class="nutrition-label">${info.label}</span>
        <span class="nutrition-value">${recipe.nutrition[info.key]}</span>
      </div>
    </div>`).join("");

  return `<div class="row nutrition-grid">${cards}</div>`;
}

function renderTips(recipe) {
  return recipe.tips.map(tip => `
    <div class="tip-item">
      <i class="fa-solid fa-circle-check"></i>
      <span>${tip}</span>
    </div>`).join("");
}

// Show the content of the active tab
function renderTab() {
  if (activeTab === "ingredients") {
    tabContent.innerHTML = renderIngredients(currentRecipe);
  } else if (activeTab === "instructions") {
    tabContent.innerHTML = renderInstructions(currentRecipe);
  } else if (activeTab === "nutrition") {
    tabContent.innerHTML = renderNutrition(currentRecipe);
  } else {
    tabContent.innerHTML = renderTips(currentRecipe);
  }

  // Highlight the active tab button
  tabButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.tab === activeTab);
  });
}

// Show the extended-time warning only for long recipes
function renderAlert(recipe) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  if (totalTime > LONG_RECIPE_MINUTES) {
    alertBox.innerHTML = `
      <div class="time-alert">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <div>
          <div class="time-alert-title">Extended Preparation Time</div>
          <div class="time-alert-text">This recipe requires more than ${LONG_RECIPE_MINUTES} minutes to prepare. Plan accordingly!</div>
        </div>
      </div>`;
  } else {
    alertBox.innerHTML = "";
  }
}

function updateBookmarkButton() {
  const isSaved = savedIds.includes(currentRecipe.id);
  bookmarkBtn.classList.toggle("saved", isSaved);
  bookmarkBtn.title = isSaved ? "Remove from saved" : "Save recipe";
}

// Put a recipe object on the page
function displayRecipe(recipe) {
  currentRecipe = recipe;
  activeTab = "ingredients";

  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.name;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = `(${recipe.reviews} reviews)`;
  prepTimeEl.textContent = `${recipe.prepTime} min`;
  cookTimeEl.textContent = `${recipe.cookTime} min`;
  servingsEl.textContent = `${recipe.servings} people`;
  recipeLevel.textContent = recipe.level;
  recipeCategory.textContent = recipe.category;
  recipeName.textContent = recipe.name;
  recipeDescription.textContent = recipe.description;

  renderAlert(recipe);
  renderTab();
  updateBookmarkButton();
  addToHistory(recipe.id);

  detailsPanel.scrollTop = 0;
}

// ---------- 6. SAVED & HISTORY ----------
function addToHistory(id) {
  historyIds = historyIds.filter(historyId => historyId !== id);
  historyIds.unshift(id);
  if (historyIds.length > 10) {
    historyIds.pop();
  }
}

function findRecipe(id) {
  return recipes.find(recipe => recipe.id === id);
}

function renderMiniList(container, ids, emptyMessage) {
  if (ids.length === 0) {
    container.innerHTML = `<p class="empty-text">${emptyMessage}</p>`;
    return;
  }

  container.innerHTML = ids.map(id => {
    const recipe = findRecipe(id);
    return `
      <button class="mini-recipe" type="button" data-id="${recipe.id}">
        <img src="${recipe.image}" alt="${recipe.name}">
        <span>
          <span class="mini-recipe-name d-block">${recipe.name}</span>
          <span class="mini-recipe-meta">${recipe.category} · ${recipe.prepTime + recipe.cookTime} min</span>
        </span>
      </button>`;
  }).join("");
}

function showToast(message) {
  toastText.textContent = message;
  appToast.show();
}

// ---------- 7. SETTINGS (category filter) ----------
function fillCategoryFilter() {
  const categories = ["All"];
  recipes.forEach(recipe => {
    if (!categories.includes(recipe.category)) {
      categories.push(recipe.category);
    }
  });

  categoryFilter.innerHTML = categories
    .map(category => `<option value="${category}">${category === "All" ? "All recipes" : category}</option>`)
    .join("");
}

// ---------- 8. EVENT LISTENERS ----------
randomBtn.addEventListener("click", () => {
  displayRecipe(getRandomRecipe());
});

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeTab = button.dataset.tab;
    renderTab();
  });
});

bookmarkBtn.addEventListener("click", () => {
  if (savedIds.includes(currentRecipe.id)) {
    savedIds = savedIds.filter(id => id !== currentRecipe.id);
    showToast(`${currentRecipe.name} removed from saved`);
  } else {
    savedIds.push(currentRecipe.id);
    showToast(`${currentRecipe.name} saved!`);
  }
  updateBookmarkButton();
});

shareBtn.addEventListener("click", async () => {
  const text = `Tonight's dinner: ${currentRecipe.name} - ${currentRecipe.description}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: currentRecipe.name, text: text });
    } catch (error) {
      // The user closed the share sheet - nothing to do
    }
  } else if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    showToast("Recipe copied to clipboard");
  }
});

document.getElementById("savedPanel").addEventListener("show.bs.offcanvas", () => {
  renderMiniList(savedList, savedIds, "No saved recipes yet. Tap the bookmark on a recipe to save it.");
});

document.getElementById("historyPanel").addEventListener("show.bs.offcanvas", () => {
  renderMiniList(historyList, historyIds, "No recipes viewed yet.");
});

// Clicking a recipe inside Saved or History opens it
[savedList, historyList].forEach(list => {
  list.addEventListener("click", event => {
    const item = event.target.closest(".mini-recipe");
    if (item) {
      displayRecipe(findRecipe(Number(item.dataset.id)));
      bootstrap.Offcanvas.getInstance(list.closest(".offcanvas")).hide();
    }
  });
});

categoryFilter.addEventListener("change", () => {
  selectedCategory = categoryFilter.value;
  displayRecipe(getRandomRecipe());
});

// ---------- 9. START ----------
fillCategoryFilter();
displayRecipe(getRandomRecipe());
