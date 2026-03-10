// =========================
// Exercise 1
// =========================

let genres = document.getElementById("genres");

// Display selected value
console.log(genres.value);

// Create new option
let option = document.createElement("option");
option.value = "classic";
option.textContent = "Classic";

// Add it to select
genres.appendChild(option);

// Select it by default
genres.value = "classic";



// =========================
// Exercise 2
// =========================

let btn = document.getElementById("removeBtn");

btn.addEventListener("click", removecolor);

function removecolor() {

    let select = document.getElementById("colorSelect");

    select.remove(select.selectedIndex);

}



// =========================
// Exercise 3
// =========================

let shoppingList = [];

let root = document.getElementById("root");

// Create form
let form = document.createElement("form");

// Create input
let input = document.createElement("input");
input.type = "text";
input.placeholder = "Enter item";

// AddItem button
let addBtn = document.createElement("button");
addBtn.textContent = "AddItem";

// ClearAll button
let clearBtn = document.createElement("button");
clearBtn.textContent = "ClearAll";

// Append elements
form.appendChild(input);
form.appendChild(addBtn);
form.appendChild(clearBtn);

root.appendChild(form);


// Add item function
function addItem(event) {

    event.preventDefault();

    let item = input.value;

    if(item !== ""){
        shoppingList.push(item);
        console.log(shoppingList);
        input.value = "";
    }

}


// Clear all function
function clearAll(event) {

    event.preventDefault();

    shoppingList = [];
    console.log("Shopping list cleared");

}


// Events
addBtn.addEventListener("click", addItem);
clearBtn.addEventListener("click", clearAll);
