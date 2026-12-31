// 1. VERIFICA SE TEM HISTÓRICO SALVO ASSIM QUE A PÁGINA CARREGA
let pitagorasSalva = localStorage.getItem("ultimaOperacaoPitagoras");
if (pitagorasSalva) {
    document.getElementById("resultado").innerHTML = pitagorasSalva;
    document.querySelector('.container-resultado').style.display = 'block';
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}

let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}
// Força a interface a se ajustar ao modo padrão assim que abre a página
atualizarInterface();

// 2. FUNÇÃO PARA AJUSTAR A INTERFACE DE ACORDO COM O MODO SELECIONADO
function atualizarInterface() {
    let operacao = document.getElementById("operacao").value;
    let label1 = document.getElementById("label-numero1");
    let label2 = document.getElementById("label-numero2");
    let input1 = document.getElementById("numero1");
    let input2 = document.getElementById("numero2");
    // Ajusta os rótulos e placeholders conforme a operação selecionada
    switch (operacao) {
        case "hipotenusa":
            label1.innerText = "Cateto 1:";
            label2.innerText = "Cateto 2:";
            input1.placeholder = "valor do cateto 1";
            input2.placeholder = "valor do cateto 2";
            break;
        case "cateto":
            label1.innerText = "Hipotenusa:";
            label2.innerText = "Cateto conhecido:";
            input1.placeholder = "valor da hipotenusa";
            input2.placeholder = "valor do cateto conhecido";
            break;
    }
}

// 3. FUNÇÃO PARA CALCULAR O RESULTADO DE ACORDO COM A OPERAÇÃO SELECIONADA
function calcular() {
    // Obtém os valores dos inputs e do tipo de operação selecionada
    let operacao = document.getElementById("operacao").value;
    let valor1 = document.getElementById("numero1").value.trim();
    let valor2 = document.getElementById("numero2").value.trim();
    let resultado = document.getElementById("resultado");

    // Conferir se os campos estão vazios
    if (valor1 === "" || valor2 === "") {
        resultado.innerText = "Por favor, preencha ambos os campos ❌";
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('numero1').focus(); 
        return;
    }

    // Converte os valores para números para realizar os cálculos
    let num1 = Number(valor1);
    let num2 = Number(valor2);

    // Confere se os valores são numéricos
    if (isNaN(num1) || isNaN(num2)) {
        resultado.innerText = "Por favor, insira valores numéricos válidos ❌";
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } else {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828"; 
        } 
        
        document.querySelector('.container-resultado').style.display = 'block';
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        document.getElementById('numero1').focus(); 
        return;
    }

    // Conferir se os valores são positivos ou zero
    if (num1 <= 0 || num2 <= 0) {
        resultado.innerText = "Por favor, insira valores positivos ❌";
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } else {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828"; 
        } 
        
        document.querySelector('.container-resultado').style.display = 'block';
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        document.getElementById('numero1').focus(); 
        return;
    }

    // Limpa os estilos de erro para mostrar o resultado normalmente
    document.body.style.backgroundColor = "";
    resultado.style.color = "";

    // Realiza o cálculo de acordo com a operação selecionada
    switch (operacao) {
        case "hipotenusa":
            // A hipotenusa é calculada usando a fórmula: hipotenusa = √(cateto1² + cateto2²)
            let hipotenusa = Math.sqrt((num1 ** 2) + (num2 ** 2));
            // Arredonda para 2 casas decimais se for um numero com muitas casas
            let resultadoHipotenusa = parseFloat(hipotenusa.toFixed(2));
            resultado.innerHTML = `
                Cateto 1: <strong>${num1}</strong>
                Cateto 2: <strong>${num2}</strong>
                Fórmula: <strong>&radic;(${num1}<sup>2</sup> + ${num2}<sup>2</sup>)</strong>
                A hipotenusa é: <strong>${resultadoHipotenusa}</strong> ✅
            `;
            break;

        case "cateto":
            if (num1 <= num2) {
                resultado.innerText = "O cateto conhecido deve ser menor que a hipotenusa ❌";
                if (document.body.classList.contains("dark-mode")) {
                    document.body.style.backgroundColor = "#2d1a1a"; 
                    resultado.style.color = "#ff8a80"; 
                } else {
                    document.body.style.backgroundColor = "#ffebee"; 
                    resultado.style.color = "#c62828"; 
                }
                document.querySelector('.container-resultado').style.display = 'block';
                document.querySelector('.btn-limpar').style.display = 'inline-block';
                document.getElementById('numero1').focus(); 
                return;
            } 

            let cateto = Math.sqrt((num1 ** 2) - (num2 ** 2));
            let resultadoCateto = parseFloat(cateto.toFixed(2));
            resultado.innerHTML = `
                Hipotenusa: <strong>${num1}</strong>
                Cateto Conhecido: <strong>${num2}</strong>
                Fórmula: <strong>&radic;(${num1}<sup>2</sup> - ${num2}<sup>2</sup>)</strong>
                O outro cateto é: <strong>${resultadoCateto}</strong> ✅
            `;
            break;
    }

    // Salva o histórico da última operação bem-sucedida
    localStorage.setItem("ultimaOperacaoPitagoras", resultado.innerHTML);
    document.querySelector('.container-resultado').style.display = 'block';
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}

// 4. FUNÇÃO PARA LIMPAR
function limpar() {
    let resultado = document.getElementById("resultado");
    document.getElementById("numero1").value = "";
    document.getElementById("numero2").value = "";
    resultado.innerHTML = "";
    document.body.style.backgroundColor = "";
    resultado.style.color = "";
    localStorage.removeItem("ultimaOperacaoPitagoras");
    document.getElementById('numero1').focus();
    document.querySelector('.container-resultado').style.display = 'none';
    document.querySelector('.btn-limpar').style.display = 'none';
}

// 5. FUNÇÃO PARA TOGGLE DO MODO NOTURNO
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado"); 
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        }
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado"); 
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828"; 
        }
    }
}