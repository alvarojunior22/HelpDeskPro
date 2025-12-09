import { ReactNode } from "react";
import { AuthProvider } from "../../context/authContext";

export default function ClientLayout({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
