function calcularPromedio () {
    let primeraNota = Number(prompt("Digite la primera nota: "))
    let segundaNota = Number(prompt("Digite la segunda nota: "))
    let terceraNota = Number(prompt("Digite la tercera nota: "))
    let promedio = (primeraNota + segundaNota + terceraNota) / 3
    alert(promedio)
}
calcularPromedio();