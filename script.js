const mensagem = `Oi  bochechão ❤️

so tava testando aqui ihih, eu te amo amor nesse frio só queria estar do seu lado. quem diria que aqules olhares da sala de aula iria se tornar planos de morar juntos. eu te amo amor 😍`;

let i = 0;

function abrirCarta() {
  const envelope = document.getElementById("envelope");
  envelope.classList.add("aberto");

  const texto = document.getElementById("texto");
  texto.innerHTML = "";
  i = 0;

  setTimeout(digitarTexto, 600);
}

function digitarTexto() {
  const texto = document.getElementById("texto");

  if (i < mensagem.length) {
    texto.innerHTML += mensagem.charAt(i);
    i++;
    setTimeout(digitarTexto, 50);
  }
}
