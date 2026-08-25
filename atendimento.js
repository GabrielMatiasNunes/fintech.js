const fila = ["Luiz", "Ana", "Roberta"];
console.log ("fila de clientes" + fila);



for(i = 0; i <fila.length; i++){
    console.log("atendendo" + (i + 1) +" cliente..." )
    console.log(fila[i])
    console.log("terminando atendmento...")
}

function atendeCliente(cliente){
    console.log("atendendo cliente:  "+ cliente);
    fila.shift();
}


function exibirFila() {
    if (fila.length == 0) {
        console.log("fila vazia");

    }else {
        console.log("fila atual "+ fila);
    }
}



while (fila.length > 0) {
    console.log('Atendendo o cliente: ' + fila[0]);
    fila.shift();
    exibirFila();
}
console.log("final da fila");
console.log("===================");
