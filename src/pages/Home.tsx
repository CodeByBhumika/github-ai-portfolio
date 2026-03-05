import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [repos, setRepos] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/YOUR_USERNAME/repos")
      .then((res) => res.json())
      .then(setRepos);
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        My Projects
      </h1>

      {repos.map((repo) => (
        <Link key={repo.id} to={`/repo/${repo.name}`}>
          <div className="border p-4 mb-4 rounded hover:bg-gray-100 cursor-pointer">
            <h2 className="text-xl font-semibold">
              {repo.name}
            </h2>

            <p className="text-gray-600">
              {repo.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Home;