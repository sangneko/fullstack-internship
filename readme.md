# Fullstack Internship

> **VI:** Repository lưu trữ mã nguồn thực hành trong quá trình thực tập Fullstack, bao gồm các bài tập xây dựng giao diện web từ HTML5 thuần đến CSS3 Responsive.  
> **EN:** Repository storing practical exercises during the Fullstack Internship, covering web UI development from semantic HTML5 to responsive CSS3.

---

## 1. Tổng hợp tiến độ / Progress Summary (Notion)

| Task | Tên công việc / Task Name | Priority | Status | Progress | LeadTime | Pull Request | Preview (GitHub Pages) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task 02** | Xây dựng trang quản lý nhân viên bằng HTML thuần *(HTML Employee Management)* | High | Done | 100% | 28/11/2026 | [PR #1](https://github.com/sangneko/fullstack-internship/pull/1) | [Demo](https://sangneko.github.io/fullstack-internship/task-02-html-employee-management/) |
| **Task 03** | CSS Fundamentals: Styling & Layout | High | Done | 100% | 05/12/2026 | [PR #3](https://github.com/sangneko/fullstack-internship/pull/3) | [Demo](https://sangneko.github.io/fullstack-internship/task-03-css-fundamentals/) |
| **Task 04** | JavaScript Fundamentals: Programming Logic | High | Done | 100% | 09/12/2026 | [PR #4](https://github.com/sangneko/fullstack-internship/pull/4) | [Demo](https://sangneko.github.io/fullstack-internship/task-04-javascript-fundamentals/) |

---

## 2. Chi tiết từng Task / Task Details & Reports

### Task 02 — HTML Employee Management
- **Thư mục / Folder**: [`task-02-html-employee-management/`](https://github.com/sangneko/fullstack-internship/tree/main/task-02-html-employee-management)
- **Nội dung thực hành / Implementation**:
  - **VI:** Sử dụng HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `footer`), điều hướng nội bộ (`Dashboard`, `Add Employee`, `Employees`, `Departments`, `Reports`), Form với `<fieldset>`, `<legend>`, `required`, và Bảng với `<caption>`, `scope="col"`.
  - **EN:** Built with semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`), internal navigation, Form using `<fieldset>`, `<legend>`, `required`, and Table with `<caption>` and `scope="col"`.
- **Báo cáo trên Notion / Notion Reports**:
  - Báo cáo kết quả Task 2 `employee-management`.
  - Báo cáo vì sao `border`, `cellpadding`, `cellspacing` không còn được khuyên dùng trong HTML5.

### Task 03 — CSS Fundamentals: Styling & Layout
- **Thư mục / Folder**: [`task-03-css-fundamentals/`](https://github.com/sangneko/fullstack-internship/tree/main/task-03-css-fundamentals)
- **Nội dung thực hành / Implementation**:
  - **VI:** Tách riêng HTML (`index.html`) và CSS (`css/style.css`), dùng CSS3 thuần (không Inline CSS, không JS, không Bootstrap/Tailwind). Dựng bố cục 6 phần bằng **CSS Grid** & **Flexbox**, xử lý `overflow-x: auto` cho bảng và thiết kế **Responsive Mobile-first** (Mobile, Tablet, Desktop) kèm `:hover`, `:focus`.
  - **EN:** Separated HTML (`index.html`) and pure CSS3 (`css/style.css`) with no inline CSS, JS, or UI frameworks. Built a 6-part layout using **CSS Grid** & **Flexbox**, `overflow-x: auto` for responsive tables, and **Mobile-first** breakpoints with `:hover` and `:focus` states.
- **Báo cáo trên Notion / Notion Reports**:
  - Báo Cáo TASK 03 – CSS Fundamentals, Box Model, Layout, Styling & Responsive Design (kèm hình ảnh minh họa và screenshot Desktop/Mobile).

### Task 04 — JavaScript Fundamentals: Programming Logic
- **Thư mục / Folder**: [`task-04-javascript-fundamentals/`](https://github.com/sangneko/fullstack-internship/tree/main/task-04-javascript-fundamentals)
- **Nội dung thực hành / Implementation**:
  - **VI:** Xử lý logic dữ liệu nhân viên bằng Vanilla JavaScript (ES Modules), tách riêng `employees.js`, `employee-functions.js`, `main.js`. Hoàn thành Bài 1 – Bài 6 và 9 chức năng Employee Data Management trên Console.
  - **EN:** Implemented employee data logic in Vanilla JS (ES Modules), separated into `employees.js`, `employee-functions.js`, and `main.js`. Completed Exercises 1–6 and 9 Employee Data Management features on Console.
- **Báo cáo trên Notion / Notion Reports**:
  - Báo Cáo TASK 04 – JavaScript Fundamentals: Programming Logic (kèm 7 infographic và ảnh kết quả Console).

---

## 3. Cấu trúc thư mục / Folder Structure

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
│   ├── js/
│   │   ├── main.js
│   │   ├── employees.js
│   │   └── employee-functions.js
│   └── README.md
└── README.md
```

---

## 4. Hướng dẫn chạy tại máy / Run Locally

1. Clone repository:
   ```bash
   git clone https://github.com/sangneko/fullstack-internship.git
   ```
2. Mở trực tiếp `index.html` trong thư mục từng task bằng trình duyệt (hoặc dùng **Live Server** trên VS Code).  
   *(Open `index.html` inside each task folder directly in your browser, or use **Live Server** in VS Code.)*
