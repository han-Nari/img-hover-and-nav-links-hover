// let one = document.getElementById("submitForm");
// let two = document.getElementById("value");
// let input = document.getElementById("stepInput");

// one.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let inputValue = input.value.trim();

//   if (inputValue === "") {
//     let errorText = document.createElement("p");
//     errorText.textContent = "Error";
//     two.append(errorText);
//     return;
//   }

//   listText(inputValue);

//   input.value = "";
// });

// function listText(value) {
//   let p = document.createElement("p");
//   p.textContent = value;
//   two.append(p);
// }

const active = document.querySelectorAll("li a");

console.log(active);
active.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    active.forEach((item) => {
      item.classList.remove("active");
    });
    item.classList.add("active");
  });
});
