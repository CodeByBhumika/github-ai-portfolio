import { Link } from "react-router-dom";

type Commit = {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
};

function CommitCard({
  commit,
  repo,
}: {
  commit: Commit;
  repo: string;
}) {
  return (
    <Link to={`/commit/${repo}/${commit.sha}`}>
      <div className="border rounded-lg p-4 mb-3 hover:bg-gray-50 cursor-pointer">
        <h3 className="font-semibold">
          {commit.commit.message}
        </h3>

        <p className="text-sm text-gray-500">
          {commit.commit.author.name}
        </p>

        <p className="text-xs text-gray-400">
          {new Date(commit.commit.author.date).toLocaleString()}
        </p>
      </div>
    </Link>
  );
}

export default CommitCard;