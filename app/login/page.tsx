"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/authContext";
import { login } from "../services/auth";

export default function LoginPage() {

    const router = useRouter();
    const { login: loginContext } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");

        if (!email || !password) {
            return setError("Debes llenar todos los campos.");
        }

        setLoading(true);

        try {
            const res = await login({ email, password });

            loginContext(res.user, res.token);

            router.push(res.user.role === "client" ? "/client" : "/admin");

        } catch (err: any) {
            setError(err.response?.data?.error || "Credenciales incorrectas.");
        } finally {
            setLoading(false);
        }
        
    };

    return (
        <div className="min-h-screen flex">

            {/* LEFT PANEL */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white flex-col justify-center items-center">
                <h1 className="text-5xl font-bold mb-3">HelpDeskPro</h1>
                <p className="text-slate-300 text-lg">Sistema corporativo de soporte</p>
            </div>

            {/* RIGHT PANEL */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-100">

                <form 
                    onSubmit={handleSubmit}
                    className="bg-white p-12 rounded shadow-md w-[420px]"
                >

                    <h2 className="text-2xl font-semibold mb-8 text-center text-slate-800">
                        Acceso al sistema
                    </h2>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-600 px-3 py-2 rounded mb-4 text-sm">
                            {error}
                        </div>
                    )}

                    <label className="text-sm text-slate-600">Correo electrónico</label>
                    <input
                        className="w-full border border-slate-300 rounded px-4 py-3 mb-4 text-base text-black focus:border-blue-500 focus:ring-1 focus:ring-blue-400"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />

                    <label className="text-sm text-slate-600">Contraseña</label>
                    <input
                        className="w-full border border-slate-300 rounded px-4 py-3 mb-6 text-base text-black focus:border-blue-500 focus:ring-1 focus:ring-blue-400"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />

                    <button
                        disabled={loading}
                        className={`w-full py-3 rounded text-white font-medium text-base transition ${
                            loading 
                            ? "bg-blue-300 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                        }`}
                    >
                        {loading ? "Ingresando..." : "Ingresar"}
                    </button>

                    <p className="text-xs text-slate-400 text-center mt-5">
                        © HelpDeskPro • Todos los derechos reservados
                    </p>

                </form>
            </div>
        </div>
    );
}
