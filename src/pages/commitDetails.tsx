import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCommitDetails } from "../services/githubApi";
import { analyzeCommit } from "../services/aiApi";

function CommitDetails() {
  const { repo, sha } = useParams();

  const [commit, setCommit] = useState<any>(null);

  useEffect(() => {
    if (repo && sha) {
      getCommitDetails(repo, sha).then(setCommit);
    }
  }, [repo, sha]);

  const handleAnalyze = async (patch: string) => {
    const result = await analyzeCommit(patch);
    console.log(result);
  };

  if (!commit) return <p>Loading...</p>;

  return (
    <div className="p-10">
      <h1 className="text-xl font-bold mb-4">
        {commit.commit.message}
      </h1>

      {commit.files.map((file: any) => (
        <div key={file.filename} className="border p-4 mb-4 rounded">
          <h2 className="font-semibold">{file.filename}</h2>

          <pre className="bg-gray-900 text-green-400 p-4 overflow-x-auto">
            {file.patch}
          </pre>

          <button
            onClick={() => handleAnalyze(file.patch)}
            className="bg-blue-600 text-white px-4 py-2 mt-3 rounded"
          >
            Analyze with AI
          </button>
        </div>
      ))}
    </div>
  );
}

export default CommitDetails;