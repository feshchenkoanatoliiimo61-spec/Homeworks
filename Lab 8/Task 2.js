'use strict';

const store = (data) => () =>(data);

const read = store(5);
const val = read();
console.log(val);

const saveMoney = store('12000$');
const tookAway = saveMoney();
console.log(tookAway);