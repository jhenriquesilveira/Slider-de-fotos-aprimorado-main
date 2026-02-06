const btnNext = document.querySelector(".next");
const btnBack = document.querySelector(".back");

const container = document.querySelector(".container");
const list = document.querySelector(".container .list"); //pega imagens grandes
const thumb = document.querySelector(".container .thumb"); //pega imagens pequenas

btnNext.addEventListener("click", () => moveItensOnClick("next"));
btnBack.addEventListener("click", () => moveItensOnClick("back"));

function moveItensOnClick(type) {
  const listItens = document.querySelectorAll(".list .list-item");
  const thumbItens = document.querySelectorAll(".thumb .thumb-item");

  if (type === "next") {
    //Slider
    list.appendChild(listItens[0]);
    thumb.appendChild(thumbItens[0]);
    container.classList.add("next");
  } else {
    list.prepend(listItens[listItens.length - 1]);
    thumb.prepend(thumbItens[thumbItens.length - 1]);
    container.classList.add("back");
  }

  setTimeout(() => {
    container.classList.remove("next");
    container.classList.remove("back");
  }, 3000);
}
