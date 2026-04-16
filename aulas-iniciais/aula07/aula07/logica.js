let num = document.querySelector('input#numero')
let lista = document.querySelector('select#flista')
let res = document.querySelector('div#res')
let valores = [];

//Função de comparação e validação de numeros

function validar(l, x) {
    for (let i = 0; i < l.length; i++) {

        if (l[i] === x) {
            return true
        } else {
            return false
        }
    }
}
/*Função para adicinora valores */
function adicionar() {
    let n = Number(num.value)
    if (n < 1 || n > 100) {
        window.alert('[ERRO!!!] Valor invaliddo!!')
        //condição de tamanho do valor
    } else if (validar(valores, n)) {
        window.alert('[ERRO!!!]valor já encontrado!!')
        num.value = '';
        // condição para saber se o valor já existe no vetor  
    } else {
        //condição para confirmar se o valor esta incluido no vetor e se não ele adiciona se nao ele dispara um [ERRO]
        if (!valores.includes(n)) {
            valores.push(n)
        } else {
            window.alert('[ERRO!!!]valor já encontrado!!')
        }
        lista.innerHTML = '';
        //aqui ele cria a lista conforme o tamanho do vetor e mostra ele na tela
        for (let i = 0; i < valores.length; i++) {
            let item = document.createElement('option')

            item.text = `${valores[i]}`
            lista.appendChild(item)
        }
        //aqui ele limpar o meu campo input
        let num = document.querySelector('input#numero')
        num.value = '';
    }
}

function finalizar(){
    let tot = '';
    let totN = Number(tot.value)
    for(let i = 0; i < valores.length; i++ ){
       totN = totN + 1 
    }
    res.innerHTML = `O total de valores cadastrados é ${totN} `
    
}