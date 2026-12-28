/**
 * storage.js
 * Chi lam nhiem vu doc va ghi danh sach nhan vien voi localStorage.
 */

import { STORAGE_KEY } from "./data/employees.js";

/**
 * Doc danh sach nhan vien tu localStorage.
 * Chi seed du lieu mau khi chua tung co key trong localStorage (raw === null).
 * Neu nguoi dung da xoa het nhan vien thanh mang rong [], giu nguyen [] khi F5.
 * @param {Array<Object>} seedData
 * @returns {Array<Object>}
 */
export function loadEmployees(seedData = []) {
    // Chua tung luu key -> seed data mau lan dau
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
        saveEmployees(seedData);
        return [...seedData]; // copy mang de khong sua truc tiep seedData
    }

    try {
        const parsed = JSON.parse(raw);
        // Chap nhan ca mang rong [] (khi user xoa het NV) -> khong seed lai
        if (Array.isArray(parsed)) {
            return parsed;
        }
        saveEmployees(seedData);
        return [...seedData];
    } catch {
        // JSON loi -> khoi tao lai tu du lieu mau
        saveEmployees(seedData);
        return [...seedData];
    }
}

/**
 * Luu danh sach nhan vien vao localStorage duoi dang JSON.
 * @param {Array<Object>} employees
 */
export function saveEmployees(employees) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}
