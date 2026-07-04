// let arr = [1,2,3];
// let result = arr.concat(arr);
// //console.log(result);


// // VIA SPREAD OPERATOR

// let arrr = [1,2,3];
// let res = [...arrr, ...arrr];
// //console.log(res);

// // via LOOP

// let arry = [1, 2, 4];
// let results = [];

// for (let i = 0; i < 2; i++) {
//     results = results.concat(arry);
// }

//console.log(results);



const a = [8,9,0];

let h = a.length;

for(let i=0; i<h; i++){
    a[h+ i]=a[i];
}
for(let i = 0; i<a.length; i++){
    console.log(a[i]);
}


// TIME COMPLEXITY  O(n)+O(n)=O(n)