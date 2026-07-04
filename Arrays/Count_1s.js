const arr = [1,1,1,1,1,0,0,0];

function count1s(){
    let start = 0;
    let end = arr.length-1;


    while(start <= end){
        let mid = start+ Math.floor((end-start))/2;

        if(arr[mid]==0){
            end = mid -1;
        }

        // Confirming  whether this is last 1 or not 
        if(arr[mid] ==1 && ((arr[mid+1]==0) || mid == arr.length-1))


        if(arr[mid]== 1 && arr[mid+1] ==1){
            start = mid+1;
        }
    }
}