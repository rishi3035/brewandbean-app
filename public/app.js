// Brew & Bean front-end (DEMO TARGET)
$.getJSON("/api/menu", function (items) {
  items.forEach(function (m) {
    $("#menu-list").append('<div class="col-sm-4"><div class="card"><h3>' + m.name + "</h3><p>₹" + m.price + "</p></div></div>");
  });
});
// WEAKNESS: user input written as raw HTML with jQuery 1.12.4
$("#q").on("keyup", function () {
  $("#results").html("Results for <b>" + $(this).val() + "</b>");
});
$("#order-form").on("submit", function (e) { e.preventDefault(); alert("Demo only — no order placed."); });
//# sourceMappingURL=app.js.map
