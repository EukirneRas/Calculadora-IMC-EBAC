function calcularIMC() {

    let peso = Number(document.getElementById("peso").value);

    let alturaCm = Number(document.getElementById("altura").value);

    if (peso <= 0 || alturaCm <= 0) {

        document.getElementById("resultado").innerHTML =
            "Digite valores válidos.";

        document.getElementById("classificacao").innerHTML = "";

        return;
    }
    
    let altura = alturaCm / 100;


    let imc = peso / (altura * altura);

    document.getElementById("resultado").innerHTML =
        "Seu IMC é: " + imc.toFixed(2);

    let classificacao = "";

    if (imc < 18.5) {

        classificacao = "Abaixo do peso";

    } else if (imc < 25) {

        classificacao = "Peso normal";

    } else if (imc < 30) {

        classificacao = "Sobrepeso";

    } else if (imc < 35) {

        classificacao = "Obesidade grau 1";

    } else if (imc < 40) {

        classificacao = "Obesidade grau 2";

    } else {

        classificacao = "Obesidade grau 3";
    }

    document.getElementById("classificacao").innerHTML =
        "Classificação: " + classificacao;
}