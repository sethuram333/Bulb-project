const bulbImg = document.getElementById("bulbImg");

const paraElement = document.getElementById("para");

const btnOff = document.getElementById("btnOff");

const btnOn = document.getElementById("btnOn");

const background = document.getElementById('container')



btnOff.addEventListener("click", () => {
  paraElement.textContent = "Switched Off";
  bulbImg.src = "https://ik.imagekit.io/sy9qynug0/demo/bulb1.jpg"
  background.style.backgroundColor = "black"

});

btnOn.addEventListener("click", () => {
  paraElement.textContent = "Switched On";
  bulbImg.src = "https://ik.imagekit.io/sy9qynug0/demo/bulb.jpg"
  background.style.backgroundColor = "white"

});
