import { useState } from "react";
import type { User } from "../helpers/types";
import { EditUser } from "./EditUser";
import { Http } from "../helpers/api";

type Props = {
  users: User[];
  onUserUpdated: (updatedUser: User) => void;
  onRefetch: () => Promise<void>;
};

export const UserList = ({ users, onUserUpdated, onRefetch }: Props) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const handleDelete = async () => {
    if (!userToDelete) return;

    await Http.delete(`/employees/${userToDelete.id}`);
    await onRefetch();
    setUserToDelete(null);
  };

  return (
    <section className="min-w-0 rounded-3xl border border-pink-100 bg-white p-6 shadow-[0_10px_40px_rgba(190,90,120,0.07)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#49343b]">Employee List</h2>
          <p className="mt-1 text-sm text-[#ad969e]">
            All registered employees
          </p>
        </div>

        <span className="rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-500">
          {users.length} employees
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-pink-100">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-[#fff1f4] text-xs uppercase tracking-wider text-[#a77b88]">
            <tr>
              <th className="px-5 py-4 font-semibold">ID</th>
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Surname</th>
              <th className="px-5 py-4 font-semibold">Salary</th>
              <th className="px-5 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-pink-50 transition-colors hover:bg-[#fff9fa]"
              >
                <td className="px-5 py-4 text-[#b49da5]">{user.id}</td>

                <td className="px-5 py-4 font-semibold text-[#49343b]">
                  {user.name}
                </td>

                <td className="px-5 py-4 text-[#806b73]">{user.surname}</td>

                <td className="px-5 py-4 font-medium tabular-nums text-[#806b73]">
                  {user.salary.toLocaleString()} AMD
                </td>

                <td className="whitespace-nowrap px-5 py-4">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="mr-2 cursor-pointer rounded-lg bg-pink-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-pink-600 active:scale-95"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setUserToDelete(user)}
                    className="cursor-pointer rounded-lg border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-pink-500 transition hover:bg-pink-50 active:scale-95"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-[#b49da5]"
                >
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <EditUser
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onUserUpdated={onUserUpdated}
        />
      )}

      {userToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#49343b]/30 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-pink-100 bg-white p-8 shadow-2xl">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-pink-50 text-2xl text-pink-500">
              !
            </div>

            <h2 className="text-xl font-bold text-[#49343b]">
              Delete Employee?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#967f88]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#49343b]">
                {userToDelete.name} {userToDelete.surname}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setUserToDelete(null)}
                className="cursor-pointer rounded-xl border border-pink-100 px-5 py-2.5 text-sm font-semibold text-[#806b73] transition hover:bg-pink-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="cursor-pointer rounded-xl bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-600 active:scale-95"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
