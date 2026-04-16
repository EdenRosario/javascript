class Pessoas {

    constructor(id, nome, idade, altura, peso) {
        this.id = id
        this.nome = nome
        this.idade = idade
        this.altura = altura
        this.peso = peso
        if (this.id === 1) {
            this.id = "UserADM"

        } else if (this.id === 2) {
            this.id = "UserComun"
        } else {
            this.id = "a definir"
        }
    }
    getid() {
        return `Grupo: ${this.id}`
    }
    getNome() {
        return `Nome: ${this.nome}`
    }
    getIdade() {
        return `Idade: ${this.idade}`
    }
    getAltura() {
        return `Altura: ${this.altura}`
    }
    getPeso() {
        return `Peso: ${this.peso}`
    }



    //Aleteração de informações
    setId(Alterar_id) {
        return this.id = Alterar_id
    }
    setNome(Alterar_nome) {
        return this.nome = Alterar_nome
    }
    setIdade(Alterar_idade) {
        return  this.idade = Alterar_idade
    }
    setAltura(Alterar_altura) {
        return this.altura = Alterar_altura
    }
    setPeso(Alterar_peso) {
        return this.peso = Alterar_peso
    }

    Alterar_atributos_conforme_as_posicoes(N_id, N_nome, N_idade, N_Altura, N_peso) {
        return [
            this.setId(N_id),
            this.setNome(N_nome),
            this.setIdade(N_idade),
            this.setAltura(N_Altura),
            this.setPeso(N_peso)
        ]
    }
    Cadastro() {
        return [
            this.getid(),
            this.getNome(),
            this.getIdade(),
            this.getAltura(),
            this.getPeso()
        ]
    }
}
let p1 = new Pessoas(1, "Eden Carlos", 21, 1.82, `${71}.Kg`)
let p2 = new Pessoas(2, "Junior Santos", 23, 1.80, `${75}.kg`)
let p3 = new Pessoas(3, "Larissa Santos", 19, 1.50, `${45}.kg`)

// console.log(p1.Cadastro()[0])
// console.log(p2.Cadastro()[0])
// console.log(p3.Cadastro()[0])
console.log(p2.Alterar_atributos_conforme_as_posicoes(1, "Eden Carlos", 21, 1.82, `${73}.KG`))
console.log(p3.Alterar_atributos_conforme_as_posicoes("Manu")[1])






