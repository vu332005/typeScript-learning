{let character = "mario" //  nếu ta định nghĩa như này -> ts sẽ tự hiểu character là 1 string 
// -> ta sẽ chỉ có thể gán lại nó cho 1 string / các kiểu dữ liệu khác cũng tương tự
character = "mario1" // nếu ta gán là số -> sẽ báo lỗi


// cách gán kiểu dữ liệu cố định cho arg và giá trị return của hàm

// -> ở đây ta cố định diameter là 1 number -> ta chỉ có thể truyền vào number
// -> và cố định giá trị trả ra của func là number 
const circ = (diameter: number):number => {
    return diameter * Math.PI
}

console.log(circ(1))}