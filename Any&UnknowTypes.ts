{// any
// + kiểu dữ liệu cho phép gán tca các giá trị, gọi bất kì thuộc tính mà kh báo lỗi - giống js
// -> hạn chế sử dụng
let age: any;
age = 25;
age = "vu";
age = true;

let mixed: any[] = []
mixed.push(5)
mixed.push(true)
mixed.push("123")

let person: {
    name: any,
    age: any
}
 person= {
    name: "vu",
    age: "123"
}

// unknow -> an toàn hợn nay
// -> tương tự any cho phép gán mọi kiểu nhưng khi dùng thì phải kiểm tra trước khi dùng

let x: unknown = "hello";

if(typeof x === "string"){ // để có thể dùng đc unknow -> ta phải xác định lại kiểu dlieu trc khi dùng 
    // nó chỉ cho ta gán mọi kiểu th -> còn khi dùng ta phải xác định xem nó đang ở kiểu nào
    console.log(x.trim());
}}