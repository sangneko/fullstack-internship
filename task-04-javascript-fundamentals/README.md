# Task 04 – JavaScript Fundamentals: Programming Logic

## 1. Cấu trúc thư mục

```text
task-04-javascript-fundamentals/
├── index.html
├── js/
│   ├── main.js
│   ├── employees.js
│   └── employee-functions.js
└── README.md
```

## 2. Cách tổ chức & tái sử dụng Function
- **`js/employees.js`**: Lưu trữ dữ liệu mẫu (`initialEmployees` gồm 10 nhân viên dưới dạng Array of Objects).
- **`js/employee-functions.js`**: Tách riêng các hàm xử lý độc lập (`checkEmployeeStatus`, `getEmployeeInfo`, `calculateEmployeeCount`, `findEmployeeById`, `getEmployeesByDepartment`, `getEmployeesByStatus`, `addEmployee`, `updateEmployee`, `deleteEmployee`, `calculateTotalSalary`, `calculateAverageSalary`). Mỗi hàm nhận dữ liệu đầu vào qua tham số và trả về kết quả mới (không làm biến đổi mảng gốc), giúp dễ tái sử dụng và kiểm thử.
- **`js/main.js`**: Import dữ liệu và các hàm để chạy tuần tự Bài 1 – Bài 6 và 9 chức năng của chương trình Employee Data Management.

## 3. Giải thích Array Methods đã sử dụng
- **`filter()`**: Lọc danh sách nhân viên theo phòng ban (`IT`, `Marketing`), theo trạng thái (`On Leave`), hoặc dùng để xóa nhân viên theo `id` (trả về mảng mới).
- **`find()`**: Tìm một nhân viên cụ thể theo `id` (trả về phần tử đầu tiên khớp điều kiện).
- **`map()`**: Lấy danh sách tên nhân viên (`employeeNames`) và cập nhật thông tin nhân viên theo `id` mà không sửa trực tiếp mảng gốc.
- **`every()`**: Kiểm tra tất cả nhân viên đều có `email` hợp lệ (`true`/`false`).
- **`reduce()`**: Cộng dồn `salary` của toàn bộ nhân viên để tính tổng lương và lương trung bình.

## 4. Cách chạy
1. Mở `task-04-javascript-fundamentals/index.html` bằng **Live Server** trên VS Code (lưu ý: cần chạy qua server cục bộ vì sử dụng ES Modules `type="module"`).
2. Nhấn **F12** &rarr; tab **Console** để xem toàn bộ kết quả.
