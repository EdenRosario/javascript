
const resultado__da_soma_dos_valores = (...valores)=>{

    const somando_valores = val =>{
        let res= 0
        for(i of val){
         res += i
        }
        //este aqui é o retorno da função somando_valores()
        return res
        
    }   
    //este aqui é retorno para quem chamar a função resultado__da_soma_dos_valores() 
   return somando_valores(valores)
   
}
  const resultado = resultado__da_soma_dos_valores(10,20,30,7,1,0,8,9,6,3,14,100)
  console.log(resultado)
