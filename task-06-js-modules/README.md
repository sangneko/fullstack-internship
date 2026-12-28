# Task 06 — JS Modules Refactor

Giữ nguyên toàn bộ chức năng ứng dụng Quản lý nhân viên của Task 05, nhưng tách phần JavaScript thành các module riêng, mỗi file đảm nhận đúng 1 trách nhiệm (dùng ES Modules `import` / `export`, không React, không Vite, không thư viện ngoài).

## 1. Cách chạy

- **Local**: Mở `task-06-js-modules/index.html` bằng extension **Live Server** trên VS Code (do dùng `type="module"`, không mở trực tiếp bằng `file://`).
- **GitHub Pages**: `https://sangneko.github.io/fullstack-internship/task-06-js-modules/` *(hoạt động sau khi PR được merge vào `main`)*.

## 2. Sơ đồ module (file nào import file nào)

```text
index.html (<script type="module" src="js/main.js">)
 └── js/main.js                  (chỉ gắn event và điều phối)
      ├── js/data/employees.js   (STORAGE_KEY + dữ liệu mẫu ban đầu)
      ├── js/storage.js          (load/save localStorage)
      │    └── import STORAGE_KEY từ ./data/employees.js
      ├── js/validate.js         (pure: kiểm tra rỗng, email, trùng mã — không đụng DOM)
      ├── js/filter.js           (pure: tìm kiếm tên/mã + lọc phòng ban, trạng thái — không đụng DOM)
      ├── js/render.js           (vẽ bảng bằng createElement/textContent + cập nhật Stats)
      └── js/form.js             (đọc form, fill form khi Sửa, bật/tắt mode Thêm–Sửa, lỗi)
```

## 3. Những gì đã tách so với Task 05

| Task 05 | Task 06 |
| :--- | :--- |
| `js/employees.js` chỉ chứa dữ liệu mẫu | `js/data/employees.js` chứa cả `STORAGE_KEY` và `initialEmployees` |
| `STORAGE_KEY` khai báo trong `storage.js` | `storage.js` import `STORAGE_KEY` từ `data/employees.js` |
| `isValidEmail` và `validateEmployeeInput` nằm trong `main.js` | Tách sang `js/validate.js` (pure function, không đụng DOM) |
| `getFilteredEmployees` nằm trong `main.js` | Tách sang `js/filter.js` (pure function, không đụng DOM) |
| Đọc form, fill form, `resetFormMode`, `showError`/`clearError` nằm trong `main.js` | Tách sang `js/form.js` (`exitEditMode` tách khỏi `resetForm` để tránh lặp vô hạn khi bấm Làm mới) |
| `main.js` vừa giữ logic vừa gắn event | `main.js` chỉ còn giữ state tối thiểu, gắn event và gọi các module khác |
