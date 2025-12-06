const btn = document.getElementById("btn");
const body = document.body;
btn.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
    btn.innerText = "Light Mode";
    btn.style.color = "white";
  } else {
    body.classList.remove("dark");
    body.classList.add("light");
    btn.innerText = "Dark Mode";
    btn.style.color = "black";
  }
});
