//phụ trách hiển thị bảng sản phẩm.
import { escapeHtml, escapeHtmlAttr } from "./utils.js";
import { openModal } from "./modal.js";

export function renderProducts(products, editProduct, deleteProduct) {
  const tbody = document.querySelector("#productTable tbody");
  tbody.innerHTML = "";
  products.forEach((p, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${escapeHtml(p.name)}</td>
      <td>${Number(p.price).toLocaleString()}₫</td>
      <td>${Number(p.quantity)}</td>
      <td><img src="${escapeHtmlAttr(p.image)}" alt="${escapeHtmlAttr(p.name)}"></td>
      <td>
        <button class="btn btn-edit">Sửa</button>
        <button class="btn btn-delete">Xóa</button>
      </td>
    `;

    // gán sự kiện
    tr.querySelector(".btn-edit").addEventListener("click", (e) => {
      e.stopPropagation();
      editProduct(index);
    });
    tr.querySelector(".btn-delete").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteProduct(index);
    });

    tr.addEventListener("click", () => openModal(p));
    tbody.appendChild(tr);
  });
}