
function carregar() {
    let num = window.document.querySelector('input#numero')
    let res = window.document.querySelector('div#res')
    if (num.value.length == 0) {
        window.alert('Por favor digite um número!')

    } else {
        let n = Number(num.value)
        var c = 1
        var resultadoHTML = '<ul>';
        while (c <= 10) {
            r = n * c;
            resultadoHTML += `<li> ${n} X ${c} = ${n * c}</li>`;
            c++;
        }
        resultadoHTML += `</ul>`;

    }
    res.innerHTML = resultadoHTML;
}