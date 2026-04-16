let num = document.querySelector('input#numero')
let lista = document.querySelector('select#flista')
let res = document.querySelector('div#res')
let valores = [];
/*||*/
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
        num.focus()
        // condição para saber se o valor já existe no vetor  
    } else {
        //condição para confirmar se o valor esta incluido no vetor e se não ele adiciona se nao ou ele dispara um [ERRO]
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
            res.innerHTML = '';
        }
        //aqui ele limpar o meu campo input
        let num = document.querySelector('input#numero')
        num.value = '';
        num.focus()
    }
}

function finalizar() {

    //verifiquei se estava sendo sendo armazenado valores ao meu vetor
    if (!valores || valores.length === 0) {
        res.innerHTML = 'Nenhum valor cadastrado'
        return;

    } else {
        //minha variavel recebeu a largura do vetor
        let totN = valores.length

        res.innerHTML = `O total de valores cadastrados é ${totN} </br> `
    }

    let somarV = 0

    for (let j = 0; j < valores.length; j++) {
        if (typeof valores[j] !== 'number' || isNaN(valores[j])) {
            res.innerHTML = 'nao é um numero'
            return;
        } else {
            somarV = somarV + valores[j]
        }

    }
    //somador = Number(somarV.value)
    res.innerHTML += `A soma dos valores é ${somarV} </br>  `

let menorV = Infinity
    for (let i = 0; i < valores.length; i++) {

        if (menorV > valores[i]) {
            menorV = valores[i]
        }
   
}
res.innerHTML += `O menor valor digitado foi ${menorV} <br>`

//Calcular media dos valores digitados

let mediaV = somarV / valores.length
res.innerHTML += `A media dos valores é ${mediaV} <br>`

let maiorV = 0
for (let i = 0; i < valores.length; i++){
 if(maiorV < valores[i]){
 maiorV = valores[i]
 }
}
res.innerHTML += `O maior valor digitado é ${maiorV}`


}
