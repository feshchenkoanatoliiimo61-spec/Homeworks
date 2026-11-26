'use strict';
const numbers = [42, -7, 15, 0, 8, 42, -3, 19, 8, 100];

const removeElement = (arr, index) =>{
    if(index >= 0 && index <= arr.length)
    {
        arr.splice(index, 1);
    }
    else{
        throw new Error("Некоректний індекс масива");
    }

    return arr;
}

console.log(removeElement(numbers, 4));
console.log(removeElement(numbers, 1));
