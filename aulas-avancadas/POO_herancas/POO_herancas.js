class Carro_Padrão{
    constructor(nome,portas){
        this.nome = nome
        this.portas = portas
        this.ligar = undefined
        this.vel = 0
        this.cor = undefined
            
    }
    Ligar_Desligar=function(){
        this.ligar=true
    }
    Desligar=function(){
        this.ligar = false
        
    }
    setCor=function(cor){
        this.cor = cor
    }
}

class Carro_Militar extends Carro_Padrão{
    constructor(nome, portas, blindagem, municao){
        super(nome,portas)
        this.blindagem = blindagem
        this.municao = municao
        this.PTB = `KG:${2000.00}`
        this.setCor("Verde")
    }
    Atirar=function(){
        if(this.municao>0){
           
        }
    }
}
const c1 = new Carro_Padrão("Passeio", 6)
const c2 =new Carro_Militar("Comboio", 3, 100, 50)
c2.Atirar()
c2.Atirar()
c2.Atirar()
c1.setCor("Vermelho")
console.log(`Nome:${c1.nome}`)
console.log(`Portas: ${c1.portas}`)
console.log(`Ligar/Desligar: ${(c1.Ligar_Desligar ? "Ligado":"Desligado")}`)
console.log(`Velocidade: ${c1.vel}`)
console.log(`Cor: ${c1.cor}`)
console.log("-------------------------------------------------------")
console.log(`Nome:${c2.nome}`)
console.log(`Portas: ${c2.portas}`)
console.log(`Ligar/Desligar: ${(c2.Ligar_Desligar ? "Ligado":"Desligado")}`)
console.log(`Velocidade: ${c2.vel}`)
console.log(`Cor: ${c2.cor}`)
console.log(`Peso do veiculo: ${c2.PTB}`)
console.log(`Munição do veiculo: ${c2.municao}`)
console.log(`Blindagem do veiculo: ${c2.blindagem}`)
console.log("------------------------------------------------------")

