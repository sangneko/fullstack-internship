import { useState } from "react";
import Layout from "./components/Layout";
import Stats from "./components/Stats";
import EmployeeForm from "./components/EmployeeForm";
import Toolbar from "./components/Toolbar";
import EmployeeTable from "./components/EmployeeTable";

// Du lieu mau ban dau (luu trong state, chua dung localStorage hay API)
const INITIAL_EMPLOYEES = [
  {
    id: "EMP001",
    fullName: "Nguyễn Văn An",
    email: "an.nguyen@company.com",
    phone: "0901234567",
    department: "IT",
    position: "Lập trình viên Frontend",
    status: "Active",
  },
  {
    id: "EMP002",
    fullName: "Trần Thị Bình",
    email: "binh.tran@company.com",
    phone: "0912345678",
    department: "Nhân sự",
    position: "Chuyên viên Nhân sự",
    status: "Active",
  },
  {
    id: "EMP003",
    fullName: "Lê Minh Cường",
    email: "cuong.le@company.com",
    phone: "0923456789",
    department: "Tài chính",
    position: "Kế toán viên",
    status: "On Leave",
  },
  {
    id: "EMP004",
    fullName: "Phạm Thu Dung",
    email: "dung.pham@company.com",
    phone: "0934567890",
    department: "Marketing",
    position: "Chuyên viên Nội dung",
    status: "Active",
  },
  {
    id: "EMP005",
    fullName: "Hoàng Quốc Em",
    email: "em.hoang@company.com",
    phone: "0945678901",
    department: "Kinh doanh",
    position: "Nhân viên Kinh doanh",
    status: "Inactive",
  },
];

/**
 * App.jsx
 * Component goc quan ly state danh sach nhan vien (lift state up) va dieu phoi cac component con.
 */
export default function App() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Them moi hoac cap nhat nhan vien (khong mutate state, dung spread / map)
  function handleSaveEmployee(employeeData) {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...employeeData, id: editingEmployee.id } : emp
        )
      );
      setEditingEmployee(null);
    } else {
      setEmployees((prev) => [...prev, employeeData]);
    }
  }

  // Xoa nhan vien co xac nhan confirm()
  function handleDeleteEmployee(id) {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa nhân viên ${id}?`);
    if (!confirmed) return;

    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    if (editingEmployee && editingEmployee.id === id) {
      setEditingEmployee(null);
    }
  }

  // Loc danh sach theo tu khoa, phong ban va trang thai
  const keyword = searchKeyword.trim().toLowerCase();
  const filteredEmployees = employees.filter((emp) => {
    const matchesKeyword =
      emp.id.toLowerCase().includes(keyword) ||
      emp.fullName.toLowerCase().includes(keyword);
    const matchesDept = filterDepartment === "all" || emp.department === filterDepartment;
    const matchesStatus = filterStatus === "all" || emp.status === filterStatus;
    return matchesKeyword && matchesDept && matchesStatus;
  });

  return (
    <Layout>
      <Stats employees={employees} />

      {/* Dung key theo id nhan vien dang sua de React tu tao lai form voi du lieu moi */}
      <EmployeeForm
        key={editingEmployee ? editingEmployee.id : "new"}
        employees={employees}
        editingEmployee={editingEmployee}
        onSaveEmployee={handleSaveEmployee}
        onCancelEdit={() => setEditingEmployee(null)}
      />

      <section id="employees" className="card">
        <div className="section-header">
          <h2>Danh Sách Nhân Viên</h2>
          <p>Tìm kiếm theo tên/mã hoặc lọc theo phòng ban và trạng thái.</p>
        </div>

        <Toolbar
          searchKeyword={searchKeyword}
          onSearchChange={setSearchKeyword}
          filterDepartment={filterDepartment}
          onDepartmentChange={setFilterDepartment}
          filterStatus={filterStatus}
          onStatusChange={setFilterStatus}
        />

        <EmployeeTable
          employees={filteredEmployees}
          onEdit={(emp) => setEditingEmployee(emp)}
          onDelete={handleDeleteEmployee}
        />
      </section>
    </Layout>
  );
}
