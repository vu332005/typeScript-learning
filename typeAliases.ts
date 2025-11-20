{// type alias
// +  là bí danh cho 1 kiểu
// + không tạo ra kiểu mới -> mà chỉ là đặt tên cho kiểu đã có
// -> dùng khi kiểu phức tạp, lặp lại nhiều lần -> giúp code gọn và rõ nghĩa hơn
// syntaxL type Tên_Kiểu = Kiểu_giá_trị


type StringOrNum = string | Number
type objWithNum = {name: string, uid: StringOrNum}


// -> việc đặt bí danh giúp cho ta code gọn hơn
const logDetails = (uid: StringOrNum, item : string) => {
    console.log(`${item} has a uid of ${uid}`)
}

const greet = (user: objWithNum) => {
    console.log(`${user.name} says hello`)
}

const newPerson: objWithNum = {
    name: "vu",
    uid: "123"
}

logDetails("123","card")
greet(newPerson)}