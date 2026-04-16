let N1 = document.querySelector("#numero1")
let N2 = document.querySelector("#numero2")
const Resultado = document.querySelector("p#resultado")
const btn_adicao = document.querySelector("#btn_adicao")
const btn_subtracao = document.querySelector("#btn_subtracao")
const btn_multplicacao = document.querySelector("#btn_multplicacao")
const btn_divisao = document.querySelector("#btn_divisao")
const bnt_limpar = document.querySelector("#bnt_limpar")

//Funcao de adicionar    
const Adicao=(val)=>{
    let res = 0
    for( v of val){
        res+= parseFloat(v)
    }
    return res
}
//Funcao de subtrair
const Subtracao=(val)=>{
    let res = parseFloat(val[0]) - parseFloat(val[1])
    return res  
}
//Funcao de Multiplicar
const Multiplicacao=(val)=>{
    let res = 1
    for(v of val){
        res*= parseFloat(v)
    }
    return res
}
//Funcao de dividir
const Divisao=(val)=>{
    let res = parseFloat(val[0]) / parseFloat(val[1])
    return res    
}
//Funcao de limpar
const Limpar=()=>{
     Resultado.innerHTML = ''
     N1.value = ''
     N2.value = ''    
}
//conversor de valores
const Converter_valores=()=>{
    let Valores = [N1.value, N2.value]
    return Valores
}
//Funcao validar campos
const Validar_campos=()=>{
    if((N1.value.length == 0) || (N2.value.length == 0)){
       let res =  window.alert("[ERRO!!!] Preencha o campo!")
       return res
    }else{
        return true
    }
}

//vetor que armazenar as funcoes
const Operacoes = [Adicao, Subtracao, Multiplicacao, Divisao]

//Botao para adicionar
btn_adicao.addEventListener("click",()=>{
   Validar_campos()
   const C_valores = Converter_valores()
        let resp = Operacoes[0](C_valores)
    Resultado.innerHTML = `Resultado = ${resp}`    
})

//Botao para Subtrair
btn_subtracao.addEventListener("click",()=>{
    Validar_campos()
    const C_valores = Converter_valores()
    let resp = Operacoes[1](C_valores)
    Resultado.innerHTML = ` = ${resp}`
})

//Botao para multiplicar
 btn_multplicacao.addEventListener("click",()=>{
    Validar_campos()
    const C_valores = Converter_valores()
    let resp = Operacoes[2](C_valores)
    Resultado.innerHTML = ` = ${resp}`
 })

//Botao para dividir
btn_divisao.addEventListener("click", ()=>{
    Validar_campos()
    const C_valores = Converter_valores()
    let resp = Operacoes[3](C_valores)
    Resultado.innerHTML = `= ${resp}`
})

bnt_limpar.addEventListener("click",()=>{
 Limpar()
})




