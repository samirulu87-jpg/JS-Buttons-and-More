let button = document.getElementById("click")
let count = 0;

function btnPressed(){
    count++;
    document.getElementById("clicks").innerText = count;

    let doubled = count * 3
    document.getElementById("clicksx2").innerText = doubled;
     document.querySelector("button").innerHTML = "CLICKED!";
};

document.addEventListener("DOMContentLoaded", function() {
  const blueSlider = document.getElementById("rangeBlue");
  const redSlider = document.getElementById("rangeRed");
  const greenSlider = document.getElementById("rangeGreen");

  function updateBackgroundColor() {
    const blue = blueSlider.value;
    const red = redSlider.value;  
    const green = greenSlider.value;
    const rgbColor = `RGB(${red}, ${green}, ${blue})`;

    document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    colorOutput.textContent = rgbColor;
  }

  redSlider.addEventListener("input", updateBackgroundColor);
  greenSlider.addEventListener("input", updateBackgroundColor);
  blueSlider.addEventListener("input", updateBackgroundColor);

  updateBackgroundColor();
});

