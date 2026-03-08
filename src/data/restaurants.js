const restaurants = [
{
id:1,
name:"FoodFleet Restaurant",

menu:[

// VEG STARTERS
{ id:1,name:"Veg Manchuria",price:120,category:"Veg Starters"},
{ id:2,name:"Paneer 65",price:130,category:"Veg Starters"},
{ id:3,name:"Gobi 65",price:110,category:"Veg Starters"},
{ id:4,name:"Paneer Tikka",price:150,category:"Veg Starters"},
{ id:5,name:"Veg Spring Roll",price:100,category:"Veg Starters"},
{ id:6,name:"Baby Corn Manchuria",price:140,category:"Veg Starters"},
{ id:7,name:"Mushroom 65",price:130,category:"Veg Starters"},
{ id:8,name:"Chilli Paneer",price:160,category:"Veg Starters"},
{ id:9,name:"Veg Cutlet",price:90,category:"Veg Starters"},
{ id:10,name:"Veg Pakoda",price:80,category:"Veg Starters"},
{ id:11,name:"Paneer Chilli",price:150,category:"Veg Starters"},
{ id:12,name:"Veg Nuggets",price:120,category:"Veg Starters"},
{ id:13,name:"Corn Cheese Balls",price:140,category:"Veg Starters"},
{ id:14,name:"Aloo Tikki",price:90,category:"Veg Starters"},
{ id:15,name:"Veg Fingers",price:110,category:"Veg Starters"},


// NON VEG STARTERS
{ id:16,name:"Chicken 65",price:180,category:"NonVeg Starters"},
{ id:17,name:"Chicken Manchuria",price:200,category:"NonVeg Starters"},
{ id:18,name:"Chicken Lollipop",price:210,category:"NonVeg Starters"},
{ id:19,name:"Chicken Tikka",price:220,category:"NonVeg Starters"},
{ id:20,name:"Tandoori Chicken",price:230,category:"NonVeg Starters"},
{ id:21,name:"Chicken Wings",price:200,category:"NonVeg Starters"},
{ id:22,name:"Chilli Chicken",price:210,category:"NonVeg Starters"},
{ id:23,name:"Dragon Chicken",price:240,category:"NonVeg Starters"},
{ id:24,name:"Pepper Chicken",price:220,category:"NonVeg Starters"},
{ id:25,name:"Chicken Pakoda",price:190,category:"NonVeg Starters"},
{ id:26,name:"Grilled Chicken",price:230,category:"NonVeg Starters"},
{ id:27,name:"Chicken Popcorn",price:180,category:"NonVeg Starters"},
{ id:28,name:"Chicken Nuggets",price:190,category:"NonVeg Starters"},
{ id:29,name:"Chicken Fry",price:210,category:"NonVeg Starters"},
{ id:30,name:"Chicken Kabab",price:240,category:"NonVeg Starters"},


// VEG MAIN COURSE
{ id:31,name:"Veg Biryani",price:130,category:"Veg Main"},
{ id:32,name:"Paneer Butter Masala",price:160,category:"Veg Main"},
{ id:33,name:"Veg Fried Rice",price:140,category:"Veg Main"},
{ id:34,name:"Veg Noodles",price:150,category:"Veg Main"},
{ id:35,name:"Paneer Curry",price:170,category:"Veg Main"},
{ id:36,name:"Dal Tadka",price:120,category:"Veg Main"},
{ id:37,name:"Palak Paneer",price:180,category:"Veg Main"},
{ id:38,name:"Mix Veg Curry",price:150,category:"Veg Main"},
{ id:39,name:"Veg Pulao",price:130,category:"Veg Main"},
{ id:40,name:"Paneer Biryani",price:170,category:"Veg Main"},
{ id:41,name:"Mushroom Curry",price:160,category:"Veg Main"},
{ id:42,name:"Kaju Curry",price:200,category:"Veg Main"},
{ id:43,name:"Veg Kofta",price:190,category:"Veg Main"},
{ id:44,name:"Veg Kolhapuri",price:180,category:"Veg Main"},
{ id:45,name:"Paneer Masala",price:170,category:"Veg Main"},


// NON VEG MAIN COURSE
{ id:46,name:"Chicken Biryani",price:180,category:"NonVeg Main"},
{ id:47,name:"Butter Chicken",price:200,category:"NonVeg Main"},
{ id:48,name:"Chicken Curry",price:190,category:"NonVeg Main"},
{ id:49,name:"Chicken Fried Rice",price:170,category:"NonVeg Main"},
{ id:50,name:"Chicken Noodles",price:180,category:"NonVeg Main"},
{ id:51,name:"Mutton Biryani",price:240,category:"NonVeg Main"},
{ id:52,name:"Mutton Curry",price:260,category:"NonVeg Main"},
{ id:53,name:"Fish Curry",price:220,category:"NonVeg Main"},
{ id:54,name:"Fish Fry",price:210,category:"NonVeg Main"},
{ id:55,name:"Chicken Masala",price:200,category:"NonVeg Main"},
{ id:56,name:"Chicken Kolhapuri",price:210,category:"NonVeg Main"},
{ id:57,name:"Chicken Korma",price:220,category:"NonVeg Main"},
{ id:58,name:"Chicken Handi",price:230,category:"NonVeg Main"},
{ id:59,name:"Chicken Roast",price:200,category:"NonVeg Main"},
{ id:60,name:"Egg Biryani",price:160,category:"NonVeg Main"},


// COOL DRINKS
{ id:61,name:"Coca Cola",price:60,category:"Cool Drinks"},
{ id:62,name:"Pepsi",price:60,category:"Cool Drinks"},
{ id:63,name:"Sprite",price:60,category:"Cool Drinks"},
{ id:64,name:"Fanta",price:60,category:"Cool Drinks"},
{ id:65,name:"Lemon Juice",price:70,category:"Cool Drinks"},
{ id:66,name:"Cold Coffee",price:120,category:"Cool Drinks"},
{ id:67,name:"Mango Juice",price:90,category:"Cool Drinks"},
{ id:68,name:"Orange Juice",price:90,category:"Cool Drinks"},
{ id:69,name:"Apple Juice",price:100,category:"Cool Drinks"},
{ id:70,name:"Water Bottle",price:30,category:"Cool Drinks"},
{ id:71,name:"Lassi",price:80,category:"Cool Drinks"},
{ id:72,name:"Buttermilk",price:50,category:"Cool Drinks"},
{ id:73,name:"Chocolate Milkshake",price:120,category:"Cool Drinks"},
{ id:74,name:"Vanilla Milkshake",price:110,category:"Cool Drinks"},
{ id:75,name:"Strawberry Shake",price:120,category:"Cool Drinks"},


// DESSERTS
{ id:76,name:"Ice Cream",price:100,category:"Desserts"},
{ id:77,name:"Chocolate Cake",price:150,category:"Desserts"},
{ id:78,name:"Brownie",price:140,category:"Desserts"},
{ id:79,name:"Gulab Jamun",price:90,category:"Desserts"},
{ id:80,name:"Rasgulla",price:90,category:"Desserts"},
{ id:81,name:"Rasmalai",price:110,category:"Desserts"},
{ id:82,name:"Cup Cake",price:120,category:"Desserts"},
{ id:83,name:"Chocolate Ice Cream",price:120,category:"Desserts"},
{ id:84,name:"Vanilla Ice Cream",price:100,category:"Desserts"},
{ id:85,name:"Strawberry Ice Cream",price:110,category:"Desserts"},
{ id:86,name:"Fruit Salad",price:130,category:"Desserts"},
{ id:87,name:"Kulfi",price:100,category:"Desserts"},
{ id:88,name:"Falooda",price:140,category:"Desserts"},
{ id:89,name:"Donut",price:120,category:"Desserts"},
{ id:90,name:"Pudding",price:130,category:"Desserts"},


// FAMILY PACKAGES
{ id:91,name:"Family Veg Combo 1",price:699,category:"Family Packages"},
{ id:92,name:"Family Veg Combo 2",price:799,category:"Family Packages"},
{ id:93,name:"Family Veg Combo 3",price:899,category:"Family Packages"},
{ id:94,name:"Family Chicken Combo",price:999,category:"Family Packages"},
{ id:95,name:"Family Biryani Combo",price:1099,category:"Family Packages"},
{ id:96,name:"Party Pack 1",price:1299,category:"Family Packages"},
{ id:97,name:"Party Pack 2",price:1499,category:"Family Packages"},
{ id:98,name:"Party Pack 3",price:1699,category:"Family Packages"},
{ id:99,name:"Mega Family Combo",price:1999,category:"Family Packages"},
{ id:100,name:"Weekend Combo",price:899,category:"Family Packages"},
{ id:101,name:"Special Dinner Combo",price:999,category:"Family Packages"},
{ id:102,name:"Birthday Combo",price:1299,category:"Family Packages"},
{ id:103,name:"Couple Combo",price:699,category:"Family Packages"},
{ id:104,name:"Friends Combo",price:1199,category:"Family Packages"},
{ id:105,name:"Super Feast Combo",price:1499,category:"Family Packages"}

]

}

];

export default restaurants;