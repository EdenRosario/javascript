function* combinacoes(lista) {
    for (let i = 0; i < lista.length; i++) {
      for (let j = i + 1; j < lista.length; j++) {
        yield [lista[i], lista[j]];
      }
    }
  }
  
  const combinacoesLista = combinacoes([1, 2, 3,4,5,6,7]);
  console.log(combinacoesLista.next().value); // [1, 2]
  console.log(combinacoesLista.next().value); // [1, 3]
  console.log(combinacoesLista.next().value);
  console.log(combinacoesLista.next().value);
  console.log(combinacoesLista.next().value);
  console.log(combinacoesLista.next().value);
  console.log(combinacoesLista.next().value);
  console.log(combinacoesLista.next().value); // [2, 3]
  
  