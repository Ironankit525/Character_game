let h1 = document.querySelector("h1");
h1.addEventListener("click", function () {
  h1.style.color = "lightgreen";
});

let ap = document.querySelector("input");
ap.addEventListener("input", function (a) {
  if (a.data !==null) {
    console.log(a.data);
  }
});
let device=document.querySelector("h1");
let select=document.addEventListener("change",function(a){
  console.log(a.target.value);
 device.textContent=a.target.value+" phone selected";
})