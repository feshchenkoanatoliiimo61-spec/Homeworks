'use strict';

const removeElement = (arr, ...itemsToRemove) =>{
    for(const item of itemsToRemove){
        const index = arr.indexOf(item);
        if(index !== -1)
        {

            arr.splice(index, 1)
        }
    }
    return arr;
}
const numbers = [42, -7, 15, 0, 8, -3, 19, 8, 100];
console.log(removeElement(numbers, 42,-3,19, 100));
const cities = ['Київ', 'Варшава', 'Львів', 'Краків', 'Одеса'];
console.log(removeElement(cities, 'Варшава', 'Одеса', 'Львів', 'Краків'));
