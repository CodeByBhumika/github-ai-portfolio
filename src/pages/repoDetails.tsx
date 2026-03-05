import { useEffect, useState } from "react";
import { getCommits } from "../services/githubApi";
import { useParams } from "react-router-dom";

function RepoDetails() {
  const [commits, setCommits] = useState<any[]>([]);

  const { repoName } = useParams();

  useEffect(() => {
    if (repoName) {
      getCommits(repoName).then(setCommits);
    }
  }, [repoName]);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">
        Commits
      </h1>

      {commits.map((commit) => (
        <div key={commit.sha} className="border p-4 mb-3 rounded">
          <p className="font-semibold">
            {commit.commit.message}
          </p>

          <p className="text-sm text-gray-500">
            {commit.commit.author.name}
          </p>
        </div>
      ))}
    </div>
  );
}

export default RepoDetails;