export const getRepos = async () => {
  const res = await fetch(
    "https://api.github.com/users/codeByBhumika/repos"
  );
  return res.json();
};

export const getCommits = async (repo: string) => {
  const res = await fetch(
    `https://api.github.com/repos/codeByBhumika/${repo}/commits`
  );

  return res.json();
};

export const getCommitDetails = async (
  repo: string,
  sha: string
) => {
  const res = await fetch(
    `https://api.github.com/repos/YOUR_USERNAME/${repo}/commits/${sha}`
  );

  return res.json();
};