var input = document.getElementById("inputBuscar");
var btn = document.getElementById("btnBuscar");
var contenedor = document.getElementById("contenedor");
var API_BASE = "https://images-api.nasa.gov/search";

btn.addEventListener("click", function () {
  var q = (input.value || "").trim();
  if (q === "") return;

  contenedor.innerHTML = "";

  var url = API_BASE + "?q=" + encodeURIComponent(q) + "&media_type=image";

  fetch(url)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var items = (data && data.collection && data.collection.items) ? data.collection.items : [];
      renderResultados(items);
    })
    .catch(function (err) {
      console.error("Error consultando la API:", err);
    });
});

function renderResultados(items) {

  var row = document.createElement("div");
  row.className = "row g-3";

  var max = items.length < 30 ? items.length : 30;

  for (var i = 0; i < max; i++) {
    var it = items[i];

    var d = (it.data && it.data[0]) ? it.data[0] : {};
    var l = (it.links && it.links[0]) ? it.links[0] : {};

    var title = d.title || "Sin título";
    var desc = d.description || "Sin descripción";
    var date = d.date_created || "";

    var img = l.href || "";

    var col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";

    var card = document.createElement("div");
    card.className = "card h-100";

    if (img) {
      var image = document.createElement("img");
      image.className = "card-img-top";
      image.src = img;
      image.alt = title;
      card.appendChild(image);
    }

    var body = document.createElement("div");
    body.className = "card-body";

    var h5 = document.createElement("h5");
    h5.className = "card-title";
    h5.textContent = title;

    var p = document.createElement("p");
    p.className = "card-text";
    p.textContent = desc;

    var small = document.createElement("small");
    small.className = "text-muted";
    small.textContent = date;

    body.appendChild(h5);
    body.appendChild(p);
    body.appendChild(small);

    card.appendChild(body);
    col.appendChild(card);
    row.appendChild(col);
  }

  contenedor.appendChild(row);

  if (items.length === 0) {
    var vacio = document.createElement("div");
    vacio.className = "alert alert-warning";
    vacio.textContent = "No se encontraron resultados para esa búsqueda.";
    contenedor.appendChild(vacio);
  }
}
