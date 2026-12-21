/**
 * render.js
 * Render bang danh sach nhan vien va cap nhat thong ke Dashboard.
 * Su dung document.createElement() va textContent de chong XSS (khong dung innerHTML).
 */

// Anh xa trang thai sang nhan tieng Viet va class CSS tuong ung
const STATUS_MAP = {
    Active: { label: "Đang làm việc", className: "badge--active" },
    "On Leave": { label: "Nghỉ phép", className: "badge--leave" },
    Inactive: { label: "Ngừng hoạt động", className: "badge--inactive" }
};

/**
 * Tao mot o <td> chua van ban an toan bang textContent.
 * @param {string} text - Noi dung van ban
 * @param {boolean} isBold - Co in dam hay khong
 * @returns {HTMLTableCellElement}
 */
function createTextCell(text, isBold = false) {
    const td = document.createElement("td");
    if (isBold) {
        const strong = document.createElement("strong");
        strong.textContent = text;
        td.appendChild(strong);
    } else {
        td.textContent = text;
    }
    return td;
}

/**
 * Render toan bo cac dong nhan vien vao <tbody>.
 * @param {Array<Object>} employees - Danh sach nhan vien da loc
 * @param {HTMLTableSectionElement} tbody - Phan tu tbody cua bang
 */
export function renderEmployees(employees, tbody) {
    // Xoa sach noi dung cu truoc khi render lai
    tbody.replaceChildren();

    // Hien thi thong bao neu khong co nhan vien nao khop dieu kien
    if (employees.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 9;
        td.className = "empty-state";
        td.textContent = "Không tìm thấy nhân viên nào phù hợp.";
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    employees.forEach((emp, index) => {
        const tr = document.createElement("tr");

        tr.appendChild(createTextCell(String(index + 1)));
        tr.appendChild(createTextCell(emp.id, true));
        tr.appendChild(createTextCell(emp.fullName));
        tr.appendChild(createTextCell(emp.email));
        tr.appendChild(createTextCell(emp.phone));
        tr.appendChild(createTextCell(emp.department));
        tr.appendChild(createTextCell(emp.position));

        // Cot trang thai (badge mau)
        const statusTd = document.createElement("td");
        const badge = document.createElement("span");
        const statusInfo = STATUS_MAP[emp.status] || { label: emp.status, className: "badge--inactive" };
        badge.className = `badge ${statusInfo.className}`;
        badge.textContent = statusInfo.label;
        statusTd.appendChild(badge);
        tr.appendChild(statusTd);

        // Cot thao tac (nut Sua / Xoa gan data-action va data-id cho Event Delegation)
        const actionTd = document.createElement("td");
        const actionGroup = document.createElement("div");
        actionGroup.className = "action-group";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-sm btn-edit";
        editBtn.textContent = "Sửa";
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = emp.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-sm btn-delete";
        deleteBtn.textContent = "Xóa";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = emp.id;

        actionGroup.appendChild(editBtn);
        actionGroup.appendChild(deleteBtn);
        actionTd.appendChild(actionGroup);
        tr.appendChild(actionTd);

        tbody.appendChild(tr);
    });
}

/**
 * Cap nhat cac the thong ke tong quan tren Dashboard.
 * @param {Array<Object>} employees - Toan bo danh sach nhan vien
 */
export function renderStats(employees) {
    document.getElementById("stat-total").textContent = String(employees.length);
    document.getElementById("stat-active").textContent = String(
        employees.filter((emp) => emp.status === "Active").length
    );
    document.getElementById("stat-leave").textContent = String(
        employees.filter((emp) => emp.status === "On Leave").length
    );
    document.getElementById("stat-inactive").textContent = String(
        employees.filter((emp) => emp.status === "Inactive").length
    );
}
