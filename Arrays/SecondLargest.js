input = [10,5,20,8,20,15]    //out =15

function secondlargest(arr){
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for(let i=0; i<arr.length; i++){
        if(arr[i]>largest){
            secondLargest = largest;
            largest= arr[i];
        }else if(arr[i]> secondLargest&& arr[i]  !== largest ){
            secondLargest = arr[i]
        }
    }
    return secondLargest
}

console.log(secondlargest([10,5,20,8,20,15]));
