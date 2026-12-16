import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const App = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    console.log("Form submitted!");
    console.log("Form Data:", data);

    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("profile_pic", data.profile_pic[0]);

      console.log("Sending data to backend...");

      const res = await axios.post(
        "http://localhost:3000/user/create",
        formData
      );

      console.log("Backend Response:", res.data);

      alert("Registration successful!");

      reset();

    } catch (error) {
      console.log("Registration Error:", error);
      console.log("Error Message:", error.message);
      console.log("Backend Error:", error.response?.data);

      alert("Registration failed!");
    }
  };

  return (
    <main className="min-h-screen grid place-items-center bg-slate-100 px-4 py-8">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md grid gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10"
      >

        <div className="grid gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Register
          </h1>

          <p className="text-slate-500">
            Add your details and choose a profile picture.
          </p>
        </div>

        {/* Name */}
        <div className="grid gap-2">
          <label
            htmlFor="name"
            className="text-sm font-semibold text-slate-700"
          >
            Name
          </label>

          <input
            {...register("name")}
            id="name"
            type="text"
            placeholder="Enter your name"
            className="min-h-12 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500"
            required
          />
        </div>

        {/* Email */}
        <div className="grid gap-2">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-slate-700"
          >
            Email
          </label>

          <input
            {...register("email")}
            id="email"
            type="email"
            placeholder="Enter your email"
            className="min-h-12 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-slate-900 outline-none focus:border-indigo-500"
            required
          />
        </div>

        {/* Profile Picture */}
        <div className="grid gap-2">
          <label
            htmlFor="profile-picture"
            className="text-sm font-semibold text-slate-700"
          >
            Profile Picture
          </label>

          <input
            {...register("profile_pic")}
            id="profile-picture"
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-slate-300 p-2 text-sm text-slate-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="min-h-12 rounded-lg bg-indigo-600 px-4 py-3 font-bold text-white transition hover:bg-indigo-700 active:translate-y-px"
        >
          Register
        </button>

      </form>
    </main>
  );
};

export default App;