'use Strict';

const difference = (arr1, arr2) =>{
    const result = [];
    for(const itemArr1 of arr1){
            if(!arr2.includes(itemArr1)){
                result.push(itemArr1);
            }
    }
    return result;
}

const arr1 = [10, 20, 30, 40, 50];
const arr2 = [20, 40, 60, 80];
const result = difference(arr1, arr2)
console.log(result);

const invitedUsers = ['Олена', 'Максим', 'Ірина', 'Дмитро', 'Софія'];
const confirmedUsers = ['Максим', 'Софія', 'Андрій'];
const goAway = difference(invitedUsers, confirmedUsers)
console.log(goAway);