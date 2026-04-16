const pessoa = { 
nome: 'Eden',
sexo: 'M',
altura: '1.82',
peso: 71,
engordar(p=0){

 console.log('Engordou')
 this.peso += p	
	
}}

pessoa.engordar(2)

cosole.log(pessoa.nome)