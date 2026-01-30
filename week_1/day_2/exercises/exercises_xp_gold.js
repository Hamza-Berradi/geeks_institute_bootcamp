// ===== Exercise 1 : is_Blank

function isBlank(str) {
  return str === "";
}

console.log(isBlank("")); 
console.log(isBlank("abc"));


// ===== Exercise 2 : Abbrev_name

function abbrevName(name) {
  let parts = name.split(" ");
  return parts[0] + " " + parts[1][0] + ".";
}

console.log(abbrevName("Robin Singh"));


// ===== Exercise 3 : SwapCase

function swapCase(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (char === char.toUpperCase()) {
      result += char.toLowerCase();
    } else {
      result += char.toUpperCase();
    }
  }

  return result;
}

console.log(swapCase("The Quick Brown Fox"));


// ===== Exercise 4 : Omnipresent value

function isOmnipresent(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (!arr[i].includes(value)) {
      return false;
    }
  }
  return true;
}

console.log(isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 1));
console.log(isOmnipresent([[1, 1], [1, 3], [5, 1], [6, 1]], 6));


// ===== Exercise 5 : Red table

let table = document.body.firstElementChild;
let rows = table.rows;

for (let i = 0; i < rows.length; i++) {
  rows[i].cells[i].style.backgroundColor = "red";
}
