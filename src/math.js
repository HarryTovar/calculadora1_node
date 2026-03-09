export function sumar (a,b) {
    return(a + b)
}

export function restar (a,b) {
    return(a - b)
}

export function multiplicar (a,b) {
    return(a * b)
}

export function potencia (a,b) {
    return(a ** b)
}

export function dividir (a,b) {
    if(b != 0) {
        return(a / b)
    }else{
        return(console.log("No se puede dividir entre cero"))
    }
}

/*

module.exports = {
    sumar,
    restar,
    multiplicar,
    potencia,
    dividir
}

*/

