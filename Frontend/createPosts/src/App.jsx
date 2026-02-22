import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import CreatePosts from "./pages/CreatePosts";
import Feed from "./pages/Feed";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/CreatePosts" element={<CreatePosts/>}/>
        <Route path="/Feed" element={<Feed/>}/>
        </Routes>
    </Router>
  );
};

export default App;
