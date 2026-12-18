var meals = [
  {
    name: "Okra Stew",
    description: "Tender beef and baby okra cooked in a rich tomato sauce",
    image: "images/okra-stew.webp",
    level: "Intermediate",
    cuisine: "Egyptian",
    rating: 4.8,
    reviews: 312,
    prepTime: 20,
    cookTime: 75,
    servings: 4,
    ingredients: [
      "500g beef chunks",
      "500g baby okra",
      "1 large onion, chopped",
      "4 garlic cloves, minced",
      "2 tablespoons tomato paste",
      "3 cups tomato juice",
      "2 tablespoons ghee",
      "Fresh coriander, chopped",
      "1 teaspoon ground coriander",
      "Salt and pepper to taste",
      "Juice of half a lemon"
    ],
    instructions: [
      "Heat the ghee in a pot and brown the beef on all sides.",
      "Add the onion and cook until it turns golden.",
      "Cover the beef with water, add salt and pepper and let it cook for 45 minutes.",
      "Fry the okra in a little oil for 3-4 minutes.",
      "Add the tomato paste and tomato juice to the beef and cook for 10 minutes.",
      "Add the okra and leave it for 20 minutes until the sauce gets thick.",
      "Fry the garlic with the coriander and add it to the stew.",
      "Add the lemon juice and serve hot with white rice."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "34g",
      carbs: "22g",
      fat: "26g",
      fiber: "7g",
      sugar: "9g"
    },
    tips: [
      "Put some lemon on the okra before frying so it doesn't get slimy",
      "Use small okra because it keeps its shape better",
      "It tastes even better the next day",
      "Put it in the oven in a clay pot for the last 20 minutes"
    ]
  },
  {
    name: "Mulukhiya",
    description: "Green mulukhiya soup with fried garlic and coriander on top",
    image: "images/mulukhiya.webp",
    level: "Easy",
    cuisine: "Egyptian",
    rating: 4.9,
    reviews: 428,
    prepTime: 15,
    cookTime: 40,
    servings: 4,
    ingredients: [
      "400g minced mulukhiya (fresh or frozen)",
      "1 liter chicken broth",
      "8 garlic cloves, crushed",
      "2 tablespoons ground coriander",
      "3 tablespoons ghee",
      "1 whole chicken",
      "1 bay leaf and 1 cardamom",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Boil the chicken with the bay leaf, cardamom, salt and pepper.",
      "Take the chicken out and keep 1 liter of the broth.",
      "Bring the broth to a boil then add the mulukhiya and stir.",
      "Lower the heat and leave it for 5 minutes without covering the pot.",
      "Fry the garlic in ghee until golden then add the coriander.",
      "Pour the garlic on the mulukhiya.",
      "Fry or roast the chicken until golden.",
      "Serve it with the chicken and white rice or bread."
    ],
    nutrition: {
      calories: "390 kcal",
      protein: "32g",
      carbs: "12g",
      fat: "24g",
      fiber: "5g",
      sugar: "2g"
    },
    tips: [
      "Don't cover the pot after adding the mulukhiya or it will sink",
      "Don't let it boil too much, keep the heat low",
      "Don't burn the garlic or it will taste bitter",
      "You can use rabbit or duck broth for a better taste"
    ]
  },
  {
    name: "Yellow Lentil Soup",
    description: "Warm and creamy lentil soup with cumin and lemon",
    image: "images/yellow-lentils.webp",
    level: "Easy",
    cuisine: "Middle Eastern",
    rating: 4.6,
    reviews: 245,
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 cups yellow lentils",
      "1 onion, chopped",
      "1 carrot, chopped",
      "1 tomato, chopped",
      "2 garlic cloves",
      "6 cups water",
      "1 teaspoon cumin",
      "2 tablespoons butter",
      "Salt and pepper to taste",
      "Lemon and parsley for serving"
    ],
    instructions: [
      "Wash the lentils well with water.",
      "Melt the butter and cook the onion and garlic until soft.",
      "Add the carrot and tomato and cook for 3 minutes.",
      "Add the lentils and water and let it boil.",
      "Lower the heat and leave it for 25 minutes.",
      "Blend the soup and add the cumin, salt and pepper.",
      "Serve it hot with lemon and toasted bread."
    ],
    nutrition: {
      calories: "310 kcal",
      protein: "18g",
      carbs: "48g",
      fat: "6g",
      fiber: "14g",
      sugar: "5g"
    },
    tips: [
      "Add some water if the soup gets too thick",
      "Fried onions or toasted bread on top makes it better",
      "A little turmeric gives it a nicer yellow color",
      "Add the lemon when you serve it, not while cooking"
    ]
  }
];

var currentMeal = -1;
var currentTab = 0;

function randomMeal() {
  var index = Math.floor(Math.random() * meals.length);

  while (index == currentMeal) {
    index = Math.floor(Math.random() * meals.length);
  }

  currentMeal = index;
  showMeal(meals[index]);
}

function showMeal(meal) {
  document.getElementById("meal-img").src = meal.image;
  document.getElementById("meal-img").alt = meal.name;
  document.getElementById("rating").innerHTML = meal.rating;
  document.getElementById("reviews").innerHTML = "(" + meal.reviews + " reviews)";
  document.getElementById("prep").innerHTML = meal.prepTime + " min";
  document.getElementById("cook").innerHTML = meal.cookTime + " min";
  document.getElementById("servings").innerHTML = meal.servings + " people";
  document.getElementById("level").innerHTML = meal.level;
  document.getElementById("cuisine").innerHTML = meal.cuisine;
  document.getElementById("meal-name").innerHTML = meal.name;
  document.getElementById("desc").innerHTML = meal.description;

  if (meal.prepTime + meal.cookTime > 45) {
    document.getElementById("warning").style.display = "flex";
  } else {
    document.getElementById("warning").style.display = "none";
  }

  var ingredients = "<ul class='ingredients-list'>";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredients += "<li><span class='num'>" + (i + 1) + "</span>" + meal.ingredients[i] + "</li>";
  }
  ingredients += "</ul>";
  document.getElementById("ingredients").innerHTML = ingredients;

  var steps = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    steps += "<div class='step'><div class='step-num'>" + (i + 1) + "</div><p>" + meal.instructions[i] + "</p></div>";
  }
  document.getElementById("steps").innerHTML = steps;

  var n = meal.nutrition;
  document.getElementById("nutrition").innerHTML =
    "<div class='nutrition-grid'>" +
    nutritionItem("fa-fire", "rgb(245, 74, 0)", "papayawhip", "Calories", n.calories) +
    nutritionItem("fa-dumbbell", "rgb(21, 93, 252)", "rgb(219, 234, 254)", "Protein", n.protein) +
    nutritionItem("fa-wheat-awn", "rgb(208, 135, 0)", "lemonchiffon", "Carbs", n.carbs) +
    nutritionItem("fa-droplet", "rgb(231, 0, 11)", "mistyrose", "Fat", n.fat) +
    nutritionItem("fa-leaf", "rgb(0, 166, 62)", "rgb(219, 252, 231)", "Fiber", n.fiber) +
    nutritionItem("fa-candy-cane", "rgb(230, 0, 118)", "rgb(252, 231, 243)", "Sugar", n.sugar) +
    "</div>";

  var tips = "";
  for (var i = 0; i < meal.tips.length; i++) {
    tips += "<div class='tip'><i class='fa-solid fa-circle-check'></i><p>" + meal.tips[i] + "</p></div>";
  }
  document.getElementById("tips").innerHTML = tips;

  showTab(currentTab);
}

function nutritionItem(icon, color, bg, name, value) {
  return "<div class='nutrition-item'>" +
    "<div><div class='icon-box' style='background-color:" + bg + "; color:" + color + "'><i class='fa-solid " + icon + "'></i></div>" + name + "</div>" +
    "<b>" + value + "</b>" +
    "</div>";
}

function showTab(number) {
  var tabs = document.querySelectorAll(".tab");
  var contents = document.querySelectorAll(".content");

  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
    contents[i].style.display = "none";
  }

  tabs[number].classList.add("active");
  contents[number].style.display = "block";
  currentTab = number;
}

function anotherRecipe() {
  randomMeal();

  if (window.innerWidth < 1024) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function toggleMenu() {
  document.getElementById("mobile-menu").classList.toggle("open");
}

randomMeal();
