var p1 = document.querySelector('input#lado1')
var p2 = document.querySelector('input#lado2')
var p3 = document.querySelector('input#lado3')
var res = document.querySelector('div#res')
var imagen = document.createElement('img')
imagen.setAttribute('id', 'foto')   
/*-------------------------------------------------*/
function limpar_campo() {

    p1.value = ''
    p2.value = ''
    p3.value = ''
   res.innerHTML = ''
   document.querySelector('p#msg').textContent = ''
  
}

function calcular_triangulo() {
    let L1 = Number(p1.value)
    let L2 = Number(p2.value)
    let L3 = Number(p3.value)
   


    if ((p1.value.length == 0) || (p2.value.length == 0) || (p3.value.length == 0)) {
        window.alert('[ERRO!] preencha o campo abaixo')
    }
    else {
        calcular(L1, L2, L3, imagen)
    }
}

const calcular = (v1, v2, v3,) => {

    if ((v1 == v2) && (v2 == v3)) {
        //Verifica se o triangulo é equilatero
        document.querySelector('p#msg').textContent = "O triangulo é equilatero"
        imagen.setAttribute('src', 'img/triangulo_equilatero.webp')


    } else if ((v1 !== v2) && (v2 !== v3) && (v1 !== v3)) {
        //verifica se o triangulo é escaleno
        document.querySelector('p#msg').textContent = "O triangulo é escaleno"
        imagen.setAttribute('src', 'img/triangulo_escaleno.png')
    }
    else {
       //Se nenhuma das condições acima forem chamadas, ele retorna como triangulo isoceles 
       document.querySelector('p#msg').textContent = "O triangulo é isoceles "
       imagen.setAttribute('src', 'img/triangulo_isoceles.webp') 
    }
    //Formatação da imagem
       imagen.style.textAlign = 'center'
    //Adiciona a tag <img> dentro da <div id = "res">  
       res.appendChild(imagen)
}





