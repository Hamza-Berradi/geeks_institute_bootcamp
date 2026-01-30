// ===== Exercise 1

let randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("Random number:", randomNumber);

for (let i = 0; i <= randomNumber; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// ===== Exercise 2

function capitalize(str) {
  let evenCaps = "";
  let oddCaps = "";

  for (let i = 0; i < str.length; i++) {
    if (i % 2 === 0) {
      evenCaps += str[i].toUpperCase();
      oddCaps += str[i];
    } else {
      evenCaps += str[i];
      oddCaps += str[i].toUpperCase();
    }
  }

  return [evenCaps, oddCaps];
}

console.log(capitalize("abcdef"));


// ===== Exercise 3

function isPalindrome(str) {
  let clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversed = "";

  for (let i = clean.length - 1; i >= 0; i--) {
    reversed += clean[i];
  }

  return clean === reversed;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("This dinner is not that bad"));


// ===== Exercise 4

function biggestNumberInArray(arrayNumber) {
  let max = null;

  for (let i = 0; i < arrayNumber.length; i++) {
    if (typeof arrayNumber[i] === "number") {
      if (max === null || arrayNumber[i] > max) {
        max = arrayNumber[i];
      }
    }
  }

  return max === null ? 0 : max;
}

console.log(biggestNumberInArray([-1, 0, 3, 100, 99, 2, 99]));
console.log(biggestNumberInArray(["a", 3, 4, 2]));
console.log(biggestNumberInArray([]));


// ===== Exercise 5

function uniqueElements(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log(uniqueElements([1, 2, 3, 3, 3, 3, 4, 5]));


// ===== Exercise 6

function createCalendar(year, month) {
  const container = document.getElementById("calendar") || document.body;

  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";

  const days = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  for (let i = 0; i < days.length; i++) {
    const th = document.createElement("th");
    th.textContent = days[i];
    th.style.border = "1px solid black";
    th.style.padding = "6px";
    headRow.appendChild(th);
  }

  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  table.appendChild(tbody);

  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0).getDate();

  let startIndex = (firstDay.getDay() + 6) % 7;

  let date = 1;
  for (let week = 0; week < 6; week++) {
    const tr = document.createElement("tr");

    for (let day = 0; day < 7; day++) {
      const td = document.createElement("td");
      td.style.border = "1px solid black";
      td.style.padding = "6px";
      td.style.textAlign = "center";

      if (week === 0 && day < startIndex) {
        td.textContent = ".";
      } else if (date > lastDay) {
        td.textContent = ".";
      } else {
        td.textContent = date;
        date++;
      }

      tr.appendChild(td);
    }

    tbody.appendChild(tr);

    if (date > lastDay) break;
  }

  container.appendChild(table);
}

createCalendar(2012, 9);
