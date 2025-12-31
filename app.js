alert('Boas vindas ao jogo do número secreto');
let numeroMaximo =1;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

// enquanto chute não for igual ao n.s.
while (chute != numeroSecreto) {
        chute = prompt (`Escolha um número entre 1 e ${numeroMaximo} `);
        // Se chute for igual ao número secreto
        if (chute == numeroSecreto) {
                break;
        } else {
                if(chute==numeroSecreto) {
                  mostrarResultado(numeroSecreto, tentativas);
                  break;      
                }
                if (chute > numeroSecreto) {
                        alert (`O número secreto é menor que ${chute}`);
                } else {
                        alert(`O número secreto é maior que ${chute}`); 
                }
                // tentativas = tentativas +1;
                tentativas++
        }
}

function mostrarResultado(numeroSecreto,tentativas){
        const resultadoE1 = 
document.getElementById("resultado");
        const tentativasE1 =
document.getElementById("tentativas");

resultadoE1.innerHTML = `voce descobriu o número secreto!<span class="container_texto-azul"> ${numeroSecreto}</span>`;
tentativasE1.textContent = `Com $ {tentativas} tentativa${tentativas > 1 ? "s" : ""}`;
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`isso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}. `);
//if (tentativas > 1) {
 //       alert(`isso ai! Você descobriu o nùmero secreto ${numeroSecreto} com ${tentativas} tentativa.`); 

//} else {
     //  alert(`isso ai! Você descobriu o nùmero secreto ${numeroSecreto} com ${tentativas} tentativas.`);
// }