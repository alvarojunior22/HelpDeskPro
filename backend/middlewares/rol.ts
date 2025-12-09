export function requireRole(user: any, role: "client" | "admin") {
    if (user.role !== role) {
        throw new Error("No tienes permiso para esta acción");
    }
}
