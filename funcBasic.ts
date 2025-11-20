{// khai báo func cơ bản trong ts 
// + ta có thể set types cho các arg và cả giá trị trả về
// + đôi khi giá trị trả về không cần set types -> vì ts nó có thể suy ra types sẽ trả về được
function add(a: number, b:number): number{
    return a+b
}

// optional parameter ?
// -> tham số này có thể thêm hoặc không
// -> ta có thể truyền age hoặc không -> nếu không truyền -> console.log nó sẽ ra undefined
function greet(name: string, age?: number|string){
    console.log(name,age)
}

greet("vu")

//tham số có giá trị mặc định -> tương tự js

}