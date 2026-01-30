// common js importing
const math = require('./math')
const file= require('./files')
math.add(2,3)
math.sub(6,5)
// math.addition(2,3)
// math.subtraction(6,5)

// esmodule importing
// import sub, {add} from './math.js'

// console.log(add(2,3))
// console.log(sub(6,3))

file.readfile()
file.writeFile()