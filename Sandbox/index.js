// const arr = ['a' , 112 , 'b' , 45]
// const char = []
// let a = 0
// const num = () =>{
//     for(let i = 0 ; i < arr.length; i++){
//         if(!Number.isInteger(arr[i])){
//             // continue
//             char[a++] = arr[i] 
//             arr.splice(i,1)
//         }
//         // else{ 
//         //     char[a++] = arr[i] 
//         //     arr.splice(i,1)
//         // }
//     }
// }

// num()

// console.log(arr)
// console.log(char)


const ar = [10 , 20 , 30 , 40 ]
// console.log(ar.filter((i)=> i != 30))
// console.log(ar)

// console.log("hello".length)

const even = [...ar]
// const copy = ar.find((e)=>{
//     even.push(e%3)
// })

// console.log(even)
// console.log(ar)

even[1] = even[1] * 2
console.log(ar);
console.log(even)
console.log(ar);


