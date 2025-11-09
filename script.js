const filterBtn = document.getElementById("filter-btn");
const filterList = document.getElementById("filter-list");
const categoryList = document.querySelector("#category-buttons ul");
const images = document.querySelectorAll("#gallery img");
const navCategories = document.getElementById("Categories");

// Create dropdown for top-right Categories
const topDropdown = document.createElement("ul");
topDropdown.id = "top-category-list";
topDropdown.classList.add("hidden");
topDropdown.style.position = "absolute";
topDropdown.style.right = "20px";
topDropdown.style.top = "60px";
topDropdown.style.listStyle = "none";
topDropdown.style.background = "white";
topDropdown.style.borderRadius = "8px";
topDropdown.style.padding = "5px";
topDropdown.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
topDropdown.style.zIndex = "9999";

["All", "Food", "Nature", "Pets"].forEach((cat) => {
  const li = document.createElement("li");
  li.textContent = cat;
  li.dataset.main = cat.toLowerCase();
  li.style.padding = "6px 12px";
  li.style.cursor = "pointer";
  li.addEventListener("mouseover", () => (li.style.background = "#eee"));
  li.addEventListener("mouseout", () => (li.style.background = "white"));
  topDropdown.appendChild(li);
});
document.body.appendChild(topDropdown);

// -------------------- Sub-filters --------------------
const filters = {
  food: ["All", "Starters", "Main Course", "Beverages"],
  nature: ["All", "Mountains", "Sunrise & Sunset", "Lakes & Rivers"],
  pets: ["All", "Dogs", "Cats", "Rabbits"],
};

let selectedMainCategory = null;

// -------------------- Helper: create All button --------------------
function ensureAllButtonExists() {
  if (categoryList.querySelector('li[data-main="all"]')) return;
  const li = document.createElement("li");
  li.dataset.main = "all";
  li.textContent = "All";
  categoryList.insertBefore(li, categoryList.firstElementChild);
}

// -------------------- Helper: set active visuals --------------------
function setActiveCategoryButton(main) {
  categoryList.querySelectorAll("li").forEach((li) => li.classList.remove("active"));
  const target = categoryList.querySelector(`li[data-main="${main}"]`);
  if (target) target.classList.add("active");
}

// -------------------- Show all images --------------------
function showAllImages() {
  images.forEach((img) => {
    img.classList.remove("hide");
    img.classList.add("show");
    img.style.animationDelay = "";
  });
}

// -------------------- Show images for main category instantly --------------------
function filterImagesInstant(main, sub = "all") {
  images.forEach((img) => {
    const mainMatch = img.classList.contains(main);
    const subMatch = sub === "all" || img.classList.contains(sub);
    if (mainMatch && subMatch) {
      img.classList.remove("hide");
      img.classList.add("show");
      img.style.animationDelay = "";
    } else {
      img.classList.add("hide");
      img.classList.remove("show");
    }
  });
}

// -------------------- Staggered animation for subcategories --------------------
function filterImagesWithStagger(main, sub = "all") {
  images.forEach((img) => {
    img.classList.add("hide");
    img.classList.remove("show");
    img.style.animationDelay = "";
  });

  let delay = 0;
  images.forEach((img) => {
    const mainMatch = img.classList.contains(main);
    const subMatch = sub === "all" || img.classList.contains(sub);
    if (mainMatch && subMatch) {
      setTimeout(() => {
        img.classList.remove("hide");
        img.classList.add("show");
      }, delay);
      delay += 150;
    }
  });
}

// -------------------- Update subcategory filter list --------------------
function updateFilterListFor(mainCategory) {
  filterList.innerHTML = "";
  const list = filters[mainCategory];
  if (!list) return;
  list.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    li.dataset.category = item.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-");
    filterList.appendChild(li);
  });
  filterList.classList.add("hidden");
}

// -------------------- Handle category click (shared logic) --------------------
function handleCategorySelection(main) {
  if (main === "all") {
    selectedMainCategory = "all";
    setActiveCategoryButton("all");
    showAllImages();
    filterList.classList.add("hidden");
    return;
  }

  selectedMainCategory = main;
  ensureAllButtonExists();
  setActiveCategoryButton(main);
  updateFilterListFor(main);
  filterImagesInstant(main, "all");
}

// -------------------- Bottom category buttons --------------------
categoryList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const main = li.dataset.main;
  handleCategorySelection(main);
});

// -------------------- Top-right Categories menu toggle --------------------
navCategories.addEventListener("click", () => {
  topDropdown.classList.toggle("hidden");
});

// -------------------- Top-right Categories selection --------------------
topDropdown.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const main = li.dataset.main;
  handleCategorySelection(main);
  topDropdown.classList.add("hidden");
});

// -------------------- Filter button (subcategories) --------------------
filterBtn.addEventListener("click", () => {
  if (!selectedMainCategory || selectedMainCategory === "all") {
    alert("Please select a category");
    return;
  }
  filterList.classList.toggle("hidden");
});

// -------------------- Subcategory filter --------------------
filterList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const sub = li.dataset.category;
  if (!sub) return;
  filterList.classList.add("hidden");

  if (!selectedMainCategory) {
    alert("Please select a category");
    return;
  }

  filterImagesWithStagger(selectedMainCategory, sub);
});
