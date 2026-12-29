/**
 * validate.js
 * Pure functions kiem tra du lieu nhan vien.
 * KHONG dung DOM, chi nhan input va tra ve ket qua.
 */

/**
 * Kiem tra dinh dang email hop le.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
    // Kiem tra co dang chu@tenmien.duoi va khong chua khoang trang
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Kiem tra du lieu mot nhan vien truoc khi them moi hoac cap nhat.
 * @param {Object} data - Du lieu form da trim
 * @param {Array<Object>} employees - Danh sach nhan vien hien tai
 * @param {string|null} editingId - Ma NV dang sua (null neu dang them moi)
 * @returns {string|null} Thong bao loi hoac null neu hop le
 */
export function validateEmployee(data, employees, editingId = null) {
    if (!data.id || !data.fullName || !data.email || !data.phone || !data.department || !data.position || !data.status) {
        return "Vui lòng điền đầy đủ tất cả các trường bắt buộc.";
    }

    if (!isValidEmail(data.email)) {
        return "Email không đúng định dạng (VD: ten@company.com).";
    }

    // Chi kiem tra trung ma khi them moi (luc sua ma NV da bi khoa)
    if (!editingId && employees.some((emp) => emp.id.toLowerCase() === data.id.toLowerCase())) {
        return `Mã nhân viên "${data.id}" đã tồn tại. Vui lòng nhập mã khác.`;
    }

    return null;
}
