const arr  = [-5,0,7,90,65,89];

let target = [-5];

function binarySearch(arr,target){
    let start = 0;
    let end = arr.length-1;
    while(start<=end){
        let mid = start + Math.floor((end -start)/2);

        if(arr[mid] == target)   {
            return mid;
        }
        if (arr[mid] < target){
            start = mid+1;
        }
        else{
            end=mid-1;
        }
    }
    return -1;

}

const result = binarySearch(arr,target);

(result == -1) ? console.log("Element not found in array") : console.log("Element found at index ", result);
    