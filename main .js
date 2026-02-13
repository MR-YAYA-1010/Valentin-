// // const noBtn = document.getElementById("noBtn");
// // const buttons = document.querySelector(".buttons");

// // noBtn.addEventListener("click", () => {

// //   const area = buttons.getBoundingClientRect();
// //   const btn = noBtn.getBoundingClientRect();

// //   const maxX = area.width - btn.width;
// //   const maxY = area.height - btn.height;

// //   const randomX = Math.random() * maxX;
// //   const randomY = Math.random() * maxY;

// //   noBtn.style.left = randomX + "px";
// //   noBtn.style.top = randomY + "px";

// // });

// const btn = document.getElementById("runBtn");

// btn.addEventListener("click", () => {
//   const maxWidth = window.innerWidth - btn.offsetWidth;
//   const maxHeight = window.innerHeight - btn.offsetHeight;

//   const randomX = Math.random() * maxWidth;
//   const randomY = Math.random() * maxHeight;

//   btn.style.left = randomX + "px";
//   btn.style.top = randomY + "px";
// });


const btn = document.getElementById("runBtn");
const yesBtn = document.querySelector(".yes");

btn.addEventListener("click", () => {
  // Add this line to make it absolute ONLY after the first click
  btn.style.position = "absolute";

  const maxWidth = window.innerWidth - btn.offsetWidth;
  const maxHeight = window.innerHeight - btn.offsetHeight;

  const randomX = Math.random() * maxWidth;
  const randomY = Math.random() * maxHeight;

  btn.style.left = randomX + "px";
  btn.style.top = randomY + "px";
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});