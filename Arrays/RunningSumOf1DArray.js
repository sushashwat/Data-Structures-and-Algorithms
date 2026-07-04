// // const nums = [1,2,3,4];
// // // output[1,3,6,10];

// // const ans = new Array(nums.length).fill(0);

// // // Brute Force Approach

// // for(let i=0; i<nums.length;i++){
// //     for(let j=0; j<=i;j++){
// //         ans[i]=ans[i]+nums[j];
// //     }
// // }

// // console.log(ans);



// // const nums = [1, 2, 3, 4];

// // for (let i = 1; i < nums.length; i++) {
// //     nums[i] = nums[i] + nums[i - 1];
// // }

// // console.log(nums);


// // var nums = [1,2,3,4];

// // var ans  = new Array (nums.length);

// // for(let i = 0; i<nums.length ; i++){
        
// // }



// const nums = [10,21,36,41,67];

// const ans = new Array(nums.length);


// ans[0]=nums[0];

// for(let i=1; i<nums.length; i++){
//     ans[i] = ans[i-1]+ nums[i];
// }
    
// console.log(ans);

// // let 
// let nums = [1,2,3,4,5,6,7,8];

// const result = nums.filter(nums=> nums%2==0);
// console.log(result);


// let numss = [23,45,65,65];

// let sum = numss.reduce((acc,cur)=> acc+cur,0)
// console.log(sum);




// function sayHi(){
//     console.log("hello");
    
// }
// function greet(fn){
//     return fn();
// }

// greet(sayHi);


// function outer(){
//     var x = 20;

//     return function(){
//         console.log(x);
        
//     }
// }

// let fn = outer();
// fn();


// let str = "hello";

// let revstr = str.split('').reverse().join('');



function  outer (){

    var a = 200;

    return function(){
        console.log(a);
    }
}

fn = outer();
fn();