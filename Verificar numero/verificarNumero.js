function verificarNumero () {
    let numero = prompt("Digite un numero: ")

    if (numero == 0)
        alert("El numero es Cero.")

    if (numero > 0)
        alert("El numero es Positivo.")

    if (numero < 0)
        alert("El numero es Negativo.")   
}
verificarNumero();