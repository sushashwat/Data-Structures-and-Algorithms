// // // // // //a  = [234,4656,46665,87975,5766765];

// // // // // //let min = a[0];
// // // // // //let max = a[0];

// // // // // //for (let i = 1; i<a.length; i++){
// // // // // if (a[i] > max) {
// // // // //     max = a[i];
// // // // // } if (a[i] < min) {
// // // // //     min = a[i];
// // // // // }
// // // // // //}

// // // // // //console.log("Maximum value", max);
// // // // // //console.log("Minimum value", min);
// // // // // //console.log(a[4]);

// // // // // const a = [234, 566, 75, 32, 533];


// // // // // let max = a[0];
// // // // // let min = a[0];

// // // // // for (let i = 1; i < a.length; i++) {

// // // // //     if (a[i] > max) { max = a[i] };
// // // // //     of(a[i] < min)
// // // // //     {
// // // // //         min = a[i];
// // // // //     }
// // // // // }


// // // // // console.log("Maximum value", max);
// // // // // console.log("Minimum value", min);
// // // // // console.log(a[4]);
































// // // // // write an ES6 function that takes an array of words and returns an array with all its elements whose length is greater than 5.


// // // // // function filterWords(words){
// // // // //     return words.filter(word => word.length > 5);
// // // // // }

// // // // // var words = ['eat', 'sleep', 'code', 'repeat', 'neog', 'community']
// // // // // console.log(filterWords(words)) 



// // // // // Write an ES6 function that takes an array of strings and returns a new array with each string capitalized.



// // // // function capitalizeWords(words)

// // // // console.log(capitalizeWords(['eat', 'sleep', 'code', 'repeat']))


// // // // console.log(filterWords(words));

// // // // Create a function that takes a product object as an argument and returns a string that includes the product name, price, and a message based on whether it is in stock or not.


// // // const product = {
// // //   name: 'Socks',
// // //   price: 249,
// // //   inStock: true,
// // // }


// // // function formatProduct(product){
// // //     if(product.inStock){
// // //         return product.name
// // //     }
// // // }


// // // const message = formatProduct(product)
// // // console.log(message)
// // // // Socks costs INR 249 and is in stock.

// // // Write an ES6 function that takes an array of objects and returns the sum of all ages

// // var array = [
// //   {
// //     name: 'Jay',
// //     age: 60,
// //   },
// //   {
// //     name: 'Gloria',
// //     age: 36,
// //   },
// //   {
// //     name: 'Manny',
// //     age: 16,
// //   },
// //   {
// //     name: 'Joe',
// //     age: 9,
// //   },
// // ]


// // const sumOfAges = (arr)=>{
// //     return arr.reduce((total,person) => total+person.age,0)
// // };


// // console.log(sumOfAges(array)) // 121

// // Given an array, write an ES6 function that returns the total length of all the strings in an array.

// const strings = ['apple', 'banana', 'cherry', 'date', 'blueberry']

// function totalLength(arr){
//     let total = 0;

//     for (let i=0; i<arr.length; i++){
//         total = total+arr[i].length;
//     }
//     return total;
// }

// // console.log(totalLength(strings))