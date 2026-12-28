/**
 * main.js
 * Nhac truong cua ung dung: giu state, gan event va goi cac module khac.
 * Khong chua logic validate, khong chua logic filter, khong tu tao <tr>.
 */

import { initialEmployees } from "./data/employees.js";
import { loadEmployees, saveEmployees } from "./storage.js";
import { validateEmployee } from "./validate.js";
import { filterEmployees } from "./filter.js";
import { renderEmployees, renderStats } from "./render.js";
import {
    getFormData,
    showError,
    clearError,
    fillFormForEdit,
    exitEditMode,
    resetForm
} from "./form.js";

// State cua ung dung
let employees = loadEmployees(initialEmployees);
let editingId = null;

// Cac phan tu DOM de gan event
const form = document.getElementById("employee-form");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const searchInput = document.getElementById("search-input");
const filterDepartment = document.getElementById("filter-department");
const filterStatus = document.getElementById("filter-status");
const tableBody = document.getElementById("employee-table-body");

/**
 * Loc du lieu theo bo loc hien tai roi cap nhat thong ke va bang.
 */
function refreshUI() {
    const filtered = filterEmployees(employees, {
        keyword: searchInput.value,
        department: filterDepartment.value,
        status: filterStatus.value
    });

    renderStats(employees);
    renderEmployees(filtered, tableBody);
}

// Submit form: Them moi hoac Cap nhat nhan vien
form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const employeeData = getFormData();
    const errorMessage = validateEmployee(employeeData, employees, editingId);
    if (errorMessage) {
        showError(errorMessage);
        return;
    }

    if (editingId) {
        // Sua: dung map() tao mang moi, chi cap nhat dung NV co id === editingId
        employees = employees.map((emp) =>
            emp.id === editingId ? { ...emp, ...employeeData, id: editingId } : emp
        );
    } else {
        // Them: dung spread (...) tao mang moi, khong mutate mang cu
        employees = [...employees, employeeData];
    }

    saveEmployees(employees);
    editingId = null;
    resetForm();
    refreshUI();
});

// Nut Lam moi (reset): thoat che do Sua (khong goi form.reset() trong su kien nay)
form.addEventListener("reset", () => {
    editingId = null;
    exitEditMode();
});

// Nut Huy sua: xoa trang form va thoat che do Sua
cancelEditBtn.addEventListener("click", () => {
    editingId = null;
    resetForm();
});

// Event Delegation cho nut Sua / Xoa trong bang
tableBody.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === "edit") {
        const target = employees.find((emp) => emp.id === id);
        if (!target) return;

        editingId = target.id;
        fillFormForEdit(target);
    }

    if (action === "delete") {
        const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa nhân viên ${id}?`);
        if (!confirmed) return;

        employees = employees.filter((emp) => emp.id !== id);
        saveEmployees(employees);

        if (editingId === id) {
            editingId = null;
            resetForm();
        }
        refreshUI();
    }
});

// Su kien tim kiem va loc
searchInput.addEventListener("input", refreshUI);
filterDepartment.addEventListener("change", refreshUI);
filterStatus.addEventListener("change", refreshUI);

// Render lan dau khi mo trang
refreshUI();
