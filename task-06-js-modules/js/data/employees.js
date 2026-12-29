/**
 * data/employees.js
 * Chi chua du lieu tinh: khoa luu tru localStorage va danh sach nhan vien mau.
 */

export const STORAGE_KEY = "task06_employees";

export const initialEmployees = [
    {
        id: "EMP001",
        fullName: "Nguyễn Văn An",
        email: "an.nguyen@company.com",
        phone: "0901234567",
        department: "IT",
        position: "Lập trình viên Frontend",
        status: "Active"
    },
    {
        id: "EMP002",
        fullName: "Trần Thị Bình",
        email: "binh.tran@company.com",
        phone: "0912345678",
        department: "Nhân sự",
        position: "Chuyên viên Nhân sự",
        status: "Active"
    },
    {
        id: "EMP003",
        fullName: "Lê Minh Cường",
        email: "cuong.le@company.com",
        phone: "0923456789",
        department: "Tài chính",
        position: "Kế toán viên",
        status: "On Leave"
    },
    {
        id: "EMP004",
        fullName: "Phạm Thu Dung",
        email: "dung.pham@company.com",
        phone: "0934567890",
        department: "Marketing",
        position: "Chuyên viên Nội dung",
        status: "Active"
    },
    {
        id: "EMP005",
        fullName: "Hoàng Quốc Em",
        email: "em.hoang@company.com",
        phone: "0945678901",
        department: "Kinh doanh",
        position: "Nhân viên Kinh doanh",
        status: "Inactive"
    }
];
