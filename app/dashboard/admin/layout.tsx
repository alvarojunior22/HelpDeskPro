import { ReactNode } from "react";
import { AuthProvider } from "../../context/authContext";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
