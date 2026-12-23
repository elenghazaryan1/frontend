import { useForm } from "react-hook-form";
import type { User } from "../helpers/types";
import { Http } from "../helpers/api";

type Props = {
  onRefetch: () => Promise<void>;
};

type FormData = Omit<User, "id">;

export const AddUser = ({ onRefetch }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const addUser = async (data: FormData) => {
    await Http.post("/employees", data);
    await onRefetch();
    reset();
  };

  const inputClass =
    "w-full rounded-xl border border-pink-100 bg-[#fffafb] px-4 py-3 text-sm text-[#49343b] outline-none transition placeholder:text-[#c5afb7] focus:border-pink-400 focus:ring-4 focus:ring-pink-100";

  return (
    <section className="rounded-3xl border border-pink-100 bg-white p-6 shadow-[0_10px_40px_rgba(190,90,120,0.07)]">
      <div className="mb-7">
        <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-pink-50 text-2xl">
          +
        </div>

        <h2 className="text-xl font-bold text-[#49343b]">Add New Employee</h2>

        <p className="mt-2 text-sm leading-6 text-[#ad969e]">
          Fill in the information below to add a new employee to your list.
        </p>
      </div>

      <form onSubmit={handleSubmit(addUser)} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            First Name
          </label>

          <input
            id="name"
            placeholder="Enter first name"
            {...register("name", {
              required: "First name is required",
            })}
            className={inputClass}
          />

          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="surname"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            Last Name
          </label>

          <input
            id="surname"
            placeholder="Enter last name"
            {...register("surname", {
              required: "Last name is required",
            })}
            className={inputClass}
          />

          {errors.surname && (
            <p className="mt-1.5 text-xs text-red-400">
              {errors.surname.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="salary"
            className="mb-2 block text-sm font-semibold text-[#806b73]"
          >
            Salary (AMD)
          </label>

          <input
            id="salary"
            type="number"
            placeholder="Enter salary"
            {...register("salary", {
              required: "Salary is required",
              valueAsNumber: true,
              min: {
                value: 0,
                message: "Salary cannot be negative",
              },
            })}
            className={inputClass}
          />

          {errors.salary && (
            <p className="mt-1.5 text-xs text-red-400">
              {errors.salary.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/60 transition hover:bg-pink-600 hover:shadow-pink-300/60 active:scale-[0.98]"
        >
          + Add Employee
        </button>
      </form>
    </section>
  );
};
