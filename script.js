var nota1 = parseInt(prompt("Digite sua primeira nota:"))
var nota2 = parseInt(prompt("Digite sua segunda nota:"))
var nota3 = parseInt(prompt("Digite sua terceira nota:"))
var somaNotas = nota1 + nota2 + nota3

if (somaNotas >= 7) {
    document.getElementById("text1").innerHTML = "APROVADO!"
} else if (somaNotas == 5) {
    document.getElementById("text1").innerHTML = "RECUPERAÇÃO"
} else {
    document.getElementById("text1").innerHTML = "REPROVADO"
}