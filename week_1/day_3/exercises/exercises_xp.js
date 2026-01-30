// ===== Exercise 1 ==================================

const h1 = document.querySelector("h1");
console.log(h1);

const article = document.querySelector("article");
const paragraphs = article.querySelectorAll("p");
paragraphs[paragraphs.length - 1].remove();

const h2 = document.querySelector("h2");
h2.addEventListener("click", function () {
  h2.style.backgroundColor = "red";
});

const h3 = document.querySelector("h3");
h3.addEventListener("click", function () {
  h3.style.display = "none";
});

const btn = document.createElement("button");
btn.textContent = "Make paragraphs bold";
document.body.appendChild(btn);

btn.addEventListener("click", function () {
  const ps = document.querySelectorAll("article p");
  for (let i = 0; i < ps.length; i++) {
    ps[i].style.fontWeight = "bold";
  }
});

h1.addEventListener("mouseover", function () {
  const size = Math.floor(Math.random() * 101);
  h1.style.fontSize = size + "px";
});

if (paragraphs.length >= 2) {
  const secondP = paragraphs[1];
  secondP.style.transition = "opacity 1s";
  secondP.addEventListener("mouseover", function () {
    secondP.style.opacity = "0";
  });
  secondP.addEventListener("mouseout", function () {
    secondP.style.opacity = "1";
  });
}


// ===== Exercise 2 =====================================

const form = document.querySelector("form");
console.log(form);

const fnameInput = document.getElementById("fname");
const lnameInput = document.getElementById("lname");
console.log(fnameInput, lnameInput);

const firstnameByName = document.querySelector('input[name="firstname"]');
const lastnameByName = document.querySelector('input[name="lastname"]');
console.log(firstnameByName, lastnameByName);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = fnameInput.value.trim();
  const lastName = lnameInput.value.trim();

  if (firstName === "" || lastName === "") return;

  const ul = document.querySelector(".usersAnswer");
  ul.innerHTML = "";

  const li1 = document.createElement("li");
  li1.textContent = firstName;

  const li2 = document.createElement("li");
  li2.textContent = lastName;

  ul.appendChild(li1);
  ul.appendChild(li2);

  fnameInput.value = "";
  lnameInput.value = "";
});


// ===== Exercise 3 ===================================

let allBoldItems;

function getBoldItems() {
  allBoldItems = document.querySelectorAll("p strong");
}

function highlight() {
  for (let i = 0; i < allBoldItems.length; i++) {
    allBoldItems[i].style.color = "blue";
  }
}

function returnItemsToDefault() {
  for (let i = 0; i < allBoldItems.length; i++) {
    allBoldItems[i].style.color = "black";
  }
}

getBoldItems();

const paragraph = document.querySelector("p");
paragraph.addEventListener("mouseover", highlight);
paragraph.addEventListener("mouseout", returnItemsToDefault);


// ===== Exercise 4 =========================================

const myForm = document.getElementById("MyForm");
const radiusInput = document.getElementById("radius");
const volumeInput = document.getElementById("volume");

myForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const r = Number(radiusInput.value);

  if (!r || isNaN(r) || r < 0) return;

  const volume = (4 / 3) * Math.PI * r * r * r;
  volumeInput.value = volume.toFixed(2);
});
