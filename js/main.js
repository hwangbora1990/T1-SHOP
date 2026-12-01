const searchItems = ["유니폼", "프리오더", "베이직라인"];

const searchCount = document.querySelector("#searchCount");
const searchKeyword = document.querySelector("#searchKeyword");

let currentIndex = 0;

setInterval(() => {
  currentIndex = (currentIndex + 1) % searchItems.length;

  searchCount.textContent = currentIndex + 1;
  searchKeyword.textContent = searchItems[currentIndex];
}, 2500);

const languageBtn = document.querySelector(".language-btn");
const languageList = document.querySelector(".language-list");

languageBtn.addEventListener("click", () => {
  languageList.classList.toggle("active");
});
