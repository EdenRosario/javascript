function* contadora(){
    let i = 1
    while(true){
        yield i++
    }
}
const itc = contadora()
for(let c = 0; c <10; c++){
    console.log(itc.next().value)
    
}