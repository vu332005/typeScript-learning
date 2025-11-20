{/*
- DOM trong ts
    + có nhiều loại element -> mỗi loại có các thuộc tính khác nhau
    -> ts cần biết bạn đang làm việc với loại DOM nào
*/

/*
- type casting 
    + vì thường các selector chỉ trả đc về kiểu element chung th
    -> ta phải ép nó về đúng kiểu ví dụ:  HTMLInputElement,... 
    -> 2 cách chính
        + as ... -> hay dùng hơn
        + <..>

- giải quyết null của element trong ts
    -> trong ts để có thể sử dụng 1 DOM element -> ta phải chứng minh dc nó tồn tại
    -> 2 cách
        + ! -> dùng để chắc chắn nó tồn tại -> hạn chế dùng -> chỉ dùng khi nào ta chắc chắn dối tg tồn tại
        + kiểm tra trc khi dùng if(input) console.log(input) -> kiểm tra nếu có thì mới dử dụng dc
            -> thường dùng instanceof -> kiểm tra xem có phải kiểu này hay không
                -> khi ta dùng thì ta sẽ không cần ép kiểu as ...
                + vì instanceof tự thu hẹp kiểu cho typescript
                + ví dụ : if(el instanceof HTMLInputElement) - kiểm tra xem el có phải kiểu HTMLInputElement hay kh
                + ts phân tích
                    - nếu true
                    -> el chắc chắn không null -> loại đc gtri null
                    -> el chắc chăn là HTMLInputElement

    | Loại element        | Thuộc tính đặc biệt   |
    | ------------------- | --------------------- |
    | `HTMLInputElement`  | `.value`, `.checked`  |
    | `HTMLImageElement`  | `.src`, `.alt`        |
    | `HTMLVideoElement`  | `.play()`, `.pause()` |
    | `HTMLFormElement`   | `.submit()`           |
    | `HTMLButtonElement` | `.disabled`           |
    | `HTMLAnchorElement` | `.href`               |

*/

// ! -> loại giá trị null
// as -> để ép kiểu về HTMLAnchorElement 
// -> hoặc nếu ta ép được kiểu về HTMLAnchorElement -> nó sẽ tự loại giá trị null vì đã có kiểu r
const anchor = document.querySelector("a")! as HTMLAnchorElement

const form = document.querySelector(".new-item-form") as HTMLFormElement
//inputs
const type = document.querySelector("#type") as HTMLSelectElement
const toFrom = document.querySelector("#tofrom") as HTMLInputElement
const details = document.querySelector("#details") as HTMLInputElement
const amount = document.querySelector("#amount") as HTMLInputElement

const btn = document.querySelector("button") as HTMLButtonElement

btn.addEventListener("click",()=>{
    alert("123")
})

form.addEventListener("submit", (e: Event) => {
    e.preventDefault()

    console.log(
        type.value,
        toFrom.value,
        details.value
    )
})}