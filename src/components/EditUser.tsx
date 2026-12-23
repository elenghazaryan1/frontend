import type React from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-modal";
import type { User } from "../helpers/types";
import { Http } from "../helpers/api";

type Props = {
  user: User;
  onClose: () => void;
  onUserUpdated: (updatedUser: User) => void;
};

export const EditUser: React.FC<Props> = ({ user, onClose, onUserUpdated }) => {
  const { register, handleSubmit, reset } = useForm<Omit<User, "id">>();

  const updateUser = async (data: Omit<User, "id">) => {
    const response = await Http.put<User>(`/employees/${user.id}`, data);

    onUserUpdated(response.data);
    onClose();
  };

  useEffect(() => {
    reset(user);
  }, [user, reset]);

  const inputClass =
    "w-full rounded-xl border border-pink-100 bg-[#fffafb] px-4 py-3 text-sm text-[#49343b] outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100";

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      overlayClassName="fixed inset-0 z-50 flex items-center justify-center bg-[#49343b]/30 p-4 backdrop-blur-sm"
      className="relative w-full max-w-lg rounded-3xl border border-pink-100 bg-white p-8 text-[#49343b] shadow-2xl outline-none"
    >
      <button
        onClick={onClose}
        type="button"
        aria-label="Close"
        className="absolute right-5 top-5 flex size-9 cursor-pointer items-center justify-center rounded-xl text-xl text-[#ad969e] transition hover:bg-pink-50 hover:text-pink-500"
      >
        &times;
      </button>

      <div className="mb-7">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-pink-50 text-2xl text-pink-500">
          ✎
        </div>

        <h1 className="pr-8 text-2xl font-bold text-[#49343b]">
          Edit Employee
        </h1>

        <p className="mt-2 text-sm text-[#ad969e]">
          Update information for {user.name} {user.surname}.
        </p>
      </div>

      <form onSubmit={handleSubmit(updateUser)} className="space-y-5">
        <div>
          <label
            htmlFor="edit-name"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            First Name
          </label>

          <input {...register("name")} id="edit-name" className={inputClass} />
        </div>

        <div>
          <label
            htmlFor="edit-surname"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            Last Name
          </label>

          <input
            {...register("surname")}
            id="edit-surname"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="edit-salary"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            Salary (AMD)
          </label>

          <input
            {...register("salary", { valueAsNumber: true })}
            id="edit-salary"
            type="number"
            className={inputClass}
          />
        </div>

        <div className="flex gap-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 cursor-pointer rounded-xl border border-pink-100 px-5 py-3 text-sm font-semibold text-[#806b73] transition hover:bg-pink-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 cursor-pointer rounded-xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/60 transition hover:bg-pink-600 active:scale-[0.98]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
};
