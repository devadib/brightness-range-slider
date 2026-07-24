const rangeInput = document.querySelector("input");
const container = document.querySelector(".container");

rangeInput.addEventListener("change", () => {
  let valueOfBrightness = rangeInput.value;

  container.style.filter = `brightness(${valueOfBrightness}%)`;
});
