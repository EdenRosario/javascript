
let entrada_atual = '';
let operacao_atual = '';
let entrada_anterior = ''
let variavel_de_suporte = ''

//funcao para limpar display
function limpar_display(){
  entrada_anterior = ''
  entrada_atual = ''
  operacao_atual = ''
  
  document.querySelector("input#display").value = ''

}
//funcao para adicionar valores ao display
function bnt(valor){
   entrada_atual += valor

   document.querySelector("input#display").value = entrada_atual
 }


//funcao para adicionar operador   
function click_operador(operador){
   if(entrada_atual === ''){
      return ;
   }

   if(operacao_atual !== ''){
      resultado_do_calculo();
   }
   operacao_atual = operador
   entrada_anterior = entrada_atual
   entrada_atual = '';
   document.querySelector("input#display").value = operacao_atual

}
//funcao para calcular o resultado
function resultado_do_calculo(){
   if(entrada_anterior === '' || entrada_atual ===''){
      return;
   }

   let resultado = '';
   let anterior = parseFloat(entrada_anterior)
   let atual = parseFloat(entrada_atual)
   
   switch(operacao_atual){
      case '+':
         resultado = anterior + atual
         break;
      case '-':
         resultado = anterior - atual
         break;
      case '*':
         resultado = anterior *  atual
         break
      case '/':
         if(atual === 0){
            window.alert('Não é possivel dividir por Zero')
            return;
         }else{
            resultado = anterior / atual
            
            break;
           
         }
         default:
         return;
   }
   
   entrada_atual = resultado.toString()
   entrada_anterior = '';
   operacao_atual = '';
   document.querySelector("input#display").value = entrada_atual;
}



