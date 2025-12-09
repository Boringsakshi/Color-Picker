const color = document.querySelector("#color");
const value = document.querySelector("#value");

color.addEventListener("input", () => {
    value.innerText = color.value;         // show selected color
    navigator.clipboard.writeText(color.value); // copy to clipboard
});
