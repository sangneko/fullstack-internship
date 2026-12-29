# Fullstack Internship

Repository lưu trữ mã nguồn thực hành trong quá trình thực tập Fullstack, bao gồm các bài tập xây dựng giao diện web từ HTML5 thuần đến CSS3 Responsive và JavaScript.

---

## 1. Tổng hợp tiến độ (theo Notion)

| Task | Tên công việc | Priority | Status | Progress | LeadTime | Pull Request | Preview (GitHub Pages) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task 02** | Xây dựng trang quản lý nhân viên bằng HTML thuần | High | Done | 100% | 28/11/2026 | [PR #1](https://github.com/sangneko/fullstack-internship/pull/1) | [Demo](https://sangneko.github.io/fullstack-internship/task-02-html-employee-management/) |
| **Task 03** | CSS Fundamentals: Styling & Layout | High | Done | 100% | 05/12/2026 | [PR #3](https://github.com/sangneko/fullstack-internship/pull/3) | [Demo](https://sangneko.github.io/fullstack-internship/task-03-css-fundamentals/) |
| **Task 04** | JavaScript Fundamentals: Programming Logic | High | Done | 100% | 09/12/2026 | [PR #4](https://github.com/sangneko/fullstack-internship/pull/4) | [Demo](https://sangneko.github.io/fullstack-internship/task-04-javascript-fundamentals/) |
| **Task 05** | DOM CRUD + localStorage | High | Done | 100% | 16/12/2026 | [PR #5](https://github.com/sangneko/fullstack-internship/pull/5) | [Demo](https://sangneko.github.io/fullstack-internship/task-05-dom-crud-localstorage/) |
| **Task 06** | JS Modules Refactor | High | In Progress | - | - | - | [Demo](https://sangneko.github.io/fullstack-internship/task-06-js-modules/) |

---

## 2. Chi tiết từng Task & Báo cáo đi kèm

### Task 02 — Xây dựng trang quản lý nhân viên bằng HTML thuần
- **Thư mục**: [`task-02-html-employee-management/`](https://github.com/sangneko/fullstack-internship/tree/main/task-02-html-employee-management)
- **Nội dung thực hành**:
  - Sử dụng HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `footer`), điều hướng nội bộ (`Dashboard`, `Add Employee`, `Employees`, `Departments`, `Reports`).
  - Form với `<fieldset>`, `<legend>`, `required` và Bảng danh sách với `<caption>`, `scope="col"`.
- **Báo cáo trên Notion**:
  - Báo cáo kết quả Task 2 `employee-management`.
  - Báo cáo vì sao `border`, `cellpadding`, `cellspacing` không còn được khuyên dùng trong HTML5.

### Task 03 — CSS Fundamentals: Styling & Layout
- **Thư mục**: [`task-03-css-fundamentals/`](https://github.com/sangneko/fullstack-internship/tree/main/task-03-css-fundamentals)
- **Nội dung thực hành**:
  - Tách riêng HTML (`index.html`) và CSS (`css/style.css`), dùng CSS3 thuần (không Inline CSS, không JS, không Bootstrap/Tailwind).
  - Dựng bố cục 6 phần bằng **CSS Grid** & **Flexbox**, xử lý `overflow-x: auto` cho bảng và thiết kế **Responsive Mobile-first** (Mobile, Tablet, Desktop) kèm `:hover`, `:focus`.
- **Báo cáo trên Notion**:
  - Báo Cáo TASK 03 – CSS Fundamentals, Box Model, Layout, Styling & Responsive Design (kèm hình ảnh minh họa và screenshot Desktop/Mobile).

### Task 04 — JavaScript Fundamentals: Programming Logic
- **Thư mục**: [`task-04-javascript-fundamentals/`](https://github.com/sangneko/fullstack-internship/tree/main/task-04-javascript-fundamentals)
- **Nội dung thực hành**:
  - Xử lý logic dữ liệu nhân viên bằng Vanilla JavaScript (ES Modules), tách riêng `employees.js`, `employee-functions.js`, `main.js`.
  - Hoàn thành Bài 1 – Bài 6 và 9 chức năng Employee Data Management trên Console.
- **Báo cáo trên Notion**:
  - Báo Cáo TASK 04 – JavaScript Fundamentals: Programming Logic (kèm 7 infographic và ảnh kết quả Console).

### Task 05 — DOM CRUD + localStorage
- **Thư mục**: [`task-05-dom-crud-localstorage/`](https://github.com/sangneko/fullstack-internship/tree/main/task-05-dom-crud-localstorage)
- **Nội dung thực hành**:
  - Biến giao diện Employee Management (Task 03) thành ứng dụng web tương tác hoàn chỉnh bằng Vanilla JS (ES Modules).
  - Thêm / Sửa / Xóa / Tìm kiếm / Lọc nhân viên theo phòng ban & trạng thái; lưu trữ dữ liệu bền vững với `localStorage` (F5 không mất dữ liệu).
  - Render DOM an toàn bằng `createElement` và `textContent` (chống XSS).

### Task 06 — JS Modules Refactor
- **Thư mục**: [`task-06-js-modules/`](https://github.com/sangneko/fullstack-internship/tree/main/task-06-js-modules)
- **Nội dung thực hành**:
  - Giữ nguyên toàn bộ hành vi Task 05, tách code JavaScript thành 7 ES Modules đúng trách nhiệm (`data/employees.js`, `storage.js`, `validate.js`, `filter.js`, `render.js`, `form.js`, `main.js`).
  - `validate.js` và `filter.js` là pure functions (không đụng DOM).

---

## 3. Cấu trúc thư mục

```text
fullstack-internship/
├── task-02-html-employee-management/
│   └── index.html
├── task-03-css-fundamentals/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── assets/
├── task-04-javascript-fundamentals/
│   ├── index.html
│   └── js/
│       ├── main.js
│       ├── employees.js
│       └── employee-functions.js
├── task-05-dom-crud-localstorage/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── employees.js
│       ├── storage.js
│       ├── render.js
│       └── main.js
├── task-06-js-modules/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── README.md
│   └── js/
│       ├── data/
│       │   └── employees.js
│       ├── storage.js
│       ├── validate.js
│       ├── filter.js
│       ├── render.js
│       ├── form.js
│       └── main.js
└── README.md
```

---

## 4. Hướng dẫn chạy tại máy (Local)

1. Clone repository:
   ```bash
   git clone https://github.com/sangneko/fullstack-internship.git
   ```
2. Mở trực tiếp `index.html` trong thư mục từng task bằng trình duyệt (hoặc dùng **Live Server** trên VS Code).
