// Task 1
function findMaxMin() {
    let arr = [1,2,3,4,5,6,7,8,20,-1];
    if (arr.length === 0) {
        console.log("Array is empty");
        return
    }

    let max = arr[0];
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    console.log(`Max: ${max} \nMin: ${min}`);
}
findMaxMin();


// Task 2
let reverseArray = [1,2,3,4];
function rever() {
    reverseArray.reverse()
    console.log(reverseArray);
}
rever();


// Task 3
function isPalindrome() {
  let str = 'madam'
  str = str.toLowerCase();
  let reversed = str.split('').reverse().join('');
  return str === reversed;
  
}
let result = isPalindrome();
console.log(result);


// Task 4
let array = [1,1,3,4,5,2,2,9,8,7,5,5];
function duplicates(array) {
    let done = []
    let duplicate = []  

    for (let i = 0; i < array.length; i++) {
        if (done.includes(array[i]) && !duplicate.includes(array[i])) {
            duplicate.push(array[i]);
        }else{
            done.push(array[i]);
        }
    }
    console.log(`Output: ${duplicate}`);
}
duplicates(array);



// Task 7
function areAnagrams() {
    let str1 = 'listen'
    let str2 = 'silent'
    if (str1.length !== str2.length) {
        return false;
    }
    let sortStr1 = str1.split('').sort().join('');
    let sortStr2 = str2.split('').sort().join('');

    return sortStr1 === sortStr2;
}
console.log(areAnagrams('listen', 'silent'));


// Task 8
let numArr = [1,2,3,4,5,6,9];
function arraySum() {    
    let total = 0
    for (let i = 0; i < numArr.length; i++) {
        total += numArr[i]
    }
    console.log(total);
}
arraySum();


// Task 9
let num = [5,2,9,1,12,6,10];
function y() {
    for (let i = 0; i < num.length; i++) {
        let minValu = i ;
        for (let j = i+1; j < num.length; j++) {
            if (num[j] < num[minValu]) {
                minValu = j ;
            }
            } 
        if (minValu !== i) {
            let tem = num[i];
            num[i] = num[minValu];
            num[minValu] = tem;
        }}
console.log(num);
}
y();


// Task 10
function vowel() {
    let string = 'The Educator';
    let vowel = [];
    let toLowercase = string.toLowerCase();
    
    for (let i = 0; i < toLowercase.length; i++) {
        if ('aeiou'.includes(toLowercase[i])) {
            vowel.push(toLowercase[i]);
        }
    }
    console.log(vowel);
    console.log(vowel.length);
}
vowel();


// Task 11
function prime() {
    let num = 6;
    if (num % 2 == 0) {
        console.log("Co-prime");
    }else{
        console.log("prime");
    }
}
prime();

// Task 12
let arr1 = ['Hello'];
let arr2 = ['JavaScript'];
let merge = arr1.concat(arr2)
console.log(merge);
