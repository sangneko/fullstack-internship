# Fullstack Internship

Repository lưu trữ mã nguồn thực hành trong quá trình thực tập Fullstack, bao gồm các bài tập xây dựng giao diện web từ HTML5 thuần đến CSS3 Responsive.

---

## 1. Tổng hợp tiến độ (theo Notion)

| Task | Tên công việc | Priority | Status | Progress | LeadTime | Pull Request | Preview (GitHub Pages) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task 02** | Xây dựng trang quản lý nhân viên bằng HTML thuần | High | Done | 100% | 28/11/2026 | [PR #1](https://github.com/sangneko/fullstack-internship/pull/1) | [Xem demo](https://sangneko.github.io/fullstack-internship/task-02-html-employee-management/) |
| **Task 03** | TASK 03 – CSS Fundamentals: Styling & Layout | High | Done | 100% | 05/12/2026 | [PR #3](https://github.com/sangneko/fullstack-internship/pull/3) | [Xem demo](https://sangneko.github.io/fullstack-internship/task-03-css-fundamentals/) |

---

## 2. Chi tiết từng Task & Báo cáo đi kèm

### Task 02 — Xây dựng trang quản lý nhân viên bằng HTML thuần
- **Thư mục**: [`task-02-html-employee-management/`](https://github.com/sangneko/fullstack-internship/tree/main/task-02-html-employee-management)
- **Nội dung thực hành**:
  - Sử dụng HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `footer`).
  - Điều hướng nội bộ tới các section: `Dashboard`, `Add Employee`, `Employees`, `Departments`, `Reports`.
  - Form thêm nhân viên mới với `<fieldset>`, `<legend>` cho nhóm `Gender` và thuộc tính `required` cho các trường bắt buộc.
  - Bảng danh sách nhân viên có `<caption>` và `scope="col"` cho các thẻ `<th>`.
- **Báo cáo đã nộp trên Notion**:
  - Báo cáo kết quả Task 2 `employee-management`.
  - Báo cáo vì sao `border`, `cellpadding`, `cellspacing` không còn được khuyên dùng trong HTML5.

### Task 03 — CSS Fundamentals: Styling & Layout
- **Thư mục**: [`task-03-css-fundamentals/`](https://github.com/sangneko/fullstack-internship/tree/main/task-03-css-fundamentals)
- **Nội dung thực hành**:
  - Tách riêng hoàn toàn HTML (`index.html`) và CSS (`css/style.css`), sử dụng CSS3 thuần (không dùng Inline CSS, JavaScript, Bootstrap hay Tailwind CSS).
  - Giao diện hoàn chỉnh gồm 6 phần: Header, Sidebar, Main Content (Tổng quan, Form thêm nhân viên, Bảng danh sách nhân viên, Phòng ban, Báo cáo) và Footer.
  - Áp dụng **CSS Grid** cho bố cục tổng thể và **Flexbox** cho các thành phần bên trong; xử lý `overflow-x: auto` cho bảng trên màn hình nhỏ.
  - Thiết kế **Responsive Mobile-first**, tương thích trên Mobile, Tablet và Desktop, kèm trạng thái `:hover` và `:focus`.
- **Báo cáo đã nộp trên Notion**:
  - Báo Cáo TASK 03 – CSS Fundamentals, Box Model, Layout, Styling & Responsive Design (kèm hình ảnh minh họa và screenshot Desktop/Mobile).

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
└── README.md
```

---

## 4. Hướng dẫn chạy dự án tại máy (Local)

1. Clone repository về máy:
   ```bash
   git clone https://github.com/sangneko/fullstack-internship.git
   ```
2. Di chuyển vào thư mục của task muốn xem (`task-02-html-employee-management` hoặc `task-03-css-fundamentals`).
3. Mở trực tiếp file `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trên VS Code.
