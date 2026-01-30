import ExternalServices from "./ExternalServices.mjs";
import ProductList from "./ProductList.mjs";
import { loadHeaderFooter, getParam } from "./utils.mjs";

async function initProductListing() {
  await loadHeaderFooter({
    header: "../partials/header.html",
    footer: "../partials/footer.html",
  });

  const category = getParam("category") || "tents";

  // Capitalize and format the category name for display
  const categoryDisplay = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Update the page title (span has class "title" in product_listing/index.html)
  const titleElement = document.querySelector(".title");
  if (titleElement) {
    titleElement.textContent = categoryDisplay;
  }

  const dataSource = new ExternalServices();
  const listElement = document.querySelector(".product-list");

  if (listElement) {
    const myList = new ProductList(category, dataSource, listElement);
    myList.init();
  }
}

initProductListing();
