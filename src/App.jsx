import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import List from './pages/List';
import Create from './pages/Create';
import Mod from './pages/Mod';
import Del from './pages/Del';
import Single from './pages/Single';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Mod />} />
        <Route path="/delete/:id" element={<Del />} />
        <Route path="/user/:id" element={<Single />} />
      </Routes>
    </Router>
  );
}

export default App;
