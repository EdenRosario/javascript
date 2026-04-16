class pessoa{
    constructor(nome){
        this.nome = nome
    }
}

let p1 = new pessoa("Eden")
let p2 = new pessoa("Bruno")
let p3 = new pessoa("Carlos")

let nomes = [p1,p2,p3]
nomes.forEach((el)=>{
    console.log(el)
})
