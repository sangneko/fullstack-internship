/**
 * storage.js
 * Quan ly luu tru du lieu nhan vien bang localStorage.
 */

const STORAGE_KEY = "task05_employees";

/**
 * Doc danh sach nhan vien tu localStorage.
 * Chi seed du lieu mau (seedData) khi localStorage trong hoac du lieu khong hop le.
 * @param {Array<Object>} seedData - Danh sach nhan vien mau ban dau
 * @returns {Array<Object>} Danh sach nhan vien
 */
export function loadEmployees(seedData = []) {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        saveEmployees(seedData);
        return [...seedData];
    }

    try {
        const parsed = JSON.parse(raw);
        // Chi can la mang hop le (ke ca mang rong [] khi da xoa het NV) thi giu nguyen, khong seed lai
        if (Array.isArray(parsed)) {
            return parsed;
        }
        // Neu mang rong hoac sai dinh dang thi khoi tao lai tu du lieu mau
        saveEmployees(seedData);
        return [...seedData];
    } catch {
        // Neu JSON bi loi thi reset ve du lieu mau
        saveEmployees(seedData);
        return [...seedData];
    }
}

/**
 * Luu danh sach nhan vien hien tai vao localStorage duoi dang chuoi JSON.
 * @param {Array<Object>} employees - Danh sach nhan vien can luu
 */
export function saveEmployees(employees) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}
