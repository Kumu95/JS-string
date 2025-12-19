//let naMe = ["John Doe"]
let Fruits = "Mango is my favorite fruit"
console.log(Fruits.slice(10)) 
// console.log(Fruits.unshift("Apple")) 
// console.log(Fruits.length) 

// space keta naowr jonne trim use kora hoy
let fruit="          Mango         "

console.log(fruit.trimStart())
console.log(fruit.trimEnd())
console.log(fruit.trim())

// replace kora?
const kumu="https://www.kumar.com/profile/kumu12345 "
console.log(kumu.replace("kumu12345", "kumu67890"))

// split kora
const names="kumu, raju, babu, jadu"
const nameArray=names.split(" ")
console.log(nameArray)

const sen = "Kumu is a good girl"
const sen2 = "Kumu"
console.log(sen.split("", 3))
console.log(sen.split(""))
console.log(sen2.split(""))

console.log(names.toUpperCase())
console.log(names.toLowerCase())


// kono string er moddhe kono text ache kina ta check kora
const sentence="The quick brown fox jumps over the lazy dog."
const word="fox"
console.log(sentence.includes(word)) // true    
