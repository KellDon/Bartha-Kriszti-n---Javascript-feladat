function convert() {

  var amount = document.getElementById("amount").value;
  var currency = document.getElementById("currency").value;

  fetch("https://hexarate.paikama.co/api/rates/latest/HUF?target=" + currency)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {

      var rate = data.data.mid;
      var result = amount * rate;

      document.getElementById("result").innerText =
        amount + " HUF = " + result.toFixed(2) + " " + currency;

    });

}