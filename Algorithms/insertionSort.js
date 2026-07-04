// let arr = [1,2,3];
// let result = arr.map(num => num * 2);

// console.log(result); // [2,4,6]



// console.log(0 == false);
// console.log(0 === false);
// console.log(null == undefined);
// console.log(null === undefined);



const arr = [19,2,3,17,23,10];
let n = arr.length;


function insertionSort(arr,n){
    let key, j;

    for(let i = 1; i<n; i++){
        key = arr[i];
        j=i-1;

        while (j>=0 && arr[j]>key){
             arr[j+1]=arr[j];
             j--; 
        }
        arr[j+1] = key;
    }
    return arr;
}


const resultArray = insertionSort(arr,n);
console.log("Result Array", resultArray);
