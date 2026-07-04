// function print(n) {
//     if (n === 0) return;   // Base case

//     console.log(n);        // Work
//     print(n - 1);          // Recursive call
// }

// print(6);

// function fun(n){
//     if (n===0) return;
//     // console.log("hello");
//     console.log(n);
//     fun(n-1);
// }
// fun(5);


// function fact(n) {
//     if (n === 1) return 1;

//     return n * fact(n - 1);
// }

// console.log(fact(5));


let count = 10 

function abc(){
    count ++;
    console.log(count);
    if (count<4){
        return;
    }
    abc();
    
}

abc();