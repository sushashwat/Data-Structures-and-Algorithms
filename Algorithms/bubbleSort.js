const arr = [11,9,23,1,8];

let n = arr.length;


function bubbleSort(arr, n) {



    for (let i = 0; i < n; i++) {


        let swapped = false;


        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true 
            }


        }
        if (swapped == false) {
            break;
        }


    }
}

bubbleSort(arr,n);
console.log(arr);

// Complexity - O(n2)

// Space Complexity - O(1)