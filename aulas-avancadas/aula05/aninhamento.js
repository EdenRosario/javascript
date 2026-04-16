var idade = 1
console.log(`A sua idadde ${idade}`)
if(idade < 16 ){
    console.log('Não pode votar')
    
}else if(idade >= 16 && idade < 18 || idade >= 67){
    console.log('O voto é opcional')

}else{
    console.log('O voto é obrigatorio')
}