function limpar() {
    let n1 = window.document.querySelector('input#ini')
    let n2 = window.document.querySelector('input#fim')
    let n3 = window.document.querySelector('input#pas')
    var limp = document.querySelector('div#res')
    limp.innerHTML = '';
    n1.value = '';
    n2.value = '';
    n3.value = '';
}
function carregar() {
    var n1 = window.document.querySelector('input#ini')

    var n2 = window.document.querySelector('input#fim')

    var n3 = window.document.querySelector('input#pas')
    //Recebendo valores e convertendo para number
    var res = window.document.querySelector('div#res')
    //resposta da funcao
    clearTimeout
    if (n1.value.length == 0) {
        window.alert('[ERRO] digite um numero valido');
        //VALIDAÇÃO DE USUARIO
    } else if (n2.value.length == 0) {
        window.alert('[ERRO] digite um numero valido');
        //VALIDAÇÃO DE USUARIO
    } else if (n3.value.length == 0) {
        window.alert('[ERRO] considerando passo 1')
        //VALIDAÇÃO DE USUARIO E CONSIDERANDO PASSO 1

        var emojiP = '&#128099;'
        var emojiB = '&#128681;'
        var resultadoHTML = '<ul>'
        var ini = Number(n1.value)
        var fim = Number(n2.value)
        var pas = Number(n3.value)
        for (var i = ini; i <= fim; i += 1) {
            resultadoHTML += `<li> passo ${i} ${emojiP}</li> `
            
                
            
            
        }
        resultadoHTML += `FIM! ${emojiB} </ul>`;
        res.innerHTML = resultadoHTML;
    }
    else if (n1.value <= n2.value) {
        var ini = Number(n1.value)
        var fim = Number(n2.value)
        var pas = Number(n3.value)
        var emojiP = '&#128099;'
        var emojiB = '&#128681;'
        var resultadoHTML = '<ul>'
        for (var j = ini; j <= fim; j += pas) {
            resultadoHTML += `<li> passo ${j} ${emojiP}</li> `
        }
        resultadoHTML += `FIM! ${emojiB} </ul>`;
        res.innerHTML = resultadoHTML;

    } else if (n1.value >= n2.value) {
        var ini = Number(n1.value)
        var fim = Number(n2.value)
        var pas = Number(n3.value)
        var emojiP = '&#128099;'
        var emojiB = '&#128681;'
        var resultadoHTML = '<ul>'
        for (var c = ini; c >= fim; c -= pas) {
            resultadoHTML += `<li> passo ${c} ${emojiP}</li> `
        }
        resultadoHTML += `FIM! ${emojiB} </ul>`;
        res.innerHTML = resultadoHTML;
    }
}