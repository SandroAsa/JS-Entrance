// first

const const_first = 'shushaniki'
let let_second = 'abo'
var var_third = 50

console.log(const_first)
console.log(let_second)
console.log(var_third)

const const_string = 'stringi'
const const_number = 67
const const_bool = true
const const_und = undefined
const const_null = null
const const_arr = [1, 2, 3, true, 'array']
const const_object = {
    name: 'givi',
    age: 850,
    isAdult: false,
}
const const_func = function hello() {
    console.log("Function hello.")
}
console.log(const_string, const_number, const_bool, const_und, const_null, const_arr, const_object, const_func)
console.log(typeof const_string, typeof const_number, typeof const_bool, typeof const_und, typeof const_null, typeof const_arr, typeof const_object, typeof const_func)

// second

const num1 = 50
const num2 = 20

console.log(num1 + num2, num1 - num2, num1 * num2, num1 / num2, num1 % num2)

let num3 = 5 // const არ იცვლება ხოდ მაგიტო let
console.log(num3)
num3++
console.log(num3)
num3--
console.log(num3)
num3--
console.log(num3)

// third

const firstNum = 15
const secondNum = 25

console.log(firstNum == secondNum, firstNum === secondNum, firstNum > secondNum, firstNum < secondNum, firstNum >= secondNum, firstNum <= secondNum)

const compareNum1 = 15
const compareStr2 = '15'

console.log(compareNum1 == compareStr2, compareNum1 === compareStr2)

// fourth

const userName = prompt("What is your Name?")
alert('Hello, ' + userName)

const userAge = +prompt('What is your Age?')
console.log(userAge, typeof userAge)

const userConfirmation = confirm('Do you Wish to Continue the Task?')
console.log(userConfirmation)

// fifth

const name = 'Sandro'
const lastName = 'Asatiani'
const age = 15

document.write('Hello, my name is '+ name + " " + lastName + ". I am " + age + " years old.")

// sixth - practical

const shopName = "Convenience Store" //shop name.
let price = 5 // price per product
let amount = 20 // product amount
const total = price * amount // price * amount calculates the total
console.log(shopName + ". The total: " + total + "$.")

const buyerBudget = +prompt("Enter your Budget.") // + in front to make the string a number type
if (buyerBudget >= total) {  //compares the buyers budget to the total price of the product.
    alert("You can afford our product!") // this happens if they have more or the equal amount of what the total is.
}
else{
    alert("You cant afford our product. broke") // this happens if they have less than the equal amount of what the total is.
}