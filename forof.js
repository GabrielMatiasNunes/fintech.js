const clientes = ["Samuel", "Joana"];
for(item of clientes){
    console.log("Cliente:   " + item);
}

clientes.push("Matheus");
console.log("adicionando cliente...")
for(item of clientes){
    console.log("Cliente:   " + item);
}