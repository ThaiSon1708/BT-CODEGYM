//phụ trách hiển thị bảng sản phẩm.
export function escapeHtml(text) {
  if (!text) return "";
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function escapeHtmlAttr(text) {
  return escapeHtml(text).replaceAll('"', "&quot;");
}