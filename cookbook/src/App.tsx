import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from './components/Navbar.tsx';
import Home from './components/Home.tsx';
import RecipeList from './components/RecipeList.tsx';
import RecipeBook from './components/RecipeBook.tsx';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipelist" element={<RecipeList />} />
        <Route path="/recipebook" element={<RecipeBook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
