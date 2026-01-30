// ===== Exercise 1 : Timer

// Part 1
// setTimeout(function () {
//   alert("Hello World");
// }, 2000);

// // Part 2
// setTimeout(function () {
//   const container = document.getElementById("container");
//   const p = document.createElement("p");
//   p.textContent = "Hello World";
//   container.appendChild(p);
// }, 2000);

// // Part 3
// const container = document.getElementById("container");
// const clearBtn = document.getElementById("clear");

// let intervalId = setInterval(function () {
//   const p = document.createElement("p");
//   p.textContent = "Hello World";
//   container.appendChild(p);

//   if (container.children.length === 5) {
//     clearInterval(intervalId);
//   }
// }, 2000);

// clearBtn.addEventListener("click", function () {
//   clearInterval(intervalId);
// });


// ===== Exercise 2 : Move the box

let animationId = null;

function myMove() {
  const box = document.getElementById("animate");
  const container = document.getElementById("container");

  let position = 0;
  clearInterval(animationId);

  animationId = setInterval(function () {
    if (position >= container.offsetWidth - box.offsetWidth) {
      clearInterval(animationId);
    } else {
      position++;
      box.style.left = position + "px";
    }
  }, 1);
}
