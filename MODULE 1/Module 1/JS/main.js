// file chính, import/call các hàm
import { loadProducts } from "./storage.js";
import { renderProducts } from "./render.js";
import { setupForm } from "./form.js";
import { setupModal, closeModal } from "./modal.js";

let products = loadProducts();

function resetForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("image").value = "";
  document.getElementById("desc").value = "";
}

const { addOrUpdateProduct, editProduct, deleteProduct } =
  setupForm(products, renderProducts, resetForm);

renderProducts(products, editProduct, deleteProduct);
setupModal();

// gán sự kiện nút lưu
document.querySelector("button").addEventListener("click", () => {
  ({ products } = addOrUpdateProduct());
});

// gán sự kiện modal close
document.querySelector(".close").addEventListener("click", closeModal);

// search
document.getElementById("searchBox").addEventListener("input", () => {
  const keyword = document.getElementById("searchBox").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  renderProducts(filtered, editProduct, deleteProduct);
});
