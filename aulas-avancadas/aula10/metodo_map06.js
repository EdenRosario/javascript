

let temperatura_celsius = [0, 20,100].map(converter_temperatura = (celsius) =>{
    let fahrenheit = (celsius * 9/5) + 32
    return fahrenheit
})
console.log(temperatura_celsius)