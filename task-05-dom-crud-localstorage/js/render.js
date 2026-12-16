// Render giao dien bang nhan vien va thong ke (dung createElement + textContent de chong XSS)

const STATUS_MAP = {
    Active: { label: "Đang làm việc", className: "badge--active" },
    "On Leave": { label: "Nghỉ phép", className: "badge--leave" },
    Inactive: { label: "Ngừng hoạt động", className: "badge--inactive" }
};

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

export function renderEmployees(employees, tbody) {
    tbody.replaceChildren();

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

        // Cot trang thai
        const statusTd = document.createElement("td");
        const badge = document.createElement("span");
        const statusInfo = STATUS_MAP[emp.status] || { label: emp.status, className: "badge--inactive" };
        badge.className = `badge ${statusInfo.className}`;
        badge.textContent = statusInfo.label;
        statusTd.appendChild(badge);
        tr.appendChild(statusTd);

        // Cot thao tac (Sua / Xoa)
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
