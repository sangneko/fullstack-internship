// Quan ly luu tru du lieu nhan vien bang localStorage
const STORAGE_KEY = "task05_employees";

export function loadEmployees(seedData = []) {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        saveEmployees(seedData);
        return [...seedData];
    }

    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
        // Neu mang rong hoac khong hop le thi seed lai du lieu mau
        saveEmployees(seedData);
        return [...seedData];
    } catch {
        saveEmployees(seedData);
        return [...seedData];
    }
}

export function saveEmployees(employees) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}
