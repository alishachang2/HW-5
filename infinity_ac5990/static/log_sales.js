$(document).ready(function () {

  const LOGGING_SALESPERSON = "Alisha Chang";

  $("#client").autocomplete({ source: clients });
  $("#submitBtn").click(processSubmit);
  $("#reams").keypress(function (e) {
    if (e.which === 13) processSubmit();
  });

  $("#trash").droppable({
    accept: ".saleRow",
    hoverClass: "trashHover",
    drop: function (event, ui) {
      let id = ui.draggable.data("id");
      delete_sale(id);
    }
  });

  display_sales_list(sales);

  function display_sales_list(sales) {
    $("#salesList").empty();
    sales.forEach(function (sale) {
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

      row.data("id", sale.id);

      row.find(".deleteBtn").click(function () {
        delete_sale(sale.id);
      });

      row.draggable({
        helper: "clone",
        revert: "invalid",
        cursor: "move"
      });

      $("#salesList").append(row);
    });
  }

  function save_sale(new_sale) {
    $.ajax({
      url: "/save_sale",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(new_sale),
      success: function (response) {
        sales = response.sales;
        clients = response.clients;
        $("#client").autocomplete("option", "source", clients);
        display_sales_list(sales);
      }
    });
  }

  function delete_sale(id) {
    $.ajax({
      url: "/delete_sale",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify({ id: id }),
      success: function (response) {
        sales = response.sales;
        display_sales_list(sales);
      }
    });
  }

  function processSubmit() {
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

    save_sale({
      salesperson: LOGGING_SALESPERSON,
      client: client,
      reams: Number(reams)
    });

    $("#client").val("");
    $("#reams").val("");
    $("#client").focus();
  }

  function clearWarnings() {
    $("#clientWarn").text("");
    $("#reamsWarn").text("");
  }

});