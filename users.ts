export type Role = "EMPLOYEE" | "MANAGER" | "HR" | "ADMIN";

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: Role;
  teamId: string;
}

export const users: User[] = [
  { id: "1", fullName: "Alice Smith", email: "alice@company.com", role: "EMPLOYEE", teamId: "1" },
  { id: "2", fullName: "Bob Johnson", email: "bob@company.com", role: "MANAGER", teamId: "1" },
  { id: "3", fullName: "Carol White", email: "carol@company.com", role: "HR", teamId: "2" }
];
