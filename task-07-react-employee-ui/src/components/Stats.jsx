/**
 * Stats.jsx
 * Hien thi 4 the thong ke tu dong dua tren danh sach nhan vien (props).
 */
export default function Stats({ employees }) {
  const total = employees.length;
  const active = employees.filter((emp) => emp.status === "Active").length;
  const onLeave = employees.filter((emp) => emp.status === "On Leave").length;
  const inactive = employees.filter((emp) => emp.status === "Inactive").length;

  return (
    <section id="dashboard" className="card">
      <div className="section-header">
        <h2>Tổng quan</h2>
        <p>Thống kê tự động từ state danh sách nhân viên.</p>
      </div>
      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">Tổng nhân viên</span>
          <strong className="stat-value">{total}</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Đang làm việc</span>
          <strong className="stat-value stat-value--success">{active}</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Nghỉ phép</span>
          <strong className="stat-value stat-value--warning">{onLeave}</strong>
        </article>
        <article className="stat-card">
          <span className="stat-label">Ngừng hoạt động</span>
          <strong className="stat-value">{inactive}</strong>
        </article>
      </div>
    </section>
  );
}
