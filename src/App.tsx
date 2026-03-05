import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/Home";
import RepoDetails from "./pages/repoDetails";
import CommitDetails from "./pages/commitDetails";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repo/:repoName" element={<RepoDetails />} />
        <Route path="/commit/:repo/:sha" element={<CommitDetails />} />
      </Routes>
    </Router>
  );
}

export default App;