'use strict';
const unique = (arr) =>{
    const newArray = [];

    for(const item of arr){
        if(!newArray.includes(item)){
            newArray.push(item);
        } 
    }
    return newArray;
}

const numbers = [1, 4, 7, 2, 0, 1, 0, 3, 2, 5, 7, 2, 9, 1, 0, 5, 2, 8, 1, 8];
console.log(unique(numbers));