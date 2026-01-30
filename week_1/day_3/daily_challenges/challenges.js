// ===== Daily Challenge 1 : Tell the story

const form = document.getElementById("libform");
const storySpan = document.getElementById("story");

const nounInput = document.getElementById("noun");
const adjectiveInput = document.getElementById("adjective");
const personInput = document.getElementById("person");
const verbInput = document.getElementById("verb");
const placeInput = document.getElementById("place");

const stories = [
  function (data) {
    return (
      "One day, " +
      data.person +
      " found a " +
      data.adjective +
      " " +
      data.noun +
      " and decided to " +
      data.verb +
      " in " +
      data.place +
      "."
    );
  },
  function (data) {
    return (
      data.person +
      " was very surprised when a " +
      data.adjective +
      " " +
      data.noun +
      " started to " +
      data.verb +
      " at " +
      data.place +
      "."
    );
  },
  function (data) {
    return (
      "In " +
      data.place +
      ", a " +
      data.adjective +
      " " +
      data.noun +
      " made " +
      data.person +
      " " +
      data.verb +
      " all day long."
    );
  },
];

let currentData = null;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const noun = nounInput.value.trim();
  const adjective = adjectiveInput.value.trim();
  const person = personInput.value.trim();
  const verb = verbInput.value.trim();
  const place = placeInput.value.trim();

  if (
    noun === "" ||
    adjective === "" ||
    person === "" ||
    verb === "" ||
    place === ""
  ) {
    return;
  }

  currentData = { noun, adjective, person, verb, place };
  generateStory();
});

function generateStory() {
  const randomIndex = Math.floor(Math.random() * stories.length);
  storySpan.textContent = stories[randomIndex](currentData);
}

// ===== Bonus : Shuffle button

const shuffleBtn = document.createElement("button");
shuffleBtn.textContent = "Shuffle Story";
shuffleBtn.type = "button";
form.appendChild(shuffleBtn);

shuffleBtn.addEventListener("click", function () {
  if (!currentData) return;
  generateStory();
});


// ===== Daily Challenge 2 : Letters

const input = document.createElement("input");
input.type = "text";
document.body.appendChild(input);

input.addEventListener("input", function () {
  input.value = input.value.replace(/[^a-zA-Z]/g, "");
});
