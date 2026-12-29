import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Schools from './pages/Schools';
import Colleges from './pages/Colleges';
import Technologies from './pages/Technologies';
import Projects from './pages/Projects';
import Events from './pages/Events';
import About from './pages/About';
import Contact from './pages/Contact';
import BookADemo from './pages/BookADemo';
import NotFound from './pages/NotFound';

// Program Detail pages
import ProgramDetail from './pages/ProgramDetail';
// Project Detail pages
import ProjectDetail from './pages/ProjectDetail';
// Event Detail pages
import EventDetail from './pages/EventDetail';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:programId" element={<ProgramDetail />} />
            
            <Route path="/schools" element={<Schools />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/technologies" element={<Technologies />} />
            
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            
            <Route path="/events" element={<Events />} />
            <Route path="/events/:eventId" element={<EventDetail />} />
            
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-a-demo" element={<BookADemo />} />
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;

