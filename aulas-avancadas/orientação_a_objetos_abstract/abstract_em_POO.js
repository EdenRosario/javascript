//Objeto abstrato serve para como uma class padrão onde não pode ser instancianda, mas só herdada por classes filhas!!!!
class Carro_Padrao{
    constructor(nome){
        if(this.constructor === Carro_Padrao){
            throw new TypeError("Não é possivel instânciar a classe Carro_Padrao")
        }
        if(this.Ligar  === undefined){
            throw new TypeError("É obrigatorioo o uso do metodo Ligado( )")
        }
        this.ligado = false
        this.rodas = 4
    }
}

class Config extends Carro_Padrao{
    constructor(nome, portas, lugares){
        super()
        this.nome = nome
        this.portas = portas
        this.lugares = lugares
        if(this.lugares < 0){
            this.tipo = "tipo a definir"
        }else if(this.lugares > 0 && this.lugares <= 4){
            this.tipo = "Carro normal"
        }else if(this.lugares > 4 && this.lugares <=8){
            this.tipo = "Carro familia/passeio"
        }else{
            this.tipo = "Veiculo de transporte de passageiros"
        }
    }
    getNome = function(){
        return this.nome
    }
    getPortas = function(){
        return this.portas
    }
    getLugares = function(){
        return this.lugares
    }
    getTipo = function(){
        return this.tipo
    }

    Info(){
        return[
            this.getNome(),
            this.getPortas(),
            this.getLugares(),
            this.getTipo(),
            this.rodas
        ]
    }
    Ligar(){
    }
}

class Veiculo extends Config{
    constructor(nome, portas, lugares, velMin){
        super(nome, portas, lugares)
        this.chave = 1
        this.velMin = velMin
        if(this.velMin == 60){
            this.velmax = 120
        }else if(this.velMin == 80){
            this.velmax = 140
        }
    }
    getVelmin = function(){
        return this.velMin

    }
    getVelmax = function(){
        return this.velmax
    }
    
    Info(){
        if(this.chave == 1){
            return super.Info()  
        }else{
            return[
                this.getVelmin(),
                this.getVelmax()
            ]
        }
    }
}

const Onibus = new Veiculo("Mercedez Coletivo", 6, 24, 80)
const Gol_Quadrado = new Veiculo("Gol Quadrado", 2, 4, 60)
console.log(Gol_Quadrado.Info())

console.log(Onibus.Info())