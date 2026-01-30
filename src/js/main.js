import Alert from './alert.js';
import ExternalServices from './ExternalServices.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter } from './utils.mjs';

async function initPage() {
  // 1. Wait for the header and footer to load first
  await loadHeaderFooter({
    header: '/partials/header.html',
    footer: '/partials/footer.html',
  });

  // 2. Now that the DOM is fully structured, init the alerts
  const alerts = new Alert();
  alerts.init();

  // 3. Init the product list only on pages that have .product-list (e.g. product listing page)
  const element = document.querySelector('.product-list');
  if (element) {
    const dataSource = new ExternalServices();
    const productList = new ProductList('tents', dataSource, element);
    productList.init();
  }
}

initPage();
