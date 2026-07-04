// // // function sum(n){
// // //     if(n === 1){
// // //         return 1;
// // //     }
// // //     return n+sum(n-1);
// // // }

// // // const result = sum(5);
// // // console.log(result);


// // function countDown(n){
// //     if (n===0) return;
// //     console.log(n);

// //     countDown(n-1);
// // }
// // countDown(3);

// function nestedLoops(n){
//     if (n === 0) return;
//     for(let i=0; i<n; i++){
//         console.log(i);
//         nestedLoops(n-1);
//     }
// }
// nestedLoops(2);


function printReverse(str){
    if (str.length === 0 ) return;
    console.log(str[str.length-1]);
    printReverse(str.slice(0,-1));
}
printReverse("hello");
