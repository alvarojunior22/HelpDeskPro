"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/authContext";

export function useProtectRoute(requiredRole: "client" | "admin") {
    
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
        
        if (loading) return;

        if (!user || user.role !== requiredRole) {
            router.push("/login");
        }

    }, [user, loading, requiredRole]);
}
