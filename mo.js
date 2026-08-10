//number challenge
let x ="100.56456"

console.log(isNaN(x))//false رجعت false لان المتغير موجود داخل علامتي تنصيص اي string 
console.log(Number(x))
console.log(+x)
console.log(Math.round(x))
// let d=100.297
// console.log(d.toFixed(2))
console.log(Math.round(Number(x)).toFixed(2))

let a=100
let b=2_00.5
let c=1e2
let d=2.4
console.log(parseInt(Math.min(a,b,c,d)))//2
console.log(Math.pow(a,Math.trunc(d)))//10000

console.log(Math.floor((Math.min(a,b,c,d))))//2
console.log(Math.trunc(d))//2
console.log(parseInt(d))//2
console.log(+(d.toFixed(0)))//2
console.log(Math.round(d))//2

console.log((parseInt(b)/Math.ceil(d)).toFixed(2))//66.67 str
console.log(Math.ceil(parseInt(b)/Math.ceil(d)))//67 num

let s="mohamed ebrahim ebaid"
console.log(s.slice(Math.pow(parseInt(d),Math.ceil(d)),s.indexOf("i")+parseInt(d)))//ebrahim
// console.log(s.indexOf("i"))
// console.log(s.charAt(8)) // e
console.log((s.charAt(parseInt(d))).repeat(Math.pow(parseInt(d),Math.ceil(d))))
console.log(s.slice(s.indexOf("i")+parseInt(d),s.lastIndexOf("d")+true).trim().split(" "))
// console.log(s.lastIndexOf("d"))