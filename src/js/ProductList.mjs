import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product) {
  // Handle both API response structure (Images.PrimaryMedium) and local JSON structure (Image)
  const imageUrl = product.Images?.PrimaryMedium || product.Image;
  const brandName = typeof product.Brand === 'string' ? product.Brand : product.Brand.Name;

  return `
    <li class="product-card">
      <a href="/product_pages/?product=${product.Id}">
        <img src="${imageUrl}" alt="${product.Name}">
        <h3>${brandName}</h3>
        <p>${product.NameWithoutBrand}</p>
        <p class="product-card__price">$${product.FinalPrice}</p>
      </a>
    </li>
    `;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    try {
      const list = await this.dataSource.getData(this.category);
      this.renderList(list);

      const titleElement = document.querySelector(".title");
      if (titleElement) {
        titleElement.textContent = this.category;
      }
    } catch (error) {
      console.error("Failed to load product list:", error);
      if (this.listElement) {
        this.listElement.innerHTML = `<div class="error-message"><p>Unable to load products: ${error.message}</p></div>`;
      }
    }
  }


  renderList(list) {
    if (!list || list.length === 0) {
      this.listElement.innerHTML = '<li class="product-list__empty"><p>No products in this category yet. Check back soon!</p></li>';
      return;
    }
    renderListWithTemplate(productCardTemplate, this.listElement, list);
  }

}