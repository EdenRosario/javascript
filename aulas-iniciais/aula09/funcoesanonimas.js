/*const soma = function(...valores){
let res = 0
for(pos of valores){
    res+=pos

}
return pos
}
let resp = soma(5,6,7,2,10,11,12,17,20)
console.log(resp)*/

//funcoes anonimas
const multiplicador = new Function('v1','v2','v3', 'return v1 * v2 * v3')
let resultado = multiplicador(1,1, 6)
console.log(resultado)