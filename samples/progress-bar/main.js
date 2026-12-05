
const progress = document.querySelector("#progress");
const input = document.querySelector("input[type='range']");

input.addEventListener("input", e =>{

  const range = e.target.value;
  progress.className=("p-"+range);
  progress.textContent= (range+"%");
})
