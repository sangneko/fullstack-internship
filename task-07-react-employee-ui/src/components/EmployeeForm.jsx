import { useState, useEffect } from "react";

const EMPTY_FORM = {
  id: "",
  fullName: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  status: "Active",
};

/**
 * EmployeeForm.jsx
 * Controlled form (value + onChange) cho phep Them moi hoac Cap nhat nhan vien.
 */
export default function EmployeeForm({
  employees,
  editingEmployee,
  onSaveEmployee,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  // Khi nguoi dung bam Sua, dien du lieu nhan vien vao form
  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
      setError("");
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingEmployee]);

  const isEditing = Boolean(editingEmployee);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validate(data) {
    if (
      !data.id.trim() ||
      !data.fullName.trim() ||
      !data.email.trim() ||
      !data.phone.trim() ||
      !data.department ||
      !data.position.trim()
    ) {
      return "Vui lòng điền đầy đủ tất cả các trường bắt buộc.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      return "Email không đúng định dạng (VD: ten@company.com).";
    }
    // Kiem tra trung ma NV khi dang them moi
    if (
      !isEditing &&
      employees.some((emp) => emp.id.toLowerCase() === data.id.trim().toLowerCase())
    ) {
      return `Mã nhân viên "${data.id.trim()}" đã tồn tại. Vui lòng nhập mã khác.`;
    }
    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = {
      ...formData,
      id: formData.id.trim(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      position: formData.position.trim(),
    };

    const errorMsg = validate(cleaned);
    if (errorMsg) {
      setError(errorMsg);
      return;
    }

    onSaveEmployee(cleaned);
    setFormData(EMPTY_FORM);
    setError("");
  }

  // Nut Lam moi: xoa trang form va thoat che do Sua (neu dang sua)
  function handleReset() {
    setFormData(EMPTY_FORM);
    setError("");
    if (isEditing) {
      onCancelEdit();
    }
  }

  return (
    <section id="add-employee" className="card">
      <div className="section-header">
        <h2>{isEditing ? `Cập Nhật Nhân Viên (${editingEmployee.id})` : "Thêm Nhân Viên Mới"}</h2>
        <p>Điền đầy đủ thông tin bên dưới để thêm hoặc cập nhật nhân viên.</p>
      </div>

      <form className="employee-form" onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="employee-id">Mã nhân viên</label>
            <input
              type="text"
              id="employee-id"
              name="id"
              placeholder="VD: EMP006"
              value={formData.id}
              onChange={handleChange}
              disabled={isEditing}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="full-name">Họ và tên</label>
            <input
              type="text"
              id="full-name"
              name="fullName"
              placeholder="Nhập họ và tên"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@company.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Số điện thoại</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="0901234567"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Phòng ban</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">-- Chọn phòng ban --</option>
              <option value="IT">IT</option>
              <option value="Nhân sự">Nhân sự</option>
              <option value="Tài chính">Tài chính</option>
              <option value="Marketing">Marketing</option>
              <option value="Kinh doanh">Kinh doanh</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="position">Chức vụ</label>
            <input
              type="text"
              id="position"
              name="position"
              placeholder="VD: Kỹ sư phần mềm"
              value={formData.position}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Trạng thái</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Active">Đang làm việc</option>
              <option value="On Leave">Nghỉ phép</option>
              <option value="Inactive">Ngừng hoạt động</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Cập nhật" : "Lưu nhân viên"}
          </button>
          {isEditing && (
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Hủy sửa
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Làm mới
          </button>
        </div>
      </form>
    </section>
  );
}
