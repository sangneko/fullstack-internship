import { initialEmployees } from "./employees.js";
import {
    checkEmployeeStatus,
    getEmployeeInfo,
    calculateEmployeeCount,
    findEmployeeById,
    getEmployeesByDepartment,
    getEmployeesByStatus,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    calculateTotalSalary,
    calculateAverageSalary
} from "./employee-functions.js";

// ==========================================================
// PHAN 3: BAI TAP THUC HANH (BAI 1 -> BAI 6)
// ==========================================================

console.log("=== BAI 1: VARIABLES & DATA TYPES ===");
const empId = "EMP001";
const empName = "Nguyen Van An";
const empAge = 26;
const isEmpActive = true;
let empNote = null;
console.log({ empId, empName, empAge, isEmpActive, empNote });

console.log("\n=== BAI 2: CONDITIONS ===");
console.log("Active:", checkEmployeeStatus("Active"));
console.log("On Leave:", checkEmployeeStatus("On Leave"));
console.log("Inactive:", checkEmployeeStatus("Inactive"));

console.log("\n=== BAI 3: LOOPS (10 NHAN VIEN) ===");
let loopCount = 0;
for (let i = 0; i < initialEmployees.length; i++) {
    console.log(`${i + 1}. ${getEmployeeInfo(initialEmployees[i])}`);
    loopCount++;
}
console.log("Tong so nhan vien (dem bang loop):", loopCount);

console.log("\n=== BAI 4: FUNCTIONS ===");
console.log("Thong tin EMP002:", getEmployeeInfo(findEmployeeById(initialEmployees, "EMP002")));
console.log("Tong so nhan vien:", calculateEmployeeCount(initialEmployees));
console.log("Nhan vien phong IT:", getEmployeesByDepartment(initialEmployees, "IT"));

console.log("\n=== BAI 5: ARRAY & OBJECT ===");
console.table(initialEmployees);

console.log("\n=== BAI 6: ARRAY METHODS ===");
const itEmployees = initialEmployees.filter((emp) => emp.department === "IT");
console.log("1. filter() - Phong IT:", itEmployees);

const foundEmp = initialEmployees.find((emp) => emp.id === "EMP003");
console.log("2. find() - Tim EMP003:", foundEmp);

const employeeNames = initialEmployees.map((emp) => emp.fullName);
console.log("3. map() - Danh sach ten:", employeeNames);

const allHaveEmail = initialEmployees.every((emp) => Boolean(emp.email));
console.log("4. every() - Tat ca co email?", allHaveEmail);

const totalSalary = initialEmployees.reduce((sum, emp) => sum + emp.salary, 0);
console.log("5. reduce() - Tong luong:", totalSalary.toLocaleString("vi-VN"), "VND");

// ==========================================================
// PHAN 4: EMPLOYEE DATA MANAGEMENT (9 YEU CAU)
// ==========================================================

console.log("\n=== PHAN 4: EMPLOYEE DATA MANAGEMENT ===");

// 1. Khoi tao danh sach nhan vien
let employees = [...initialEmployees];
console.log("1. Khoi tao:", calculateEmployeeCount(employees), "nhan vien");

// 2. Them nhan vien moi
employees = addEmployee(employees, {
    id: "EMP011",
    fullName: "Truong Minh Khang",
    email: "khang.truong@company.com",
    department: "IT",
    position: "DevOps Engineer",
    status: "Active",
    salary: 25000000
});
console.log("2. Sau khi them EMP011:", calculateEmployeeCount(employees), "nhan vien");

// 3. Tim kiem nhan vien theo ID
console.log("3. Tim EMP011:", getEmployeeInfo(findEmployeeById(employees, "EMP011")));

// 4. Cap nhat thong tin nhan vien
employees = updateEmployee(employees, "EMP011", { salary: 27000000, position: "Senior DevOps" });
console.log("4. Sau khi cap nhat EMP011:", getEmployeeInfo(findEmployeeById(employees, "EMP011")));

// 5. Xoa nhan vien
employees = deleteEmployee(employees, "EMP005");
console.log("5. Sau khi xoa EMP005:", calculateEmployeeCount(employees), "nhan vien");

// 6. Loc nhan vien theo phong ban
console.log("6. Loc phong Marketing:", getEmployeesByDepartment(employees, "Marketing"));

// 7. Loc nhan vien theo trang thai
console.log("7. Loc trang thai On Leave:", getEmployeesByStatus(employees, "On Leave"));

// 8. Dem tong so nhan vien
console.log("8. Tong so nhan vien hien tai:", calculateEmployeeCount(employees));

// 9. Tinh tong va luong trung binh
console.log("9. Tong luong:", calculateTotalSalary(employees).toLocaleString("vi-VN"), "VND");
console.log("   Luong trung binh:", calculateAverageSalary(employees).toLocaleString("vi-VN"), "VND");
