import { useEffect, useState } from "react";
import { AddUser } from "./components/AddUser";
import { UserList } from "./components/UserList";
import type { User } from "./helpers/types";
import { Http } from "./helpers/api";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const response = await Http.get<User[]>("/employees");
    setUsers(response.data);
  };

  const handleUserUpdated = (updatedUser: User) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === updatedUser.id ? updatedUser : user,
      ),
    );
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main className="min-h-screen bg-[#fff7f8] px-6 py-10 text-[#49343b] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-pink-400">
            Employee Management
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-[#49343b]">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-[#a18c93]">
            Manage your employees and their information.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[1.6fr_1fr]">
          <UserList
            users={users}
            onUserUpdated={handleUserUpdated}
            onRefetch={fetchUsers}
          />

          <AddUser onRefetch={fetchUsers} />
        </div>

        <footer className="mt-12 border-t border-pink-100 pt-5 text-center text-xs text-[#b49da5]">
          Employee Management Dashboard
        </footer>
      </div>
    </main>
  );
}
