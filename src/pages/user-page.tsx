import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  lastName: string;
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
  }, []);

  return (
    <>
      <main>
        <h1 className="text-4xl font-bold text-lime-400">Users</h1>
        {isLoading && <p>Users is Loading...</p>}
        {error && <p>Error { error }</p>}
        <section className="pl-2">
          {users.map((user) => (
            <div key={user.id}>
              <p className="text-2xl">{user.name}</p>
              <p>{user.lastName}</p>
              <p>{user.gender}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
};

export default Users;
