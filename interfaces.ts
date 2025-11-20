/*
- interfaces
    + giống như bản thiết kết cho các đối tượng hoặc hàm 
        -> dùng để mô tả đối tượng
    + có thể kế thừa nhiều interfaces
    + có thể merge nhiều lần (cùng tên interface sẽ tự hợp lại)
*/

interface IsPerson{
    name: string;
    age: number;
    speak(a: string): void;
    spend(a: number): number
}

const me: IsPerson = {
    name: "vu",
    age: 20,
    speak(text: string) {
        console.log(text)
    },
    spend(amount: number) {
        console.log("i spend : ", amount);
        return amount
    },
}

const greet = (person: IsPerson) => {
    console.log("hello", person)
}

greet(me)