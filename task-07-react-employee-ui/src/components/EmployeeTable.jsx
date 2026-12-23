const STATUS_MAP = {
  Active: { label: "Đang làm việc", className: "badge--active" },
  "On Leave": { label: "Nghỉ phép", className: "badge--leave" },
  Inactive: { label: "Ngừng hoạt động", className: "badge--inactive" },
};

/**
 * EmployeeTable.jsx
 * Render bang danh sach nhan vien bang .map() voi key={employee.id}.
 */
export default function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <caption className="sr-only">Danh sách nhân viên</caption>
        <thead>
          <tr>
            <th scope="col">STT</th>
            <th scope="col">Mã NV</th>
            <th scope="col">Họ và tên</th>
            <th scope="col">Email</th>
            <th scope="col">Số điện thoại</th>
            <th scope="col">Phòng ban</th>
            <th scope="col">Chức vụ</th>
            <th scope="col">Trạng thái</th>
            <th scope="col">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={9} className="empty-state">
                Không tìm thấy nhân viên nào phù hợp.
              </td>
            </tr>
          ) : (
            employees.map((employee, index) => {
              // Lay nhan va class CSS tuong ung voi trang thai nhan vien
              const statusInfo = STATUS_MAP[employee.status] || {
                label: employee.status,
                className: "badge--inactive",
              };
              return (
                // Dung key={employee.id} de React dinh danh duy nhat tung dong khi render list
                <tr key={employee.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{employee.id}</strong>
                  </td>
                  <td>{employee.fullName}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.department}</td>
                  <td>{employee.position}</td>
                  <td>
                    <span className={`badge ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td>
                    <div className="action-group">
                      <button
                        type="button"
                        className="btn-sm btn-edit"
                        onClick={() => onEdit(employee)}
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        className="btn-sm btn-delete"
                        onClick={() => onDelete(employee.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
