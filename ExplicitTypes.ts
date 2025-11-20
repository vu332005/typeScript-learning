{
//explicitTypes

// -> ta sẽ gán cho biến sẵn 1 kiểu dữ liệu 
let character: string;
let age: number;
let isloggedIn: boolean;

//array
let person: string[] = []; //-> gán mảng này chỉ chứa kiểu dữ liệu string / nên cho nó = mảng trống để tránh lỗi

// union types -> mix giữa các types 
// kí hiệu: | tương đương với or
let mixed: (string|number|boolean)[] =[] // -> mảng này mix cả string và number, boolean

let speed: number|string; // -> biến này có thể chứa number/ string 

// objects

// -> ta có thể định sắn các types của các thuộc tính trong 1 obj
let user: { //  cái này như tạo 1 cái constructer
    name: string,
    age: number
}
user = { //-> khi gán giá trị -> ta sẽ phải gán đúng các types đã định nghĩa  
    name: "vu",
    age: 20
}
}