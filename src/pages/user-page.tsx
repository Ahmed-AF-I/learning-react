import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  age: number;
  gender: string;
};

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        if (!res.ok) {
          console.error(`Error: Faild to load users  ${error}`);
          throw new Error("Faild to load users");
        }
        return res.json();
      })
      .then((data) => setUsers(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }, [error]);

  return (
    <>
      <main className="flex flex-col mx-auto items-center w-full">
        <h1 className="text-4xl font-bold text-lime-400 p-5">Users</h1>

        {isLoading && <p>Users is Loading...</p>}
        {error && (
          <div className="min-h-screen flex justify-center items-center w-full">
            <p className="flex flex-1 justify-center items-center text-red-500 bg-red-300 font-bold text-3xl py-6 border-y border-y-red-400">
              Error {error}
            </p>
          </div>
        )}
        
        {!isLoading && !error && users.length === 0 && (
          <div className="min-h-screen flex justify-center items-center w-full">
            <p className="flex flex-1 justify-center items-center text-green-500 bg-green-300 font-bold text-3xl py-6 border-y border-y-green-400">
              No users To Show
            </p>
          </div>
        )}
        
        <section className="pl-2 grid grid-cols-3 gap-y-5 items-center justify-center space-x-4">
          {users.map((user) => (
            <div key={user.id} className="card-style gap-y-5 pb-4">
              <p className="text-2xl bg-sky-100 rounded-t-xl border-b border-b-sky-300 p-4">
                {user.name}
              </p>
              <p className="flex justify-between px-4 text-gray-500">
                Age: <span className="text-black font-bold">{user.age}</span>
              </p>
              <p className="flex justify-between px-4 text-gray-500">
                Gender:{" "}
                <span className="text-black font-bold">{user.gender}</span>
              </p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
};

export default Users;
