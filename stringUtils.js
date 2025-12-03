// Create the stringUtils.js Module:
// ○ Define and export the following functions:
// ■ capitalize(str): Converts the first letter of a string to
// uppercase.
// ■ reverse(str): Reverses the characters in a string.
// ■ contains(str, substr): Checks if a substring exists within a
// string and returns true or false.

//function to convert first letter of a string to uppercase
function capitalize(str){
    if (str.length < 1 || typeof str !== 'string') {
        return 'invalid input';
    }

    return str.charAt(0).toUpperCase() + str.slice(1);
}

let str = '';

// console.log(capitalize('hello'));//logs Hello
// console.log(capitalize(42));//shows handled edge case for undefined input
// console.log(capitalize(''));//shows handled edge case for empty string 

//function to reverse the characters in a string
function reverse(str){
    if (str.length < 1 || typeof str !== 'string') {
        return 'invalid input';
    }

    return str.split('').reverse('').join('');
}

// console.log(reverse('reverse'));//logs esrever
// console.log(reverse(33));//shows handled edge case for undefined input
// console.log(reverse(''));//shows handled edge case for empty string

//function to check if a substring exists within a string and returns true or false
function contains(str, substr){
    if(str.length < 1 || substr.length < 1 || typeof str !== 'string' || typeof substr !== 'string') {
        return 'invalid input';
    }

    if (str.includes(substr)){
        return true;
    } else {
        return false;
    }
}

let substr = '';

// console.log(contains('hello', 'llo'));//logs true
// console.log(contains('reverse', 'hello'));//logs false
// console.log(contains(21, 'hi'));//shows handled edge case for undefined input
// console.log(contains('hi', 21));//shows handled edge case for undefined input
// console.log(contains('', 'hi'));//shows handled edge case for empty string
// console.log(contains('hi', ''));//shows handled edge case for empty string

module.exports = {capitalize, reverse, contains};//exports the functions