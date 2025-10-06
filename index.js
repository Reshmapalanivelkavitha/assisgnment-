//Sum of array elements
function sum(arr){
    let sum = 0;
    for(let i=0; i<arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

let array = [12, 23, 34, 45, 56];
console.log("Sum of array elements:", sum(array));

//Count Odd and Even numbers in an array
function count_Odd_Even(array){
    let odd = 0;
    let even = 0;
    for(let i=0; i<array.length; i++){
        if(array[i] % 2 === 0){
            even++;
        } else {
            odd++;
        }   
    }
    return {odd, even};
}   

let arr2 = [1,2,3,4,5,6];
let result = count_Odd_Even(arr2);
console.log("Odd numbers:", result.odd);
console.log("Even numbers:", result.even);

//Capitalize First letter of each word in a string
function capital(str){    
    let words = str.split(" ");
    for(let i=0; i<words.length; i++){
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }   
    return words.join(" ");
}

let string = "hello world from assesment";
console.log(capital(string));