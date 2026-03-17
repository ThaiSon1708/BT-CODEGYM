// modal chi tiết sản phẩm.
export function openModal(product) {
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalName").innerText = product.name;
  document.getElementById("modalPrice").innerText = Number(product.price).toLocaleString();
  document.getElementById("modalQuantity").innerText = product.quantity;
  document.getElementById("modalDescText").innerText = product.desc || "(Không có mô tả)";
  document.getElementById("productModal").style.display = "block";
}

export function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

export function setupModal() {
  window.onclick = function(e) {
    const modal = document.getElementById("productModal");
    if (e.target == modal) closeModal();
  };
}
