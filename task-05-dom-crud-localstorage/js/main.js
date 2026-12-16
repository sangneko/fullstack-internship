import { initialEmployees } from "./employees.js";
import { loadEmployees, saveEmployees } from "./storage.js";
import { renderEmployees, renderStats } from "./render.js";

// Trang thai ung dung
let employees = loadEmployees(initialEmployees);
let editingId = null;

// Cac phan tu DOM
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

const searchInput = document.getElementById("search-input");
const filterDepartment = document.getElementById("filter-department");
const filterStatus = document.getElementById("filter-status");
const tableBody = document.getElementById("employee-table-body");

function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
}

function clearError() {
    formError.textContent = "";
    formError.hidden = true;
}

function resetFormMode() {
    editingId = null;
    form.reset();
    idInput.disabled = false;
    formTitle.textContent = "Thêm Nhân Viên Mới";
    submitBtn.textContent = "Lưu nhân viên";
    cancelEditBtn.hidden = true;
    clearError();
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateEmployeeInput(data) {
    if (!data.id || !data.fullName || !data.email || !data.phone || !data.department || !data.position) {
        return "Vui lòng điền đầy đủ tất cả các trường bắt buộc.";
    }
    if (!isValidEmail(data.email)) {
        return "Email không đúng định dạng (VD: ten@company.com).";
    }
    // Kiem tra trung ma NV khi dang them moi
    if (!editingId && employees.some((emp) => emp.id.toLowerCase() === data.id.toLowerCase())) {
        return `Mã nhân viên "${data.id}" đã tồn tại. Vui lòng nhập mã khác.`;
    }
    return null;
}

function getFilteredEmployees() {
    const keyword = searchInput.value.trim().toLowerCase();
    const dept = filterDepartment.value;
    const status = filterStatus.value;

    return employees.filter((emp) => {
        const matchesKeyword =
            emp.id.toLowerCase().includes(keyword) ||
            emp.fullName.toLowerCase().includes(keyword);
        const matchesDept = dept === "all" || emp.department === dept;
        const matchesStatus = status === "all" || emp.status === status;
        return matchesKeyword && matchesDept && matchesStatus;
    });
}

function refreshUI() {
    renderStats(employees);
    renderEmployees(getFilteredEmployees(), tableBody);
}

// Xu ly Them / Cap nhat nhan vien
form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const employeeData = {
        id: idInput.value.trim(),
        fullName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        department: departmentInput.value,
        position: positionInput.value.trim(),
        status: statusInput.value
    };

    const errorMessage = validateEmployeeInput(employeeData);
    if (errorMessage) {
        showError(errorMessage);
        return;
    }

    if (editingId) {
        employees = employees.map((emp) =>
            emp.id === editingId ? { ...emp, ...employeeData, id: editingId } : emp
        );
    } else {
        employees = [...employees, employeeData];
    }

    saveEmployees(employees);
    resetFormMode();
    refreshUI();
});

form.addEventListener("reset", () => {
    clearError();
});

cancelEditBtn.addEventListener("click", () => {
    resetFormMode();
});

// Xu ly nut Sua / Xoa bang Event Delegation tren tbody
tableBody.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "edit") {
        const target = employees.find((emp) => emp.id === id);
        if (!target) return;

        editingId = target.id;
        idInput.value = target.id;
        idInput.disabled = true;
        nameInput.value = target.fullName;
        emailInput.value = target.email;
        phoneInput.value = target.phone;
        departmentInput.value = target.department;
        positionInput.value = target.position;
        statusInput.value = target.status;

        formTitle.textContent = `Cập Nhật Nhân Viên (${target.id})`;
        submitBtn.textContent = "Cập nhật";
        cancelEditBtn.hidden = false;
        clearError();
        form.scrollIntoView({ behavior: "smooth" });
    }

    if (action === "delete") {
        const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa nhân viên ${id}?`);
        if (!confirmed) return;

        employees = employees.filter((emp) => emp.id !== id);
        saveEmployees(employees);

        if (editingId === id) {
            resetFormMode();
        }
        refreshUI();
    }
});

// Xu ly Search & Filter
searchInput.addEventListener("input", refreshUI);
filterDepartment.addEventListener("change", refreshUI);
filterStatus.addEventListener("change", refreshUI);

// Khoi tao giao dien lan dau
refreshUI();
