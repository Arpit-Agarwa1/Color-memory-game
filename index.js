let boxes = document.querySelectorAll(".box");

for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", boxColor);
}

let acceptedOption = "0123456789abcdef";

let color = [];

for (let i = 0; i < 6; i++) {
  let colorCode = "#";
  for (let i = 0; i < 6; i++) {
    let randomNumber = Math.floor(Math.random() * acceptedOption.length);
    colorCode = colorCode + acceptedOption[randomNumber];
  }

  color.push(colorCode);
  color.push(colorCode);
}
let numberForIndex = [];

function boxColor() {
  randomNum();
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = color[numberForIndex[i]];
  }
}

// let arr = [];

// function randomNum() {
//     for (let i = 0; i < boxes.length; i++) {
//         arr.push(i);
//     }
//     for (let i = 0; i < arr.length; i++) {
//         let shuffel = Math.floor(Math.random() * arr.length);
//     }
// }

function randomNum() {
  for (let i = 0; i < boxes.length; i++) {
    let shuffle = Math.floor(Math.random() * boxes.length);

    if (!numberForIndex.includes(shuffle)) {
      numberForIndex.push(shuffle);
    } else {
      i--;
    }
  }
  console.log(numberForIndex);
}
