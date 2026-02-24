//probably delete this and replace with the earlier stuff
let sales = [
  { salesperson: "James D. Halpert", client: "Shake Shack", reams: 100 },
  { salesperson: "Stanley Hudson", client: "Toast", reams: 400 },
  { salesperson: "Michael G. Scott", client: "Computer Science Department", reams: 1000 }
];

const LOGGING_SALESPERSON = "Alisha Chang";

let clients = [];
sales.forEach(s => {
  if (!clients.includes(s.client)) clients.push(s.client);
});

$(function () {

  $("#client").autocomplete({ source: clients });

  $("#submitBtn").click(submitSale);
  $("#reams").keypress(function (e) {
    if (e.which === 13) submitSale();
  });

  $("#trash").droppable({
    accept: ".saleRow",
    hoverClass: "trashHover",
    drop: function (event, ui) {
      let idx = ui.draggable.data("index");
      sales.splice(idx, 1);
      renderSales();
    }
  });

  renderSales();
});

function renderSales() {
  $("#salesList").empty();

  sales.forEach(function (sale, index) {

    let row = $(`
      <div class="row saleRow">
        <div class="col-4">${sale.salesperson}</div>
        <div class="col-4">${sale.client}</div>
        <div class="col-2">${sale.reams}</div>
        <div class="col-2">
          <button class="deleteBtn">Delete</button>
        </div>
      </div>
    `);

    row.data("index", index);

    row.find(".deleteBtn").click(function () {
      sales.splice(index, 1);
      renderSales();
    });

    row.draggable({
      helper: "clone",
      revert: "invalid",
      cursor: "move"
    });

    $("#salesList").append(row);
  });
}

function submitSale() {
  clearWarnings();

  let client = $("#client").val().trim();
  let reams = $("#reams").val().trim();

  if (client === "") {
    $("#clientWarn").text("Client required");
    $("#client").focus();
    return;
  }

  if (reams === "") {
    $("#reamsWarn").text("Reams required");
    $("#reams").focus();
    return;
  }

  if (isNaN(Number(reams))) {
    $("#reamsWarn").text("Must be a number");
    $("#reams").focus();
    return;
  }

  if (!clients.includes(client)) {
    clients.push(client);
    $("#client").autocomplete("option", "source", clients);
  }

  sales.unshift({
    salesperson: LOGGING_SALESPERSON,
    client: client,
    reams: Number(reams)
  });

  renderSales();

  $("#client").val("");
  $("#reams").val("");
  $("#client").focus();
}

function clearWarnings() {
  $("#clientWarn").text("");
  $("#reamsWarn").text("");
}
