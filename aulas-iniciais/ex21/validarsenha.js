function versenha() {

    let insenha = document.querySelector('input#inSenha')
    let res = document.querySelector('h3#resposta')
    var senha = insenha.value
    let erros = [];

    if (senha.length == 0 || senha.length < 8 || senha.length > 15) {

        window.alert('[ERRO!] espaço em branco ou a senha não possui no minimo 8 a 15 caracteres!')

    }
    if (senha.match(/[0-9]/g) == null) {
        erros.push("possuir numeros (no minimo, 1)")

    }
    if (!senha.match(/[a-z]/g)) {
        erros.push("possuir letras minúsculas (no mínimo, 1)");
        /* res.innerHTML = 'possuir letras minusculas (no minmo, 1)'  */

    }
    if (!senha.match(/[A-Z]/g) || senha.match(/[A-Z]/g).length < 2) {
        erros.push("possuir letras maisculas (no minimo, 2 )")
        /* res.innerHTML += 'possuir letras maisculas (no minimo, 2)'*/
    }
    if (!senha.match(/[\W|_|]/g)) {
        erros.push("possuir caracteres especiais(no minimo, 1)")
        /*res.innerHTML += 'possuir caracteres especias(no minimo, 1)'*/
        //res.innerHTML = 'possuir caracteres especiais'
    }
    if (erros.length > 0) {
    window.alert("[ERRO] " + erros.join(", "))
        
    } else {

        window.alert("Senha valida!")
       
    }
   senha.value = ''; 
}