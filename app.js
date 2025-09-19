var ingredientes = ['mel','sal','água','mostarda'];


function capitalizar(ingredientes){
    var modificado = [];
    for (var i = 0; i < ingredientes.length; i++){
        var letraInicial = ingredientes[i].charAt(0).toUpperCase();
        var restoText = ingredientes[i].slice(1)
        var resultado = letraInicial+restoText;
        
        modificado[i] = resultado;
    }
    return modificado;
}
console.log(capitalizar(ingredientes));

/*var ordenado = modificado.sort(function(a,b){
    return a.localeCompare(b);
});

console.log(ordenado);*/