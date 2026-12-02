const searchItems = ["유니폼", "프리오더", "베이직라인"];

const searchCount = document.querySelector("#searchCount");
const searchKeyword = document.querySelector("#searchKeyword");

let currentIndex = 0;

setInterval(() => {
  currentIndex = (currentIndex + 1) % searchItems.length;

  searchCount.textContent = currentIndex + 1;
  searchKeyword.textContent = searchItems[currentIndex];
}, 2500);

const language = document.querySelector(".language");
const languageList = document.querySelector(".language-list");

language.addEventListener("mouseenter", () => {
  languageList.classList.add("active");
});

language.addEventListener("mouseleave", () => {
  languageList.classList.remove("active");
});

const header = document.querySelector(".header-inner");

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
