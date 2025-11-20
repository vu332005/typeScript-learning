/*
- func signatures
    + là 1 cách mô tả cấu trúc hàm gồm : danh sách tham số + kiểu dữ liệu, kiểu trả về
    -> dùng khi ta muốn định nghĩa kiểu trc cho 1 hàm (hàm này nhận gì và trả về gì)

    
*/

//example 1

// Dùng let (có thể gán sau) -> đây là ta sẽ gán func cho 1 biến đã khai báo kiểu func và type trc
let calc: (numberOne: number, numberTwo: number) => number

calc = (a,b) => a + b // -> giá trị ta đưa vào phải đúng với cấu trúc đã định nghĩa

// example 2

// dùng type để tạo func signature -> ta định nghĩa 1 bí danh cho cấu trúc func này và dùng
type logDetails=  (obj: {name: string, age: number}) => void

const person = {
    name: "vu",
    age: 20
}
let greet: logDetails = (person) => {
    console.log(`my name is ${person.name} i'm ${person.age} years old`)
}