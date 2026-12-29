/**
 * form.js
 * Quan ly DOM cua bieu mau nhan vien: doc du lieu, fill form khi Sua,
 * chuyen doi che do Them - Sua va hien/an thong bao loi.
 */

const form = document.getElementById("employee-form");
const formTitle = document.getElementById("form-title");
const formError = document.getElementById("form-error");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

const idInput = document.getElementById("employee-id");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const departmentInput = document.getElementById("department");
const positionInput = document.getElementById("position");
const statusInput = document.getElementById("status");

/**
 * Doc gia tri tu cac o input tren form va loai bo khoang trang thua.
 * @returns {Object}
 */
export function getFormData() {
    return {
        id: idInput.value.trim(),
        fullName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        department: departmentInput.value,
        position: positionInput.value.trim(),
        status: statusInput.value
    };
}

/**
 * Hien thi thong bao loi validate tren form.
 * @param {string} message
 */
export function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
}

/**
 * An thong bao loi tren form.
 */
export function clearError() {
    formError.textContent = "";
    formError.hidden = true;
}

/**
 * Dien du lieu nhan vien vao form va chuyen sang che do Sua (khoa o Ma NV).
 * @param {Object} employee
 */
export function fillFormForEdit(employee) {
    idInput.value = employee.id;
    idInput.disabled = true;
    nameInput.value = employee.fullName;
    emailInput.value = employee.email;
    phoneInput.value = employee.phone;
    departmentInput.value = employee.department;
    positionInput.value = employee.position;
    statusInput.value = employee.status;

    formTitle.textContent = `Cập Nhật Nhân Viên (${employee.id})`;
    submitBtn.textContent = "Cập nhật";
    cancelEditBtn.hidden = false;
    clearError();
    form.scrollIntoView({ behavior: "smooth" });
}

/**
 * Thoat che do Sua (KHONG goi form.reset() de dung an toan trong su kien "reset").
 */
export function exitEditMode() {
    idInput.disabled = false;
    formTitle.textContent = "Thêm Nhân Viên Mới";
    submitBtn.textContent = "Lưu nhân viên";
    cancelEditBtn.hidden = true;
    clearError();
}

/**
 * Xoa trang cac o input va dua form ve che do Them moi ban dau.
 */
export function resetForm() {
    form.reset();
    exitEditMode();
}
