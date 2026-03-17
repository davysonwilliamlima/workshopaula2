alert("Ola mundo");

const numeroAleatorio = parseInt(Math.random()* 10)+1;
let chute = prompt("Mini game número secreto!!!")
let tentativas = 10;
console.log(numeroAleatorio);

while (chute != numeroAleatorio) {
    if (chute === numeroAleatorio) {
        break;
        
    }
    if(chute > numeroAleatorio) {
        alert("O número que você digitou é maior que o número aleatorio,tente novamente")
        tentativas++;
    } else {
        alert("O número que você digitou é menor que o número aleatorio,tente novamente")
        tentativas++;
    }
}