const target = 78;

const arr = [4,6,7,78,90,43,1];

let length = arr.length;

const result = linearSearch(arr,target);


function linearSearch(arr, target){
    for(let i=0; i<length; i++){
        if(arr[i]==target){
            return `Element found at index ${i}`;
            break;
        }
    }


return "Element not found";

}


console.log("Result",result);


// Time Complexity: Best Case: O(1)
// Average Case: O(n)
// Worst Case: O(n)






