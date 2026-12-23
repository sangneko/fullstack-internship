/**
 * Toolbar.jsx
 * Thanh tim kiem theo ten/ma va loc theo phong ban, trang thai.
 */
export default function Toolbar({
  searchKeyword,
  onSearchChange,
  filterDepartment,
  onDepartmentChange,
  filterStatus,
  onStatusChange,
}) {
  return (
    // Controlled inputs: gia tri va su kien thay doi duoc truyen tu App.jsx qua props
    <div className="toolbar">
      <input
        type="search"
        className="toolbar-input"
        placeholder="Tìm theo mã NV hoặc họ tên..."
        aria-label="Tìm kiếm nhân viên"
        value={searchKeyword}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        className="toolbar-select"
        aria-label="Lọc theo phòng ban"
        value={filterDepartment}
        onChange={(e) => onDepartmentChange(e.target.value)}
      >
        <option value="all">Tất cả phòng ban</option>
        <option value="IT">IT</option>
        <option value="Nhân sự">Nhân sự</option>
        <option value="Tài chính">Tài chính</option>
        <option value="Marketing">Marketing</option>
        <option value="Kinh doanh">Kinh doanh</option>
      </select>
      <select
        className="toolbar-select"
        aria-label="Lọc theo trạng thái"
        value={filterStatus}
        onChange={(e) => onStatusChange(e.target.value)}
      >
        <option value="all">Tất cả trạng thái</option>
        <option value="Active">Đang làm việc</option>
        <option value="On Leave">Nghỉ phép</option>
        <option value="Inactive">Ngừng hoạt động</option>
      </select>
    </div>
  );
}
