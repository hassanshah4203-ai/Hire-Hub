import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Categories from './pages/Categories';
import CandidateDetail from './pages/CandidateDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import CategoryListContent from './pages/CategoryListContent';


function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            
            {/* Nested Routing Example */}
            <Route path="/categories" element={<Categories />}>
              <Route path=":categoryId" element={<CategoryListContent />} />
            </Route>

            {/* Dynamic Routing: :id is the variable */}
            <Route path="/candidate/:id" element={<CandidateDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;