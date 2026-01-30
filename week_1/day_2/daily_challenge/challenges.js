// ===== Daily Challenge 1 : Planets

const planets = [
  { name: "Mercury", color: "gray", moons: 0 },
  { name: "Venus", color: "orange", moons: 0 },
  { name: "Earth", color: "blue", moons: 1 },
  { name: "Mars", color: "red", moons: 2 },
  { name: "Jupiter", color: "brown", moons: 79 },
  { name: "Saturn", color: "goldenrod", moons: 82 },
  { name: "Uranus", color: "lightblue", moons: 27 },
  { name: "Neptune", color: "darkblue", moons: 14 },
];

const section = document.querySelector(".listPlanets");

for (let i = 0; i < planets.length; i++) {
  const planetDiv = document.createElement("div");
  planetDiv.classList.add("planet");
  planetDiv.style.backgroundColor = planets[i].color;
  planetDiv.textContent = planets[i].name;

  for (let j = 0; j < planets[i].moons; j++) {
    const moonDiv = document.createElement("div");
    moonDiv.classList.add("moon");

    moonDiv.style.top = Math.random() * 80 + "px";
    moonDiv.style.left = Math.random() * 80 + "px";

    planetDiv.appendChild(moonDiv);
  }

  section.appendChild(planetDiv);
}


// ===== Daily Challenge 2s : Words in the stars

function frameWords() {
  let input = prompt("Enter words separated by commas");
  let words = input.split(",").map(word => word.trim());

  let maxLength = 0;

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > maxLength) {
      maxLength = words[i].length;
    }
  }

  let border = "*".repeat(maxLength + 4);
  console.log(border);

  for (let i = 0; i < words.length; i++) {
    let spaces = " ".repeat(maxLength - words[i].length);
    console.log("* " + words[i] + spaces + " *");
  }

  console.log(border);
}

frameWords();
