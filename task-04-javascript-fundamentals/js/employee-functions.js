// Cac ham xu ly du lieu nhan vien (reusable functions)

// Bai 2: Kiem tra trang thai nhan vien
export function checkEmployeeStatus(status) {
    if (status === "Active") {
        return "Nhan vien dang lam viec binh thuong.";
    } else if (status === "On Leave") {
        return "Nhan vien dang nghi phep.";
    } else if (status === "Inactive") {
        return "Nhan vien da ngung hoat dong.";
    }
    return "Trang thai khong hop le.";
}

// Bai 4: Lay thong tin chi tiet mot nhan vien
export function getEmployeeInfo(employee) {
    if (!employee) return "Khong tim thay nhan vien.";
    return `${employee.id} - ${employee.fullName} | ${employee.department} (${employee.position}) | Trang thai: ${employee.status} | Luong: ${employee.salary.toLocaleString("vi-VN")} VND`;
}

// Bai 4 & Muc 4.8: Dem tong so nhan vien
export function calculateEmployeeCount(list) {
    return list.length;
}

// Bai 4 & Muc 4.3: Tim nhan vien theo ID
export function findEmployeeById(list, id) {
    return list.find((emp) => emp.id === id);
}

// Bai 4 & Muc 4.6: Loc nhan vien theo phong ban
export function getEmployeesByDepartment(list, department) {
    return list.filter((emp) => emp.department === department);
}

// Muc 4.7: Loc nhan vien theo trang thai
export function getEmployeesByStatus(list, status) {
    return list.filter((emp) => emp.status === status);
}

// Muc 4.2: Them nhan vien moi (dung ... de tao mang moi, khong sua mang goc)
export function addEmployee(list, newEmployee) {
    const exists = findEmployeeById(list, newEmployee.id);
    if (exists) {
        console.warn(`Ma nhan vien ${newEmployee.id} da ton tai!`);
        return list;
    }
    return [...list, newEmployee];
}

// Muc 4.4: Cap nhat thong tin nhan vien theo ID
export function updateEmployee(list, id, updatedFields) {
    return list.map((emp) =>
        emp.id === id ? { ...emp, ...updatedFields } : emp
    );
}

// Muc 4.5: Xoa nhan vien theo ID
export function deleteEmployee(list, id) {
    return list.filter((emp) => emp.id !== id);
}

// Bai 6 & Muc 4.9: Tinh tong luong bang reduce()
export function calculateTotalSalary(list) {
    return list.reduce((total, emp) => total + emp.salary, 0);
}

// Muc 4.9: Tinh luong trung binh
export function calculateAverageSalary(list) {
    if (list.length === 0) return 0;
    return Math.round(calculateTotalSalary(list) / list.length);
}
