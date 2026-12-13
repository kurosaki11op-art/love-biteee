"use strict";
(() => {
  // src/engine/foods.ts
  var FOODS = [{ "id": 1, "name": "Chickpeas", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 130, "p": 8.5, "c": 18, "f": 2.3, "rs": 10, "src": "ifct-derived", "ref": "B002 /2.2" }, { "id": 2, "name": "Milk", "type": "veg", "vegan": false, "gluten": "No", "lactose": "Yes", "nut": "No", "group": "Dairy", "k": 73, "p": 3.3, "c": 4.9, "f": 4.5, "rs": 6, "src": "ifct", "ref": "L002" }, { "id": 3, "name": "Rice, white", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 132, "p": 2.9, "c": 29, "f": 0.2, "rs": 5, "src": "ifct-derived", "ref": "A015 /2.7" }, { "id": 4, "name": "Rice, brown", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 131, "p": 3.4, "c": 27.7, "f": 0.5, "rs": 7, "src": "ifct-derived", "ref": "A013 /2.7" }, { "id": 5, "name": "Chapati (whole wheat atta)", "type": "veg", "vegan": true, "gluten": "Yes", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 256, "p": 8.5, "c": 51.3, "f": 1.2, "rs": 6, "piece": "chapati", "pg": 40, "src": "ifct-derived", "ref": "A019 /1.25" }, { "id": 6, "name": "Oats", "type": "veg", "vegan": true, "gluten": "No*", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 70, "p": 2.5, "c": 12, "f": 1.4, "rs": 6, "src": "est" }, { "id": 7, "name": "Ragi (finger millet)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Millets", "k": 119, "p": 2.7, "c": 24.7, "f": 0.7, "rs": 5, "src": "ifct-derived", "ref": "A010 /2.7" }, { "id": 8, "name": "Foxtail millet", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Millets", "k": 120, "p": 4, "c": 23, "f": 1.5, "rs": 7, "src": "est" }, { "id": 9, "name": "Sorghum (jowar)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Millets", "k": 124, "p": 3.7, "c": 25.1, "f": 0.6, "rs": 5, "src": "ifct-derived", "ref": "A005 /2.7" }, { "id": 10, "name": "Pearl millet (bajra)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Millets", "k": 129, "p": 4.1, "c": 22.9, "f": 2, "rs": 5, "src": "ifct-derived", "ref": "A003 /2.7" }, { "id": 11, "name": "Quinoa", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 117, "p": 4.7, "c": 19.2, "f": 2, "rs": 18, "src": "ifct-derived", "ref": "A009 /2.8" }, { "id": 12, "name": "Potato", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 70, "p": 1.5, "c": 14.9, "f": 0.2, "rs": 4, "src": "ifct", "ref": "F006" }, { "id": 13, "name": "Sweet potato", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 109, "p": 1.3, "c": 24.3, "f": 0.3, "rs": 5, "src": "ifct", "ref": "F013" }, { "id": 14, "name": "Banana", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 105, "p": 1.2, "c": 23.6, "f": 0.3, "rs": 6, "piece": "banana", "pg": 100, "src": "ifct", "ref": "E012" }, { "id": 15, "name": "Apple", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 62, "p": 0.3, "c": 13.1, "f": 0.6, "rs": 15, "piece": "apple", "pg": 150, "src": "ifct", "ref": "E001" }, { "id": 16, "name": "Guava", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 47, "p": 1.2, "c": 9.1, "f": 0.3, "rs": 8, "piece": "guava", "pg": 100, "src": "ifct", "ref": "E029" }, { "id": 17, "name": "Papaya", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 24, "p": 0.4, "c": 4.6, "f": 0.2, "rs": 5, "src": "ifct", "ref": "E049" }, { "id": 18, "name": "Dates", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits & dried fruits", "k": 320, "p": 2.5, "c": 74.9, "f": 0.4, "rs": 30, "piece": "date", "pg": 8, "src": "ifct", "ref": "E017" }, { "id": 19, "name": "Moong dal", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 116, "p": 8.5, "c": 18.8, "f": 0.5, "rs": 9, "src": "ifct-derived", "ref": "B010 /2.8" }, { "id": 20, "name": "Toor dal", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 118, "p": 7.8, "c": 19.7, "f": 0.6, "rs": 9, "src": "ifct-derived", "ref": "B021 /2.8" }, { "id": 21, "name": "Masoor dal", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 115, "p": 8.7, "c": 18.8, "f": 0.3, "rs": 8, "src": "ifct-derived", "ref": "B013 /2.8" }, { "id": 22, "name": "Kala chana", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 132, "p": 10, "c": 20, "f": 0.7, "rs": 9, "src": "ifct-derived", "ref": "B004 /2.2" }, { "id": 23, "name": "Kidney beans (rajma)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 129, "p": 8.5, "c": 21.2, "f": 0.7, "rs": 11, "src": "ifct-derived", "ref": "B019 /2.3" }, { "id": 24, "name": "Cowpeas (karamani)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 139, "p": 8.9, "c": 23.7, "f": 0.5, "rs": 9, "src": "ifct-derived", "ref": "B005 /2.3" }, { "id": 25, "name": "Soy chunks", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Soy products", "k": 105, "p": 13, "c": 9, "f": 0.3, "rs": 6, "src": "est" }, { "id": 26, "name": "Soybeans", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 173, "p": 16.2, "c": 5.8, "f": 9, "rs": 9, "src": "ifct-derived", "ref": "B024 /2.2" }, { "id": 27, "name": "Tofu", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Soy products", "k": 76, "p": 8, "c": 1.9, "f": 4.8, "rs": 15, "src": "est" }, { "id": 28, "name": "Tempeh", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Soy products", "k": 192, "p": 20, "c": 9, "f": 11, "rs": 40, "src": "est" }, { "id": 29, "name": "Paneer", "type": "veg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Dairy", "k": 258, "p": 18.9, "c": 12.4, "f": 14.8, "rs": 40, "src": "ifct", "ref": "L003" }, { "id": 30, "name": "Curd / plain yogurt", "type": "veg", "vegan": false, "gluten": "No", "lactose": "Yes", "nut": "No", "group": "Dairy", "k": 61, "p": 3.5, "c": 4.7, "f": 3.3, "rs": 7, "src": "est" }, { "id": 31, "name": "Greek yogurt", "type": "veg", "vegan": false, "gluten": "No", "lactose": "Yes", "nut": "No", "group": "Dairy", "k": 73, "p": 10, "c": 3.6, "f": 2, "rs": 25, "src": "est" }, { "id": 32, "name": "Egg", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Eggs", "k": 148, "p": 13.4, "c": 0, "f": 10.5, "rs": 12, "piece": "egg", "pg": 50, "src": "ifct", "ref": "M004" }, { "id": 33, "name": "Chicken breast", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Meat & poultry", "k": 168, "p": 21.8, "c": 0, "f": 9, "rs": 32, "src": "ifct", "ref": "N003" }, { "id": 34, "name": "Chicken thigh", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Meat & poultry", "k": 200, "p": 18.2, "c": 0, "f": 14.2, "rs": 28, "src": "ifct", "ref": "N002" }, { "id": 35, "name": "Mutton", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Meat & poultry", "k": 160, "p": 22.1, "c": 0, "f": 7.9, "rs": 90, "src": "ifct", "ref": "O003" }, { "id": 36, "name": "Rohu fish", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 102, "p": 19.7, "c": 0, "f": 2.4, "rs": 30, "src": "ifct", "ref": "S006" }, { "id": 37, "name": "Seer fish", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 136, "p": 22.3, "c": 0, "f": 5.2, "rs": 70, "src": "ifct", "ref": "P087" }, { "id": 38, "name": "Sardines", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 152, "p": 17.9, "c": 0, "f": 9, "rs": 25, "src": "ifct", "ref": "P071" }, { "id": 39, "name": "Salmon", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 172, "p": 21, "c": 0, "f": 9.9, "rs": 140, "src": "ifct", "ref": "P068" }, { "id": 40, "name": "Prawns / shrimp", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 65, "p": 14.9, "c": 0, "f": 0.6, "rs": 45, "src": "ifct", "ref": "Q007" }, { "id": 41, "name": "Tuna", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fish & seafood", "k": 112, "p": 24.5, "c": 0, "f": 1.4, "rs": 50, "src": "ifct", "ref": "P084" }, { "id": 42, "name": "Almonds", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "Yes", "group": "Nuts & seeds", "k": 609, "p": 18.4, "c": 3, "f": 58.5, "rs": 80, "src": "ifct", "ref": "H001" }, { "id": 43, "name": "Cashews", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "Yes", "group": "Nuts & seeds", "k": 583, "p": 18.8, "c": 25.5, "f": 45.2, "rs": 90, "src": "ifct", "ref": "H005" }, { "id": 44, "name": "Walnuts", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "Yes", "group": "Nuts & seeds", "k": 671, "p": 14.9, "c": 10.1, "f": 64.3, "rs": 100, "src": "ifct", "ref": "H021" }, { "id": 45, "name": "Peanuts", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "Yes", "group": "Nuts & seeds", "k": 567, "p": 26, "c": 16, "f": 49, "rs": 16, "src": "est" }, { "id": 46, "name": "Pumpkin seeds", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Nuts & seeds", "k": 559, "p": 30, "c": 11, "f": 49, "rs": 60, "src": "est" }, { "id": 47, "name": "Chia seeds", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Nuts & seeds", "k": 486, "p": 17, "c": 42, "f": 31, "rs": 45, "src": "est" }, { "id": 48, "name": "Flaxseed", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Nuts & seeds", "k": 444, "p": 18.6, "c": 11, "f": 35.7, "rs": 20, "src": "ifct", "ref": "H014" }, { "id": 49, "name": "Sesame seeds", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Nuts & seeds", "k": 520, "p": 21.7, "c": 10.8, "f": 43.1, "rs": 20, "src": "ifct", "ref": "H011" }, { "id": 50, "name": "Coconut, fresh", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Nuts & seeds", "k": 409, "p": 3.8, "c": 6.3, "f": 41.4, "rs": 20, "src": "ifct", "ref": "H007" }, { "id": 51, "name": "Olive oil", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Oils & fats", "k": 900, "p": 0, "c": 0, "f": 100, "rs": 90, "src": "ifct-derived", "ref": "100% fat" }, { "id": 52, "name": "Groundnut oil", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "Yes*", "group": "Oils & fats", "k": 900, "p": 0, "c": 0, "f": 100, "rs": 18, "src": "ifct-derived", "ref": "T005 (100% fat)" }, { "id": 53, "name": "Sunflower oil", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Oils & fats", "k": 900, "p": 0, "c": 0, "f": 100, "rs": 14, "src": "ifct-derived", "ref": "T012 (100% fat)" }, { "id": 54, "name": "Avocado", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 144, "p": 3, "c": 1.8, "f": 13.9, "rs": 40, "src": "ifct", "ref": "E007" }, { "id": 55, "name": "Spinach", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 24, "p": 2.1, "c": 2.1, "f": 0.6, "rs": 4, "src": "ifct", "ref": "C033" }, { "id": 56, "name": "Broccoli", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 35, "p": 2.4, "c": 7, "f": 0.4, "rs": 12, "src": "est" }, { "id": 57, "name": "Cauliflower", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 23, "p": 2.2, "c": 2, "f": 0.4, "rs": 6, "src": "ifct", "ref": "D036" }, { "id": 58, "name": "Carrot", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 33, "p": 1, "c": 5.6, "f": 0.5, "rs": 5, "src": "ifct", "ref": "F002" }, { "id": 59, "name": "Okra (ladies finger)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 27, "p": 2.1, "c": 3.6, "f": 0.2, "rs": 6, "src": "ifct", "ref": "D056" }, { "id": 60, "name": "Green beans", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 24, "p": 2.5, "c": 2.7, "f": 0.3, "rs": 7, "src": "ifct", "ref": "D049" }, { "id": 61, "name": "Cabbage", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 22, "p": 1.4, "c": 3.3, "f": 0.1, "rs": 3, "src": "ifct", "ref": "C015" }, { "id": 62, "name": "Mushrooms", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 27, "p": 3.7, "c": 2, "f": 0.4, "rs": 20, "src": "ifct", "ref": "J001" }, { "id": 63, "name": "Cucumber", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 20, "p": 0.7, "c": 3.5, "f": 0.2, "rs": 3, "src": "ifct", "ref": "D043" }, { "id": 64, "name": "Tomato", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 19, "p": 0.8, "c": 3.2, "f": 0.3, "rs": 4, "src": "ifct", "ref": "D075" }, { "id": 65, "name": "Onion", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Vegetables", "k": 48, "p": 1.5, "c": 9.6, "f": 0.2, "rs": 4, "src": "ifct", "ref": "G017" }, { "id": 66, "name": "Orange", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 37, "p": 0.7, "c": 7.9, "f": 0.1, "rs": 8, "piece": "orange", "pg": 130, "src": "ifct", "ref": "E047" }, { "id": 67, "name": "Pear", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Fruits", "k": 38, "p": 0.4, "c": 8.1, "f": 0.3, "rs": 14, "piece": "pear", "pg": 150, "src": "ifct", "ref": "E051" }, { "id": 68, "name": "Besan cheela (chickpea flour)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Pulses & legumes", "k": 387, "p": 22, "c": 58, "f": 6.7, "rs": 8, "src": "est" }, { "id": 69, "name": "Buttermilk", "type": "veg", "vegan": false, "gluten": "No", "lactose": "Yes", "nut": "No", "group": "Dairy", "k": 40, "p": 3, "c": 5, "f": 1, "rs": 3, "src": "est" }, { "id": 70, "name": "Whole wheat bread", "type": "veg", "vegan": true, "gluten": "Yes", "lactose": "No", "nut": "No", "group": "Bakery & cereals", "k": 247, "p": 13, "c": 41, "f": 3.4, "rs": 8, "piece": "bread slice", "pg": 30, "src": "est" }, { "id": 71, "name": "Corn / maize", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Cereals & grains", "k": 120, "p": 3.6, "c": 22.7, "f": 1.4, "rs": 5, "src": "ifct", "ref": "A007" }, { "id": 72, "name": "Pearl millet dosa", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Millets & prepared foods", "k": 150, "p": 4, "c": 28, "f": 2, "rs": 6, "piece": "dosa", "pg": 90, "src": "est" }, { "id": 73, "name": "Idli (rice + urad batter)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 130, "p": 4, "c": 27, "f": 0.4, "rs": 6, "piece": "idli", "pg": 40, "src": "est" }, { "id": 74, "name": "Dosa (rice + urad batter)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 168, "p": 3.9, "c": 29, "f": 3.7, "rs": 7, "piece": "dosa", "pg": 90, "src": "est" }, { "id": 75, "name": "Pongal (rice + moong dal)", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 150, "p": 4.5, "c": 25, "f": 3.5, "rs": 8, "src": "est" }, { "id": 76, "name": "Sambar", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 60, "p": 3, "c": 9, "f": 1.5, "rs": 5, "src": "est" }, { "id": 77, "name": "Rasam", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 25, "p": 1, "c": 4, "f": 0.6, "rs": 3, "src": "est" }, { "id": 78, "name": "Vegetable poriyal", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 80, "p": 2, "c": 9, "f": 4, "rs": 7, "src": "est" }, { "id": 79, "name": "Vegetable kurma", "type": "veg", "vegan": true, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 110, "p": 3, "c": 10, "f": 6.5, "rs": 9, "src": "est" }, { "id": 80, "name": "Chicken curry", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 150, "p": 15, "c": 4, "f": 8, "rs": 30, "src": "est" }, { "id": 81, "name": "Fish curry", "type": "nonveg", "vegan": false, "gluten": "No", "lactose": "No", "nut": "No", "group": "Prepared foods", "k": 120, "p": 14, "c": 3, "f": 5.5, "rs": 30, "src": "est" }];

  // src/engine/engine.ts
  var F = FOODS;
  var byId = Object.fromEntries(F.map((f) => [f.id, f]));
  var ACT = { sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725 };
  var BUDGET_W = { 150: 3, 250: 1, 400: 0.3, 0: 0 };
  var ROLE_IDS = {
    bmain: [73, 74, 75, 6, 7, 72, 70, 68],
    bprot: [32, 30, 29, 31, 19, 22, 25],
    grain: [3, 4, 5, 7, 8, 9, 10, 11, 71],
    dgrain: [5, 73, 74, 9, 10, 7, 8, 4],
    pplant: [19, 20, 21, 22, 23, 24, 1, 25, 27, 28, 26, 29],
    pnv: [32, 33, 34, 36, 37, 38, 40, 41, 35, 39, 80, 81],
    veg: [78, 79, 55, 56, 57, 58, 59, 60, 61, 62],
    fruit: [14, 15, 16, 17, 66, 67],
    sprot: [22, 1, 45, 30, 69, 31, 29, 32],
    nuts: [42, 43, 44, 45, 46]
  };
  var TIFFIN = [73, 74, 75, 72];
  var MAXG = { grain: 320, dgrain: 260, bmain: 260, pplant: 260, pnv: 220, bprot: 220, fruit: 250, sprot: 120, veg: 200 };
  var MING = { grain: 70, dgrain: 60, bmain: 60, pplant: 50, pnv: 60, bprot: 50, fruit: 80, sprot: 40, veg: 80 };
  var PROTEIN_ROLES = ["pplant", "pnv", "bprot", "sprot"];
  var capScale = 1;
  function bmi(w, h) {
    return w / Math.pow(h / 100, 2);
  }
  function bmr(sex, w, h, a) {
    return 10 * w + 6.25 * h - 5 * a + (sex === "male" ? 5 : -161);
  }
  function targets(p) {
    const b = bmr(p.sex, p.weight, p.height, p.age);
    const maintenance = Math.round(b * ACT[p.activity] / 10) * 10;
    const floor = p.sex === "male" ? 1500 : 1200;
    let kcal;
    if (p.goal === "loss") kcal = Math.max(floor, maintenance - 450, maintenance * 0.75);
    else if (p.goal === "gain") kcal = maintenance + 300;
    else if (p.goal === "muscle") kcal = maintenance + 250;
    else kcal = maintenance;
    kcal = Math.round(kcal / 10) * 10;
    const idealW = 22 * Math.pow(p.height / 100, 2);
    const basisW = bmi(p.weight, p.height) > 30 ? idealW : p.weight;
    const perKg = { loss: 1.4, maintain: 1, gain: 1.2, muscle: 1.6 }[p.goal];
    let protein = Math.min(basisW * perKg, kcal * 0.35 / 4);
    protein = Math.round(protein);
    const fat = Math.round(kcal * 0.25 / 9);
    const carbs = Math.round((kcal - protein * 4 - fat * 9) / 4);
    return { bmr: Math.round(b), maintenance, kcal, protein, fat, carbs, bmi: bmi(p.weight, p.height) };
  }
  function assess(p) {
    const reasons = [];
    if (p.age < 18) return { blocked: true, tier: "blocked", reasons: ["Love biteee plans are for adults (18+)."] };
    if ((p.health || []).includes("Eating disorder history")) return { blocked: true, tier: "blocked", reasons: ["We do not provide plans for anyone with an eating-disorder history. Please speak to a doctor."] };
    const t = targets(p);
    if (p.age > 60) reasons.push("Age over 60");
    if (t.bmi < 18.5) reasons.push("BMI below 18.5");
    if (t.bmi > 35) reasons.push("BMI above 35");
    if (p.goal === "loss" && t.bmi < 22) reasons.push("Weight loss goal at a lower BMI");
    (p.health || []).forEach((h) => reasons.push(h));
    (p.allergies || []).forEach((a) => reasons.push("Allergy: " + a));
    const clinical = reasons.some((r) => !r.startsWith("Allergy: "));
    return { blocked: false, tier: clinical ? "review" : "auto", reasons };
  }
  function allowed(p) {
    const al = new Set(p.allergies || []);
    return F.filter((f) => {
      if (p.diet === "veg" && f.type !== "veg") return false;
      if (p.diet === "vegan" && !f.vegan) return false;
      if (al.has("Milk") && (f.group === "Dairy" || f.id === 2)) return false;
      if (al.has("Gluten") && (f.gluten === "Yes" || f.gluten === "No*")) return false;
      if (al.has("Nuts") && String(f.nut).startsWith("Yes")) return false;
      if (al.has("Egg") && f.group === "Eggs") return false;
      if (al.has("Fish and shellfish") && (f.group === "Fish & seafood" || f.id === 81)) return false;
      if (al.has("Soy") && (f.group === "Soy products" || f.id === 26)) return false;
      if (al.has("Sesame") && f.id === 49) return false;
      return true;
    });
  }
  function poolFor(role, ok, picks, budget) {
    var _a;
    const ids = new Set(ROLE_IDS[role]);
    let list = ok.filter((f) => ids.has(f.id));
    const picked = list.filter((f) => picks.has(f.id));
    if (picked.length) list = picked;
    const w = budget === void 0 ? 0 : (_a = BUDGET_W[budget]) != null ? _a : 0;
    const pw = PROTEIN_ROLES.includes(role) && !picked.length ? 0.6 : 0;
    const sc = (f) => f.rs * w - f.p * pw;
    return list.slice().sort((a, b) => sc(a) - sc(b) || ROLE_IDS[role].indexOf(a.id) - ROLE_IDS[role].indexOf(b.id));
  }
  function pick(list, idx) {
    return list.length ? list[idx % Math.min(list.length, 5)] : null;
  }
  function mkItem(food, role, grams, fixed) {
    return { id: food.id, name: food.name, role, grams, fixed: !!fixed, share: 1 };
  }
  function dayTemplate(day, p, ok, picks, budget, tk) {
    const nv = p.diet === "nonveg";
    const P = (r) => poolFor(r, ok, picks, budget);
    const animalDay = (slot) => nv && (day + slot) % 2 === 0;
    const protRole = (slot) => animalDay(slot) && P("pnv").length ? "pnv" : "pplant";
    const safe = (role, i) => pick(P(role), i) || pick(poolFor(role, ok, /* @__PURE__ */ new Set(), budget), i);
    const meals = [];
    const bm = safe("bmain", day);
    const b = [];
    if (bm) b.push({ f: bm, role: "bmain", w: 0.5 });
    if (bm && TIFFIN.includes(bm.id) && byId[76] && ok.includes(byId[76])) b.push({ f: byId[76], role: "veg", fixed: 100 });
    const bp = safe("bprot", day + 1);
    if (bp && !(bm && bp.id === bm.id)) b.push({ f: bp, role: "bprot", w: 0.3 });
    const bf = safe("fruit", day);
    if (bf) b.push({ f: bf, role: "fruit", w: 0.2 });
    meals.push({ slot: "breakfast", label: "Breakfast", share: 0.25, parts: b });
    const lg = safe("grain", day);
    const lpR = protRole(0);
    const lp = safe(lpR, day + 2);
    const lv = safe("veg", day + 1);
    const l = [];
    if (lg) l.push({ f: lg, role: "grain", w: 0.45 });
    if (lp) l.push({ f: lp, role: lpR, w: 0.55 });
    if (lv) l.push({ f: lv, role: "veg", fixed: 120 });
    const curd = ok.find((f) => f.id === 69);
    if (curd) l.push({ f: curd, role: "veg", fixed: 150 });
    meals.push({ slot: "lunch", label: "Lunch", share: 0.33, parts: l });
    const sf = safe("fruit", day + 2);
    const sp = safe("sprot", day + 3);
    const s = [];
    if (sf) s.push({ f: sf, role: "fruit", w: 0.5 });
    if (sp && !(sf && sp.id === sf.id)) s.push({ f: sp, role: "sprot", w: 0.5 });
    if (tk >= 2300) {
      const nut = pick(poolFor("nuts", ok, picks, budget), day);
      if (nut) s.push({ f: nut, role: "nuts", fixed: 30 });
    }
    meals.push({ slot: "snack", label: "Evening snack", share: 0.12 + (tk >= 2300 ? 0.04 : 0), parts: s });
    const dg = safe("dgrain", day + 1);
    const dpR = protRole(1);
    const dp = safe(dpR, day + 4);
    const dv = safe("veg", day + 3);
    const d = [];
    if (dg) d.push({ f: dg, role: "dgrain", w: 0.45 });
    if (dp) d.push({ f: dp, role: dpR, w: 0.55 });
    if (dv) d.push({ f: dv, role: "veg", fixed: 120 });
    meals.push({ slot: "dinner", label: "Dinner", share: 0.27, parts: d });
    return meals;
  }
  function round5(g) {
    return Math.max(5, Math.round(g / 5) * 5);
  }
  function applyPiece(it) {
    const f = byId[it.id];
    if (f.piece) {
      const pg = f.pg;
      const n = Math.max(1, Math.round(it.grams / pg));
      it.pieces = n;
      it.pieceName = f.piece;
      it.grams = n * pg;
    } else {
      it.grams = round5(it.grams);
      delete it.pieces;
    }
  }
  function nutr(it) {
    const f = byId[it.id], m = it.grams / 100;
    it.kcal = Math.round(f.k * m);
    it.p = +(f.p * m).toFixed(1);
    it.c = +(f.c * m).toFixed(1);
    it.f = +(f.f * m).toFixed(1);
    it.cost = Math.round(f.rs * m * 10) / 10;
  }
  function maxFor(it) {
    const f = byId[it.id];
    let mx = (MAXG[it.role] || 250) * (["grain", "dgrain", "bmain", "pplant", "pnv"].includes(it.role) ? capScale : 1);
    if (f.group === "Nuts & seeds") mx = 35;
    if (f.id === 29) mx = 120;
    if (f.group === "Eggs") mx = 200;
    return mx;
  }
  function totals(meals) {
    const t = { kcal: 0, p: 0, c: 0, f: 0, cost: 0 };
    meals.forEach((m) => m.items.forEach((i) => {
      t.kcal += i.kcal;
      t.p += i.p;
      t.c += i.c;
      t.f += i.f;
      t.cost += i.cost;
    }));
    t.kcal = Math.round(t.kcal);
    t.p = Math.round(t.p);
    t.c = Math.round(t.c);
    t.f = Math.round(t.f);
    t.cost = Math.round(t.cost);
    return t;
  }
  function buildDay(day, p, t, ok, picks, budget) {
    capScale = Math.max(1, t.kcal / 2e3);
    const tpl = dayTemplate(day, p, ok, picks, budget, t.kcal);
    const meals = tpl.map((m) => {
      const items = m.parts.map((pt) => {
        const it = mkItem(pt.f, pt.role, pt.fixed || 100, !!pt.fixed);
        it.w = pt.w || 0;
        return it;
      });
      return { slot: m.slot, label: m.label, share: m.share, items };
    });
    meals.forEach((m) => {
      const fixedK = m.items.filter((i) => i.fixed).reduce((s, i) => s + byId[i.id].k * i.grams / 100, 0);
      const budgetK = Math.max(60, t.kcal * m.share - fixedK);
      m.items.forEach((i) => {
        if (!i.fixed) i.grams = Math.min(maxFor(i), Math.max(MING[i.role] || 40, budgetK * i.w / byId[i.id].k * 100));
      });
    });
    const finalize = () => {
      meals.forEach((m) => m.items.forEach((i) => {
        i.grams = Math.min(i.grams, maxFor(i));
        applyPiece(i);
        nutr(i);
      }));
      return totals(meals);
    };
    let tot = finalize();
    for (let pass = 0; pass < 12; pass++) {
      if (tot.p < t.protein * 0.95) {
        meals.forEach((m) => m.items.forEach((i) => {
          if (PROTEIN_ROLES.includes(i.role)) i.grams *= 1.22;
        }));
        tot = finalize();
      }
      const scalable = meals.flatMap((m) => m.items).filter((i) => ["grain", "dgrain", "bmain", "fruit"].includes(i.role));
      const sk = scalable.reduce((s, i) => s + i.kcal, 0);
      const need = t.kcal - (tot.kcal - sk);
      if (sk > 0) {
        const r = Math.min(1.6, Math.max(0.5, need / sk));
        scalable.forEach((i) => {
          i.grams = Math.max(MING[i.role] || 40, i.grams * r);
        });
        tot = finalize();
      }
      if (Math.abs(tot.kcal - t.kcal) <= t.kcal * 0.04 && tot.p >= t.protein * 0.9) break;
    }
    for (let k = 0; k < 25 && (tot.kcal > t.kcal * 1.05 || tot.kcal < t.kcal * 0.95); k++) {
      const r = Math.min(1.15, Math.max(0.88, t.kcal / tot.kcal));
      meals.forEach((m) => m.items.forEach((i) => {
        if (!i.fixed) i.grams = Math.max(25, i.grams * r);
      }));
      const before = tot.kcal;
      tot = finalize();
      if (tot.kcal === before) break;
    }
    return { meals, totals: tot };
  }
  function build(p, days) {
    var _a;
    const t = targets(p);
    const ok = allowed(p);
    const picks = new Set(p.picks || []);
    let budget = (_a = p.budget) != null ? _a : 0;
    const out = [];
    for (let d = 0; d < days; d++) {
      let day = buildDay(d, p, t, ok, picks, budget);
      if (budget && day.totals.cost > budget) {
        const cheap = buildDay(d, p, t, ok, /* @__PURE__ */ new Set(), 150);
        if (cheap.totals.cost < day.totals.cost) day = cheap;
      }
      day.meals.forEach((m) => {
        m.name = autoName(m);
      });
      out.push(day);
    }
    return { targets: t, days: out, budget };
  }
  function short(n) {
    return n.replace(/ \(.*\)/, "").replace(/,.*$/, "").replace("Curd / plain yogurt", "Curd").replace("Kidney beans", "Rajma");
  }
  function autoName(m) {
    const names = m.items.map((i) => short(i.name));
    if (names.length <= 1) return names[0] || m.label;
    return names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  }
  function swapItem(day, mi, ii, p, direction) {
    const it = day.meals[mi].items[ii];
    const ok = allowed(p);
    const same = ROLE_IDS[it.role] || [];
    const used = new Set(day.meals.flatMap((m) => m.items.map((i) => i.id)));
    const cands = ok.filter((f) => same.includes(f.id) && (f.id === it.id || !used.has(f.id)));
    if (cands.length < 2) return false;
    const cur = cands.findIndex((f) => f.id === it.id);
    const next = cands[(cur + (direction || 1) + cands.length) % cands.length];
    const kc = it.kcal;
    it.id = next.id;
    it.name = next.name;
    it.grams = Math.min(maxFor(it), Math.max(MING[it.role] || 30, kc / next.k * 100));
    applyPiece(it);
    nutr(it);
    day.meals[mi].name = autoName(day.meals[mi]);
    day.totals = totals(day.meals);
    return true;
  }
  var LB = { short, targets, assess, allowed, build, swapItem, byId, ROLE_IDS, bmi };

  // src/client/engine.ts
  window.LB = LB;
})();
