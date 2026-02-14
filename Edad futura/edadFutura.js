function edadFutura() {

    let edadTexto = prompt("Introduce tu edad actual:");
    let edadNumero = Number(edadTexto);
    let edadEnDiezAnios = edadNumero + 10;
    alert("En 10 años tendrás " + edadEnDiezAnios + " años");
}
edadFutura();