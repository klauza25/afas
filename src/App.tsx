import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Training from './pages/Training';
import SocialAction from './pages/SocialAction';
import News from './pages/News';
import Partnerships from './pages/Partnerships';
import Registration from './pages/Registration';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import NewsList from './pages/admin/NewsList';
import NewsForm from './pages/admin/NewsForm';
import Inscriptions from './pages/admin/Inscriptions';
import Programmes from './pages/admin/Programmes';
import ProgrammeForm from './pages/admin/ProgrammeForm';
import ProgrammeEdit from './pages/admin/ProgrammeEdit';
import ProgrammeDetail from './pages/admin/ProgrammeDetail';
import PagesList from './pages/admin/PagesList';
import Settings from './pages/admin/Settings';
import AuthGuard from './components/admin/AuthGuard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="programmes" element={<Programs />} />
          <Route path="formations" element={<Training />} />
          <Route path="action-sociale" element={<SocialAction />} />
          <Route path="actualites" element={<News />} />
          <Route path="partenariats" element={<Partnerships />} />
          <Route path="inscription" element={<Registration />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AuthGuard><AdminLayout /></AuthGuard>}>
          <Route index element={<AdminDashboard />} />
          
          {/* Actualités */}
          <Route path="actualites" element={<NewsList />} />
          <Route path="actualites/nouveau" element={<NewsForm />} />
          
          {/* Inscriptions */}
          <Route path="inscriptions" element={<Inscriptions />} />
          
          {/* Programmes */}
          <Route path="programmes" element={<Programmes />} />
          <Route path="programmes/nouveau" element={<ProgrammeForm />} />
          <Route path="programmes/:id" element={<ProgrammeDetail />} />
          <Route path="programmes/:id/edit" element={<ProgrammeEdit />} />
          
          {/* Pages */}
          <Route path="pages" element={<PagesList />} />
          
          {/* Paramètres */}
          <Route path="parametres" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
