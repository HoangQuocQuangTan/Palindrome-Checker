// Lấy tham chiếu đến các phần tử HTML cần tương tác
const textInput = document.getElementById("text-input"); // Ô nhập liệu văn bản
const checkBtn = document.getElementById("check-btn");   // Nút bấm "Check"
const resultDiv = document.getElementById("result");     // Phần tử hiển thị kết quả

// Thêm trình lắng nghe sự kiện (event listener) cho nút Check
// Khi người dùng click vào nút, hàm bên trong sẽ được thực thi
checkBtn.addEventListener("click", function(){
    
    // Lấy giá trị hiện tại mà người dùng đã nhập vào ô input
    const inputValue = textInput.value; 

    // Kiểm tra tính hợp lệ: Nếu người dùng chưa nhập gì (chuỗi rỗng)
    if(inputValue === ""){
        alert("Please input a value"); // Hiển thị hộp thoại cảnh báo
        return; // Dừng việc thực thi hàm ngay lập tức (thoát khỏi hàm)
    }

    // 1. Chuẩn hóa chuỗi dữ liệu đầu vào (Data Cleaning):
    // - .toLowerCase(): Chuyển toàn bộ sang chữ thường để so sánh chính xác (A == a).
    // - .replace(/[^a-z0-9]/g, ''): Sử dụng Regex để tìm và xóa bỏ tất cả các ký tự 
    //   KHÔNG phải là chữ cái (a-z) hoặc số (0-9) (ví dụ: dấu cách, dấu chấm, phẩy...).
    const cleanedValue = inputValue.toLowerCase().replace(/[^a-z0-9]/g, '');

    // 2. Tạo chuỗi đảo ngược từ chuỗi đã chuẩn hóa:
    // - .split(''): Tách chuỗi thành mảng các ký tự (vd: "abc" -> ['a', 'b', 'c']).
    // - .reverse(): Đảo ngược thứ tự các phần tử trong mảng (-> ['c', 'b', 'a']).
    // - .join(''): Nối các phần tử mảng lại thành một chuỗi (-> "cba").
    const reversedValue = cleanedValue.split('').reverse().join('');

    // 3. Kiểm tra Palindrome:
    // So sánh chuỗi đã chuẩn hóa (cleanedValue) với chuỗi đảo ngược (reversedValue)
    if (cleanedValue === reversedValue){
        // Nếu giống nhau: Là từ đối xứng (Palindrome)
        resultDiv.textContent = `${inputValue} is a palindrome`;
    } else {
        // Nếu khác nhau: Không phải từ đối xứng
        resultDiv.textContent = `${inputValue} is not a palindrome`;
    }
});