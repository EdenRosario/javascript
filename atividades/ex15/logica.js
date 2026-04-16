function procurar(){

    var data = new Date()
var ano = data.getFullYear()
var fano = document.querySelector('input#txtano')
var res = document.querySelector('div#res')
if(fano.value.length == 0 ||  fano.value > ano){
    window.alert('[ERRO] Verifique os dados e tente novamente!');
}else{
     var fsex = document.querySelectorAll('[name="radsex"]');
     var idade = ano - Number(fano.value)
     var genero =''
     var img = document.createElement('img')
     img.setAttribute('id', 'foto')
     if(fsex[0].checked){
        //HOMEN
        genero = 'Masculino'
        if(idade > 0 && idade <= 18){
            //JOVEM
            img.setAttribute('src', 'jovem-m.jpg')
        } else if(idade > 18 && idade < 45){
            //ADULTO    
            img.setAttribute('src', 'adulto-m.jpg')
        } else if(idade > 45 ){
            //IDOSO
            img.setAttribute('src', 'idoso-m.jpg')
        }
     }else if(fsex[1].checked){
        genero = 'Feminino'
        if(idade > 0 && idade <= 18){
            //JOVEM
            img.setAttribute('src', 'jovem-f.jpg')
        } else if(idade > 18 && idade < 45){
            //ADULTO    
            img.setAttribute('src', 'adulto-f.jpg')
        } else if(idade > 45 ){
            //IDOSO
            img.setAttribute('src', 'idoso-f.jpg')
        }
     }
     res.style.textAling = 'center'
     res.innerHTML = `Foi detectado ${genero} com idade ${idade}`
     res.appendChild(img)
     
}
}