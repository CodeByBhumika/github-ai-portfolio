import { Link } from "react-router-dom";

type Repo = {
  name: string;
  description: string;
  language: string;
};

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <Link to={`/repo/${repo.name}`}>
      <div className="border rounded-xl p-6 shadow hover:shadow-xl transition bg-white cursor-pointer">
        <h2 className="text-xl font-bold mb-2">
          {repo.name}
        </h2>

        <p className="text-gray-600 mb-3">
          {repo.description || "No description available"}
        </p>

        {repo.language && (
          <span className="text-sm bg-gray-200 px-2 py-1 rounded">
            {repo.language}
          </span>
        )}
      </div>
    </Link>
  );
}

export default RepoCard;