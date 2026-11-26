'use strict';

const iterate = (object, callBack) =>{
    for(const [key, value] of Object.entries(object)){
        callBack(key, value, object);
    }
}

const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
  console.log({ key, value });
});