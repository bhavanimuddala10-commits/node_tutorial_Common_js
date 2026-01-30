const { error } = require('console')

const fs= require('fs')
// readFile is asynchronous
function readfile(callback){
fs.readFile('sample.txt','utf-8',(error, data)=>{
    if(error){
        console.error("Error reading file" ,error)
    }
    else{
        console.log("the data in the file is " +data) // with concatination operator
        // console.log("the data in the file is ", d) // with comma
        // console.log(`the data in the file is  ${d}`) // with backtiks and dollar ${}
        callback()
    }
}
)
console.log('done asynchronous file reading')
}

function writeFile(){
fs.writeFile('sample.txt',"I am writing into file",{flag:'a'},(error,data)=>{
    if(error){
        console.log("Error writing to file",error)
    }
    console.log("data in file after writing",data)
    })
console.log("done writing file")
}
//readFileSync is synchronous blocking
// const data= fs.readFileSync('sample.txt','utf-8')
// console.log("the data from the synchronous file reading", data)
// console.log("this is logged out only after the synchronous file reading task is done")

module.exports={readfile,writeFile}