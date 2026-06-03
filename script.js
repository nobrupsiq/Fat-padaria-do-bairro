// Boas vindas
function boasVindas() {
  alert("Bem-vindo ao nosso sistema de delivery!");
}

// Calcular subtotal
const calcularSubtotal = (preco, quantidade) => {
  return preco * quantidade;
};

// Calculo de desconto
const calcularDesconto = (valor, percentual) => {
  return valor * (percentual / 100);
};

// Calcular distancia
const calcularTaxaEntrega = (distancia) => {
  if (distancia <= 5) {
    return 5.0;
  } else if (distancia <= 10) {
    return 8.0;
  } else {
    return 12.0;
  }
};

function calcularValorTotal(subtotal, desconto, taxaEntrega) {
  return subtotal - desconto + taxaEntrega;
}

function calcularPedido() {
  const preco = parseFloat(document.getElementById("preco").value);
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const distancia = parseFloat(document.getElementById("distancia").value);
  const percentual = parseFloat(document.getElementById("desconto").value);

  const subtotal = calcularSubtotal(preco, quantidade);
  const desconto = calcularDesconto(subtotal, null);
  const taxaEntrega = calcularTaxaEntrega(distancia);
  const total = calcularValorTotal(subtotal, desconto, taxaEntrega);

  const resultado = (document.getElementById("resultado").innerHTML = `
    <p>Subtotal: R$ ${subtotal.toFixed(2)}</p>
    <p>Desconto: -R$ ${desconto.toFixed(2)}
    <p>Taxa de entrega: R$ ${taxaEntrega.toFixed(2)}<p/>

    <p>Total: ${total}</p>
  `);
}
