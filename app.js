const stringUtils = require(`./stringUtils`);//imports stringUtils

//testing and logging each function
//capitalize function
console.log(stringUtils.capitalize('it works here too!'));//logs It works here too!
console.log(stringUtils.capitalize(42));//shows handled edge case for undefined input
console.log(stringUtils.capitalize(''));//shows handled edge case for empty string 

//reverse function
console.log(stringUtils.reverse('amazing!'));//logs !gnizama
console.log(stringUtils.reverse(33));//shows handled edge case for undefined input
console.log(stringUtils.reverse(''));//shows handled edge case for empty string

//contains function
console.log(stringUtils.contains('coding is fun!', 'fun'));//logs true
console.log(stringUtils.contains('I am tired', 'sleep'));//logs false
console.log(stringUtils.contains(21, 'hi'));//shows handled edge case for undefined input
console.log(stringUtils.contains('hi', 21));//shows handled edge case for undefined input
console.log(stringUtils.contains('', 'hi'));//shows handled edge case for empty string
console.log(stringUtils.contains('hi', ''));//shows handled edge case for empty string
