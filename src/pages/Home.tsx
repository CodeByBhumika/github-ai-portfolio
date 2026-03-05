import { useEffect, useState } from "react";
import RepoCard from "../components/repoCard";

type Repo = {
  id: number;
  name: string;
  description: string;
  language: string;
};

function Home() {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    const fetchRepos = async () => {
      const res = await fetch(
        "https://api.github.com/users/YOUR_USERNAME/repos"
      );
      const data = await res.json();
      setRepos(data);
    };

    fetchRepos();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">
        My GitHub Projects
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}

export default Home;