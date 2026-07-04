function miracleSort(arr){
    let isSorted = false;

    while(!isSorted){
        isSorted = true;
        for(let i = 0; i<arr.length -1; i++){
            if (arr[i] > arr[i+1]){
                isSorted = false;
                break;
            }
        } if (! isSorted){
            // wait for an alpha particle to flip a bit...
            waitForMiracle();
        }
    }
}