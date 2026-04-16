var agora = new Date()
var hora = agora.getHours()
console.log(`São exatamente ${hora} horas`)
if(hora <=12){
console.log(`Bom dia, são exatamente ${hora} horas`)

}else if(hora > 12 && hora < 18){
    console.log(`Boa tarde, são exatamente ${hora} horas`)
}else{
    console.log(`Boa noite, sâo exatamente ${hora} horas`)
}