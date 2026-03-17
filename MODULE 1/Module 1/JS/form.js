//thêm,sửa,xóa sản phẩm, reset form.
import { saveProducts } from "./storage.js";

export function setupForm(products, renderProducts, resetFormCb) {
  let editingId = null;

  function addOrUpdateProduct() {
    const name = document.getElementById("name").value.trim();
    const price = Number(document.getElementById("price").value);
    const quantity = Number(document.getElementById("quantity").value);
    const image = document.getElementById("image").value.trim();
    const desc = document.getElementById("desc").value.trim();

    if (!name || !image || isNaN(price) || isNaN(quantity)) {
      alert("Vui lòng nhập đầy đủ và hợp lệ!");
      return { products, editingId };
    }

    const product = { name, price, quantity, image, desc };

    if (editingId !== null) {
      products[editingId] = product;
      editingId = null;
    } else {
      products.push(product);
    }

    saveProducts(products);
    renderProducts(products, editProduct, deleteProduct);
    resetFormCb();
    return { products, editingId };
  }

  function editProduct(index) {
    const p = products[index];
    document.getElementById("name").value = p.name;
    document.getElementById("price").value = p.price;
    document.getElementById("quantity").value = p.quantity;
    document.getElementById("image").value = p.image;
    document.getElementById("desc").value = p.desc || "";
    editingId = index;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function deleteProduct(index) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      products.splice(index, 1);
      saveProducts(products);
      renderProducts(products, editProduct, deleteProduct);
    }
  }

  return { addOrUpdateProduct, editProduct, deleteProduct };
}
