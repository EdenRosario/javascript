/*const somar_valores = (...valores) => {
    let res = 0
    for(i of valores){
        res+=i
    }
    return res
}
console.log(somar_valores(5,9,6,3,4,8,10,5,7))*/
const Par_ou_Impar = (...valores)=>{
 let resultado = 0
 let resp = 0
 for(i of valores){
  resultado+=i
 }
 console.log(resultado)
 resp = (!(resultado % 2 ) ? 'Par': 'Impar')
 return resp
}

const resposta = Par_ou_Impar(2,5,6,5,10)
console.log(resposta)
