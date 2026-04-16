const caixa = document.querySelector("#Resposta")

let carros = ["Ford", "Voyage", "Gol", "Celta"]

let ul = `<ul>${carros.map(el =>`<li>${el}</li>`).Join(' ')}</ul>`;

console.log(carros)