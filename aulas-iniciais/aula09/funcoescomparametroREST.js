function somar_valores(...valores){
let res = 0
for(pos of valores){
 res+= pos   
}
return res
}
let resultado = somar_valores(10,15,2,6,9,1,14,5)
console.log(resultado)