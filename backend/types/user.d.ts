// types/user.d.ts
export type UserRole = "client" | "admin";

export interface IUser {
    _id?: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    createdAt?: Date;
    updatedAt?: Date;
}
