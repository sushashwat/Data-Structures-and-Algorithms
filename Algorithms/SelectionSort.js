const arr = [78,67,56,62,70];

let n = arr.length;

let temp;


for(let i=0; i<n; i++){
    let min_index = i;

    for(let j = i + 1 ; j<n; j++){
        if(arr[j]< arr[min_index]){
            min_index = j;

        }

    }


    temp = arr[min_index];
    arr[min_index] = arr[i];
    arr[i]= temp;


    // 56 67 78 62 70
    // 56 62 78 67 70
    // 56 62 67 78 70
    // 56 62 67 70 78 

}
console.log("Final sorted",arr);




// TIME COMPLEXITY O(n2)

// SPACE COMPLEXITY O(1)