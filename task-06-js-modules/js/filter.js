/**
 * filter.js
 * Pure function tim kiem va loc danh sach nhan vien.
 * KHONG dung DOM, khong lam bien doi mang goc.
 */

/**
 * Loc danh sach nhan vien theo tu khoa (ma/ten), phong ban va trang thai.
 * @param {Array<Object>} employees
 * @param {{ keyword?: string, department?: string, status?: string }} criteria
 * @returns {Array<Object>} Mang moi gom cac nhan vien thoa dieu kien
 */
export function filterEmployees(employees, { keyword = "", department = "all", status = "all" } = {}) {
    // Chuan hoa tu khoa de tim kiem khong phan biet hoa/thuong
    const normalizedKeyword = keyword.trim().toLowerCase();

    // Dung filter() tra ve mang moi, khong sua mang employees goc
    return employees.filter((emp) => {
        const matchesKeyword =
            normalizedKeyword === "" ||
            emp.id.toLowerCase().includes(normalizedKeyword) ||
            emp.fullName.toLowerCase().includes(normalizedKeyword);

        // "all" nghia la khong loc theo tieu chi do
        const matchesDepartment = department === "all" || emp.department === department;
        const matchesStatus = status === "all" || emp.status === status;

        return matchesKeyword && matchesDepartment && matchesStatus;
    });
}
