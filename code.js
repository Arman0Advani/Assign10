function RandomNum () {
 
// Generate Random Password -->

let values = "abcdefghijklmnopqrstuvwxyz"

let pass = ""

for (let i = 0; i < 12; i++) {
    let randomNum = Math.floor(Math.random() * values.length)

    pass = pass + values[randomNum]

}

console.log("Password -->", alert(pass))
}












