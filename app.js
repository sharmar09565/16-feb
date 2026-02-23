// const arr = [-5, 15, 6, -8, 25];
// let largest=-Infinity;
// let secondLargest=-Infinity;

// for(let i=0;i<arr.length;i++){
//     if(arr[i]>largest){
//         largest=arr[i];
//     }
// }
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>secondLargest && arr[i]<largest){
//         secondLargest=arr[i];
//     }

// }
// if(secondLargest==-Infinity){
//     console.log("Second largest does not exist");
// }

// else{
//     console.log(secondLargest);
// }


// const arr = [-5, 15, 6, -8, 25];

// function leftShift(arr, num) {
//     let n = 0;
//     let a = arr[0];

//     num%=arr.length;

//     while (n != num) {
//         for (let i = 0; i < arr.length; i++) {
//             if (arr[i + 1] != undefined)
//                 arr[i] = arr[i + 1];
//             else
//                 arr[i] = a;
//         }
//         n++;
//         a = arr[0];
//     }
//     console.log(arr);
// }
// leftShift(arr,6);


// const arr = [-5, 15, 6, -8, 25];

// function rightShift(arr, num) {
    
//     num%=arr.length;

//     for(let t=0;t<num;t++) {
//         let a = arr[arr.length-1];
//         for (let i = arr.length-1; i >=0; i--) {
            
//             if (arr[i - 1] != undefined){
//                 arr[i] = arr[i - 1];
//             }
//             else{
//                 arr[i] = a;
//             }
//         }
        
//     }
//     console.log(arr);
// }
// rightShift(arr,2);


// const arr = [1,2,3,2,5,5,1,2];
// const newArr = []
// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]==arr[j]){
//             delete arr[j];
//         }
//     }
//     if(arr[i]!=undefined){
//         newArr.push(arr[i]);

// }

// console.log(newArr);


function removeDuplicates(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        let j;
        for (j = 0; j < result.length; j++) {
            if (arr[i] === result[j]) {
                break; 
            }
        }
        if (j === result.length) {
            result[result.length] = arr[i];  
        }
    }
    return result;
}

console.log(removeDuplicates([1,2,2,3,4,3,5]));