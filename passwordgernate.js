function generatePassword(){
const alpha ="abcdefghijklmnopqrstuvwyz"
const numbers = "0123456789"
const specialCharacters = "!@#$%^&*()_+-=[]{}|;:,.<>?" 
    var random = Math.floor(Math.random() * 26)


var characters = alpha[random]

let upperCase = document.getElementById("uppercase").checked;
let lowerCase = document.getElementById("lowercase").checked;
let number = document.getElementById("numbers").checked;
let special_characters = document.getElementById("Special-characters")

if (upperCase){
    characters+= alpha.toUpperCase()
}
if (number){
    characters+= numbers
}
if (special_characters){
    characters+= specialCharacters
}
let password = ""
const passwordLength = 12
if (upperCase){
    password += alpha.toUpperCase()[Math.floor(Math.random() * alpha.toUpperCase().length)]
}
if(lowerCase){
    password += alpha[Math.floor(Math.random()  * 2)]
}
if(number){
    password += numbers[Math.floor(Math.random()  * 2)]
}
if(special_characters){
    password += specialCharacters[Math.floor(Math.random()  * 2)]
}

for (let i = password.length ; i < passwordLength ; i++){
    const randomIndex = Math.floor(Math.random() * characters.length)
    password += characters[randomIndex]
}
password = password.split('').sort(()=>0.5 - Math.random() ).join('')
document.getElementById("password").textContent = password
}