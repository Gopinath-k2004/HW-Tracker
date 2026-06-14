export const foodDatabase = [
  // Bodybuilding Staples
  { id: 1, name: "Chicken Breast", category: "meat", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0, sugar: 0, sodium: 74, vitamins: "B6, B12" } },
  { id: 2, name: "Eggs (Whole)", category: "dairy", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 155, protein: 13, carbs: 1.1, fats: 11, fiber: 0, sugar: 1.1, sodium: 124, vitamins: "A, B12, D" } },
  { id: 3, name: "Egg Whites", category: "dairy", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 52, protein: 11, carbs: 0.7, fats: 0.2, fiber: 0, sugar: 0.7, sodium: 166, vitamins: "B2" } },
  { id: 4, name: "Paneer (Cottage Cheese)", category: "dairy", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 265, protein: 18, carbs: 1.2, fats: 20, fiber: 0, sugar: 1.2, sodium: 18, vitamins: "A, D" } },
  { id: 5, name: "Soya Chunks", category: "vegan", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 345, protein: 52, carbs: 33, fats: 0.5, fiber: 13, sugar: 7, sodium: 2, vitamins: "B" } },
  { id: 6, name: "Whey Protein Isolate", category: "supplement", type: "solid", baseQuantity: 30, unit: "g", nutrients: { calories: 110, protein: 25, carbs: 1, fats: 0, fiber: 0, sugar: 0, sodium: 50, vitamins: "" } },
  { id: 7, name: "Tofu", category: "vegan", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 144, protein: 16, carbs: 2.8, fats: 8.7, fiber: 2.3, sugar: 0.6, sodium: 14, vitamins: "Calcium" } },
  
  // Indian & South Indian Classics
  { id: 8, name: "Idli", category: "breakfast", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 148, protein: 4, carbs: 31, fats: 0.5, fiber: 1.5, sugar: 0.2, sodium: 300, vitamins: "" } },
  { id: 9, name: "Plain Dosa", category: "breakfast", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 168, protein: 3.9, carbs: 29, fats: 3.7, fiber: 0.9, sugar: 0.4, sodium: 94, vitamins: "" } },
  { id: 10, name: "Masala Dosa", category: "breakfast", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 204, protein: 4.1, carbs: 31, fats: 6.8, fiber: 2, sugar: 0.5, sodium: 180, vitamins: "C" } },
  { id: 11, name: "Upma", category: "breakfast", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 192, protein: 4, carbs: 25, fats: 8, fiber: 2.5, sugar: 1, sodium: 250, vitamins: "B" } },
  { id: 12, name: "Poha", category: "breakfast", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 180, protein: 3.5, carbs: 38, fats: 1.5, fiber: 1.5, sugar: 1, sodium: 200, vitamins: "Iron" } },
  { id: 13, name: "Chapati / Roti", category: "bread", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 297, protein: 10, carbs: 46, fats: 7, fiber: 9, sugar: 1.5, sodium: 120, vitamins: "B1" } },
  { id: 14, name: "White Rice (Cooked)", category: "grains", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 130, protein: 2.7, carbs: 28, fats: 0.3, fiber: 0.4, sugar: 0.1, sodium: 1, vitamins: "B9" } },
  { id: 15, name: "Brown Rice (Cooked)", category: "grains", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 111, protein: 2.6, carbs: 23, fats: 0.9, fiber: 1.8, sugar: 0.4, sodium: 5, vitamins: "B1, B3" } },
  { id: 16, name: "Curd Rice", category: "meal", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 120, protein: 3.5, carbs: 15, fats: 4.5, fiber: 0.2, sugar: 1, sodium: 150, vitamins: "Calcium, B12" } },
  { id: 17, name: "Sambar", category: "curry", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 85, protein: 3.5, carbs: 12, fats: 2.5, fiber: 2, sugar: 1.5, sodium: 300, vitamins: "C, A" } },
  { id: 18, name: "Rasam", category: "curry", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 45, protein: 1.5, carbs: 7, fats: 1, fiber: 1.2, sugar: 0.8, sodium: 350, vitamins: "C" } },
  { id: 19, name: "Chicken Curry (Indian)", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 180, protein: 15, carbs: 5, fats: 11, fiber: 1, sugar: 1, sodium: 400, vitamins: "B6" } },
  { id: 20, name: "Mutton Biryani", category: "meal", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 250, protein: 12, carbs: 25, fats: 11, fiber: 1.5, sugar: 0.5, sodium: 450, vitamins: "Iron, B12" } },
  { id: 21, name: "Chicken Biryani", category: "meal", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 220, protein: 14, carbs: 26, fats: 7, fiber: 1.2, sugar: 0.5, sodium: 380, vitamins: "B3, B6" } },
  { id: 22, name: "Palak Paneer", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 240, protein: 9, carbs: 6, fats: 20, fiber: 2.5, sugar: 1, sodium: 350, vitamins: "A, K, Calcium" } },
  { id: 23, name: "Dal Tadka", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 116, protein: 6, carbs: 14, fats: 4.5, fiber: 4, sugar: 0.5, sodium: 200, vitamins: "Folate" } },
  { id: 24, name: "Rajma (Kidney Beans Curry)", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 140, protein: 7, carbs: 18, fats: 5, fiber: 6, sugar: 1.5, sodium: 250, vitamins: "Iron, Potassium" } },
  { id: 25, name: "Chana Masala", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 153, protein: 6, carbs: 18, fats: 6.5, fiber: 5, sugar: 1, sodium: 300, vitamins: "Folate" } },
  { id: 26, name: "Butter Chicken", category: "curry", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 280, protein: 14, carbs: 6, fats: 22, fiber: 0.5, sugar: 2, sodium: 450, vitamins: "A" } },
  
  // Liquids & Beverages
  { id: 27, name: "Milk (Whole)", category: "dairy", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 61, protein: 3.2, carbs: 4.8, fats: 3.3, fiber: 0, sugar: 4.8, sodium: 40, vitamins: "D, Calcium" } },
  { id: 28, name: "Milk (Skimmed)", category: "dairy", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 35, protein: 3.4, carbs: 5, fats: 0.1, fiber: 0, sugar: 5, sodium: 42, vitamins: "Calcium" } },
  { id: 29, name: "Filter Coffee (with milk & sugar)", category: "beverage", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 50, protein: 1.5, carbs: 7, fats: 1.5, fiber: 0, sugar: 6, sodium: 20, vitamins: "" } },
  { id: 30, name: "Tea (Chai with milk & sugar)", category: "beverage", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 60, protein: 1.5, carbs: 10, fats: 1.5, fiber: 0, sugar: 9, sodium: 20, vitamins: "" } },
  { id: 31, name: "Buttermilk (Chaas)", category: "beverage", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 40, protein: 3, carbs: 4, fats: 1.5, fiber: 0, sugar: 4, sodium: 80, vitamins: "Calcium, Probiotics" } },
  { id: 32, name: "Coconut Water", category: "beverage", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 19, protein: 0.7, carbs: 3.7, fats: 0.2, fiber: 1.1, sugar: 2.6, sodium: 105, vitamins: "Potassium" } },
  { id: 33, name: "Orange Juice (Fresh)", category: "beverage", type: "liquid", baseQuantity: 100, unit: "ml", nutrients: { calories: 45, protein: 0.7, carbs: 10, fats: 0.2, fiber: 0.2, sugar: 8, sodium: 1, vitamins: "C" } },
  
  // Snacks & Sweets
  { id: 34, name: "Samosa", category: "snack", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 320, protein: 4, carbs: 32, fats: 19, fiber: 2.5, sugar: 1, sodium: 400, vitamins: "" } },
  { id: 35, name: "Medu Vada", category: "snack", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 290, protein: 7, carbs: 28, fats: 16, fiber: 3, sugar: 0, sodium: 350, vitamins: "" } },
  { id: 36, name: "Gulab Jamun", category: "sweet", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 300, protein: 5, carbs: 42, fats: 12, fiber: 0.5, sugar: 38, sodium: 50, vitamins: "" } },
  { id: 37, name: "Rasgulla", category: "sweet", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 186, protein: 4, carbs: 40, fats: 1.5, fiber: 0, sugar: 35, sodium: 10, vitamins: "" } },
  { id: 38, name: "Mysore Pak", category: "sweet", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 512, protein: 3, carbs: 55, fats: 32, fiber: 1, sugar: 48, sodium: 15, vitamins: "" } },
  
  // Fruits & Nuts
  { id: 39, name: "Banana", category: "fruit", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 89, protein: 1.1, carbs: 23, fats: 0.3, fiber: 2.6, sugar: 12, sodium: 1, vitamins: "B6, C" } },
  { id: 40, name: "Apple", category: "fruit", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 52, protein: 0.3, carbs: 14, fats: 0.2, fiber: 2.4, sugar: 10, sodium: 1, vitamins: "C" } },
  { id: 41, name: "Almonds", category: "nuts", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 579, protein: 21, carbs: 21, fats: 49, fiber: 12, sugar: 4.3, sodium: 1, vitamins: "E, Magnesium" } },
  { id: 42, name: "Walnuts", category: "nuts", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 654, protein: 15, carbs: 13, fats: 65, fiber: 6.7, sugar: 2.6, sodium: 2, vitamins: "Omega-3" } },
  { id: 43, name: "Peanut Butter (Unsweetened)", category: "nuts", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 588, protein: 25, carbs: 20, fats: 50, fiber: 6, sugar: 4, sodium: 17, vitamins: "E, B3" } },
  
  // Veggies & Basics
  { id: 44, name: "Potato (Boiled)", category: "veg", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 87, protein: 1.9, carbs: 20, fats: 0.1, fiber: 1.8, sugar: 0.9, sodium: 5, vitamins: "C, B6" } },
  { id: 45, name: "Tomato", category: "veg", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2, fiber: 1.2, sugar: 2.6, sodium: 5, vitamins: "C, K" } },
  { id: 46, name: "Onion", category: "veg", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 40, protein: 1.1, carbs: 9.3, fats: 0.1, fiber: 1.7, sugar: 4.2, sodium: 4, vitamins: "C, B6" } },
  { id: 47, name: "Spinach (Raw)", category: "veg", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, fiber: 2.2, sugar: 0.4, sodium: 79, vitamins: "A, C, K, Iron" } },
  { id: 48, name: "Broccoli (Boiled)", category: "veg", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 35, protein: 2.4, carbs: 7.2, fats: 0.4, fiber: 3.3, sugar: 1.4, sodium: 41, vitamins: "C, K" } },
  { id: 49, name: "Oats (Raw)", category: "grains", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 389, protein: 16.9, carbs: 66, fats: 6.9, fiber: 10.6, sugar: 0, sodium: 2, vitamins: "B1, Iron" } },
  { id: 50, name: "Lentils (Moong Dal)", category: "legume", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 347, protein: 24, carbs: 63, fats: 1.2, fiber: 16, sugar: 2, sodium: 15, vitamins: "Folate, Iron" } },
  { id: 51, name: "Fish (Rohu)", category: "meat", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 97, protein: 16, carbs: 0, fats: 3.5, fiber: 0, sugar: 0, sodium: 60, vitamins: "D, B12" } },
  { id: 52, name: "Prawns (Cooked)", category: "meat", type: "solid", baseQuantity: 100, unit: "g", nutrients: { calories: 99, protein: 21, carbs: 0.2, fats: 0.3, fiber: 0, sugar: 0, sodium: 111, vitamins: "Selenium" } },
];
