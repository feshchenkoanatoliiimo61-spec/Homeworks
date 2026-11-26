'use strict';

const contract = (fn, ...types) => {
    return (...args) =>{
        for(let i = 0; i < args.length; i++){
            const arg = args[i];
            const type = types[i];
            const name = type.name.toLowerCase();
            if(typeof arg !== name){
                throw new TypeError(`Очікував тип аргумента: ${name}`);
            }

        }
        const result = fn(...args);

        const item = types[types.length - 1];
        const itemType = item.name.toLowerCase();

        if(typeof result !== itemType){
            throw new TypeError(`Очікував тип аргумента: ${itemType}`);
        }

        return result;
    }
}

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res = addNumbers(2, 3);
console.log(res);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
try{
    concatStrings('Hello', 123);
} catch(error){
    console.error(error.message);
}
