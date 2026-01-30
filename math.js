//step1a: common js exporting
// exporting using module.exports
function add(number1, number2)
    {
    sum= number1+number2
    console.log("The addition is",sum)
    return sum
}

function sub(number1, number2){
    sub= number1-number2
    console.log("The subtraction is",sub)
    return sub
}
module.exports={add,sub} 

// step1b.exporting using exports.function
// we need to use any one when we do module.exports it overwrites evrything
// exports.addition = (a, b) => console.log(a + b);  
// exports.subtraction = (a, b) => console.log(a - b);


//step2a.EsMODULE exporting
// export function add(a, b) {
//   return a + b;
// }

// export default function sub(a, b) {
//   return a - b;
// }