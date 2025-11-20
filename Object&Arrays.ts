{// array

// ta thấy nếu ta khai báo 1 mảng chỉ có kiểu dữ liệu là string - tương tự nthe với các kiểu dữ liệu khác
// -> ts sẽ tự định nghĩa mảng này là 1 mảng chỉ chứa string eg: let names: string[]
// +  ta sẽ không thế gán/ truyền các giá trị khác ngoài string
let names = ["vu", "duc", "minh"]
names.push("tung")
// names.push(1) -> không thể gán gtri khác ngoài string
// names[1] = 1

// để có thể có 1 mảng mix cả string và number -> ta chỉ cần khai báo có cả 2 kiểu dlieu đó
// -> ta sẽ có thể truyền/ gán cả 2 kiểu dlieu đó vào mảng
let mixed = [1,"vu",3,4,"duc"]
mixed.push(1)
mixed.push("july")
mixed[0] = "kend"


console.log(mixed)

// objects

/*
- khi ta tạo 1 obj
    + các thuộc tính sẽ được định sẵn type theo giá trị ban đầu 
    + sẽ không thể thêm thuộc tính ở bên ngoài obj
    + nếu ta gán obj cho 1 obj khác thì nó cũng phải có cùng các thuộc tính và types với obj được gán
*/
let person = {
    name: "vu",
    age : 20,
    address: "hanoi"
}

// person.school = "vu" -> không thể thêm thuộc tính ở bên ngoài obj
person.name = "duc"
// person.name = 1 -> type của name đc định sẵn là string -> không thể change sang number

// -> khi gán thì cũng phải đúng các thuộc tính và types của obj person
// person = { 
//     name: "vu",
//     age : "20",
//     address: "hanoi",
//     person.school = "vu"
// }

console.log(person)}