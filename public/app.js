// Brew & Bean front-end (DEMO TARGET)
$.getJSON("/api/menu", function (items) {
  items.forEach(function (m) {
    $("#menu-list").append('<div class="col-sm-4"><div class="card"><h3>' + m.name + "</h3><p>₹" + m.price + "</p></div></div>");
  });
});
// FIX: user input rendered as text, never HTML
$("#q").on("keyup", function () {
  $("#results").text("Results for " + $(this).val());
});
$("#order-form").on("submit", function (e) { e.preventDefault(); alert("Demo only — no order placed."); });
