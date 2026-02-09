const selected = document.querySelector(".select-selected");
const itemsContainer = document.querySelector(".select-items");
const searchInput = document.querySelector(".search-input");
const options = itemsContainer.querySelectorAll("div[data-value]");

// Toggle dropdown
selected.addEventListener("click", () => {
  itemsContainer.classList.toggle("select-hide");
  selected.classList.toggle("active");
  searchInput.value = "";
  filterOptions("");
});

// Option selection
options.forEach((option) => {
  option.addEventListener("click", () => {
    selected.textContent = option.textContent;
    itemsContainer.classList.add("select-hide");
    selected.classList.remove("active");
  });
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-select")) {
    itemsContainer.classList.add("select-hide");
    selected.classList.remove("active");
  }
});

// Search/filter functionality
searchInput.addEventListener("input", () => {
  filterOptions(searchInput.value);
});

function filterOptions(query) {
  options.forEach((option) => {
    if (option.textContent.toLowerCase().includes(query.toLowerCase())) {
      option.style.display = "block";
    } else {
      option.style.display = "none";
    }
  });
}
