// ===== Exercise 1

function displayNumbersDivisible(divisor = 23) {
  let sum = 0;
  let line = "";

  for (let i = 0; i <= 500; i++) {
    if (i % divisor === 0) {
      line += i + " ";
      sum += i;
    }
  }

  console.log(line.trim());
  console.log("Sum : " + sum);
}

displayNumbersDivisible();
displayNumbersDivisible(3);
displayNumbersDivisible(45);


// ===== Exercise 2

const stock = {
  banana: 6,
  apple: 0,
  pear: 12,
  orange: 32,
  blueberry: 1,
};

const prices = {
  banana: 4,
  apple: 2,
  pear: 1,
  orange: 1.5,
  blueberry: 10,
};

const shoppingList = ["banana", "orange", "apple"];

function myBill() {
  let total = 0;

  for (let i = 0; i < shoppingList.length; i++) {
    const item = shoppingList[i];

    if (item in stock && stock[item] > 0) {
      total += prices[item];
      stock[item] -= 1;
    }
  }

  return total;
}

console.log(myBill());
console.log(stock);


// ===== Exercise 3

function changeEnough(itemPrice, amountOfChange) {
  const quarters = amountOfChange[0] * 0.25;
  const dimes = amountOfChange[1] * 0.1;
  const nickels = amountOfChange[2] * 0.05;
  const pennies = amountOfChange[3] * 0.01;

  const total = quarters + dimes + nickels + pennies;

  return total >= itemPrice;
}

console.log(changeEnough(4.25, [25, 20, 5, 0]));
console.log(changeEnough(14.11, [2, 100, 0, 0]));
console.log(changeEnough(0.75, [0, 0, 20, 5]));


// ===== Exercise 4

function hotelCost(nights) {
  return nights * 140;
}

function planeRideCost(destination) {
  const dest = destination.toLowerCase();

  if (dest === "london") return 183;
  if (dest === "paris") return 220;
  return 300;
}

function rentalCarCost(days) {
  let cost = days * 40;

  if (days > 10) {
    cost = cost - cost * 0.05;
  }

  return cost;
}

function totalVacationCost() {
  let nights = Number(prompt("How many nights in the hotel?"));
  while (!nights || isNaN(nights)) {
    nights = Number(prompt("Enter a valid number of nights"));
  }

  let destination = prompt("Where are you going?");
  while (!destination || typeof destination !== "string") {
    destination = prompt("Enter a valid destination");
  }

  let days = Number(prompt("How many days to rent the car?"));
  while (!days || isNaN(days)) {
    days = Number(prompt("Enter a valid number of days"));
  }

  const h = hotelCost(nights);
  const p = planeRideCost(destination);
  const c = rentalCarCost(days);

  console.log("The car cost: $" + c + ", the hotel cost: $" + h + ", the plane tickets cost: $" + p);
  console.log("Total cost: $" + (h + p + c));

  return h + p + c;
}

totalVacationCost();


// ===== Exercise 5 

const div = document.getElementById("container");
console.log(div);

const lists = document.querySelectorAll("ul.list");

lists[0].children[1].textContent = "Richard";
lists[1].children[1].remove();

for (let i = 0; i < lists.length; i++) {
  lists[i].children[0].textContent = "Ber";
}

for (let i = 0; i < lists.length; i++) {
  lists[i].classList.add("student_list");
}

lists[0].classList.add("university", "attendance");

div.style.backgroundColor = "lightblue";
div.style.padding = "10px";

for (let i = 0; i < lists.length; i++) {
  for (let j = 0; j < lists[i].children.length; j++) {
    if (lists[i].children[j].textContent === "Dan") {
      lists[i].children[j].style.display = "none";
    }
    if (lists[i].children[j].textContent === "Richard") {
      lists[i].children[j].style.border = "1px solid black";
    }
  }
}

document.body.style.fontSize = "18px";

if (div.style.backgroundColor === "lightblue") {
  alert("Hello " + lists[0].children[0].textContent + " and " + lists[1].children[0].textContent);
}


// ===== Exercise 6 (DOM)

const nav = document.getElementById("navBar");
nav.setAttribute("id", "socialNetworkNavigation");

const ul = nav.querySelector("ul");

const li = document.createElement("li");
const text = document.createTextNode("Logout");
li.appendChild(text);
ul.appendChild(li);

const firstLi = ul.firstElementChild;
const lastLi = ul.lastElementChild;

console.log(firstLi.textContent);
console.log(lastLi.textContent);


// ===== Exercise 7

const allBooks = [
  {
    title: "The Lean Startup",
    author: "Eric Ries",
    image: "https://m.media-amazon.com/images/I/81-QB7nDh4L._AC_UF1000,1000_QL80_.jpg",
    alreadyRead: true,
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    image: "https://m.media-amazon.com/images/I/71m-MxdJ2WL._AC_UF1000,1000_QL80_.jpg",
    alreadyRead: false,
  },
];

const section = document.querySelector(".listBooks");

for (let i = 0; i < allBooks.length; i++) {
  const book = allBooks[i];

  const div = document.createElement("div");
  const p = document.createElement("p");
  const img = document.createElement("img");

  p.textContent = book.title + " written by " + book.author;
  img.src = book.image;
  img.style.width = "100px";

  if (book.alreadyRead) {
    p.style.color = "red";
  }

  div.appendChild(p);
  div.appendChild(img);
  section.appendChild(div);
}
