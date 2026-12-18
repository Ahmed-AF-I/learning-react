import { useState } from "react";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // delete old errors
    setError("");
    if (userName.trim() === "" || password.trim() === "") {
      setError("username & password cannot be empty!");
      return;
    }
  };

  return (
    <main
      className="min-h-screen flex justify-center items-center w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/vanishing-stripes.svg')" }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/30 bg-white/20 p-8 shadow-2xl backdrop-blur-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          Welcome Back
        </h2>
        <p className="text-xs text-gray-900 pb-5 flex justify-center items-center">Enter your details to Login to your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm font-medium text-gray-800">
              Username
            </label>
            <input
              type="text"
              id="username"
              autoComplete="username"
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              className="rounded-lg border border-white/40 bg-white/70 px-3 py-2 text-gray-900 placeholder-gray-500 backdrop-blur-sm focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm font-medium text-gray-800">
              Password
            </label>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="rounded-lg border border-white/40 bg-white/70 px-3 py-2 text-gray-900 placeholder-gray-500 backdrop-blur-sm focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          {error && <p className="flex items-center justify-center bg-red-200 backdrop-blur-md shadow-2xl border border-red-300 rounded-md p-3 text-xs text-red-500 font-bold">{error}</p>}
          
          <button
            type="submit"
            className="mt-2 w-full rounded-lg border border-white/40 bg-sky-600/90 py-2.5 font-semibold text-white shadow-md transition hover:bg-sky-600"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;