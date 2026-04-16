function* contadora(){
    let i = 1
    while(true){
        yield i++
        if(i > 10){
            break
        }
    }
}
const itc = contadora()
for(let c of itc){
    console.log(c)
}