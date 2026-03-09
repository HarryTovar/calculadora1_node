import readline from 'readline'
import chalk from 'chalk'
import {sumar, restar, multiplicar, potencia, dividir} from './math.js'
/*const {sumar, restar, multiplicar, potencia, dividir} = require('./math1')*/

const leer = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

export function mostrarMenu(){
    console.log(chalk.blue('\nCalculadora')) 
    console.log('1. suma')
    console.log('2. resta')
    console.log('3. multiplicación')
    console.log('4. potencia')
    console.log('5. division')

    leer.question('Ingrese una opcion: ', opcion => {
        switch (opcion){

            /********************SUMAR******************* */
            
            case '1':
                leer.question('Digite el primer numero a sumar: ', n1 => {
                    let num1 = Number(n1)
                    leer.question('Digite el sugundo numero a sumar: ', n2 =>{
                        let num2 = Number(n2)
                        console.log(sumar(num1,num2))
                        mostrarMenu()
                    })   
                })
                break;
            
            /********************RESTAR****************/

            case '2':
                leer.question('Digite el minuendo: ', n1 =>{
                    let num1 = Number(n1)
                    leer.question('Digite el sustraendo: ', n2 =>{
                        let num2 = Number(n2)
                        console.log(restar(num1,num2))
                        mostrarMenu()
                    })   
                })
                break;

            /***************MULTIPLICAR****************/

            case '3':
                leer.question('Digite el primer número a multiplicar: ', n1 =>{
                    let num1 = Number(n1)
                    leer.question('Digite el segundo número a multiplicar: ', n2 =>{
                        let num2 = Number(n2)
                        console.log(multiplicar(num1,num2))
                        mostrarMenu()
                    })  
                })
                break;

            /****************POTENCIACIÓN***************/

            case '4':
                leer.question('Digite la base: ', n1 =>{
                    let num1 = Number(n1)
                    leer.question('Digite el exponente: ', n2 =>{
                        let num2 = Number(n2)
                        console.log(potencia(num1,num2))
                        mostrarMenu()
                    })  
                })
                break;

            /*******************DIVIDIR***************/
            
            case '5':
                leer.question('Digite el dividendo: ', n1 =>{
                    let num1 = Number(n1)
                    leer.question('Digite el divisor: ', n2 =>{
                        let num2 = Number(n2)
                        console.log(dividir(num1,num2))
                        mostrarMenu()
                    })  
                })
                break;
            default:
                console.log(chalk.red('Opcion invalida'))
                mostrarMenu()
        }
    })
}

//mostrarMenu()


/*
console.log(sumar(10,5))
console.log(restar(20,8))
console.log(multiplicar(6,7))
console.log(dividir(15,3))
console.log(potencia(2,8))
console.log(dividir(15,0))*/