const converterInt = (...elementos) =>{
    return parseInt(elementos)
}
const dobrarNum = (elementos)=>elementos*2

let numeros = ['9', '6', '3', '2', '4'].map(converterInt)
 numeros = ['9', '6', '3', '2', '4'].map(dobrarNum)
console.log(numeros)
