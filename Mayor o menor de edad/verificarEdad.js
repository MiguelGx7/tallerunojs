function verificarEdad () {
    let edad = prompt("Digite su edad: ")

    if (edad >= 18)
        alert("Eres Mayor de edad.")
    
    if (edad < 18)
        alert("Eres Menor de edad.")

}
verificarEdad();