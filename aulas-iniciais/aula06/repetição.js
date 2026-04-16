
let somarV = 0

for(let j = 0; j < valores.length; j++){
    if( typeof valores[j] !== 'number' || isNaN(valores[j]) ){
      console.log("Nao é um numero")
      return;
    }else{
     somarV  = somarV  + valores[j]
    } 
     
  } 
  //somador = Number(somarV.value)
 console.log(typeof(somarV))
 console.log(somarV)