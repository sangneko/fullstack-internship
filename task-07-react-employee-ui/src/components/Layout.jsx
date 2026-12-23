/**
 * Layout.jsx
 * Khung giao dien chinh gom Header, Sidebar, Main Content va Footer.
 */
export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-logo" aria-hidden="true">NV</span>
          <div>
            <h1 className="brand-title">Quản Lý Nhân Viên</h1>
            <p className="brand-subtitle">Task 07 — React Employee UI (Vite)</p>
          </div>
        </div>
        <div className="header-user">
          <div className="user-info">
            <span className="user-name">Sang Nguyễn</span>
            <span className="user-role">Quản trị viên Nhân sự</span>
          </div>
          <div className="user-avatar" aria-hidden="true">SN</div>
        </div>
      </header>

      <aside className="app-sidebar">
        <nav className="sidebar-nav" aria-label="Điều hướng chính">
          <p className="nav-heading">Danh mục</p>
          <ul className="nav-list">
            <li><a href="#dashboard" className="nav-link is-active">Tổng quan</a></li>
            <li><a href="#add-employee" className="nav-link">Thêm / Sửa nhân viên</a></li>
            <li><a href="#employees" className="nav-link">Danh sách nhân viên</a></li>
          </ul>
        </nav>
      </aside>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <p>&copy; 2026 Quản Lý Nhân Viên — Task 07 React Employee UI.</p>
      </footer>
    </div>
  );
}
