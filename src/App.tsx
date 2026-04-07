import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import EditorDashboard from "./pages/EditorDashboard";
import AdminEditor from "./pages/AdminEditor";
import AdminUsers from "./pages/AdminUsers";
import AdminSettings from "./pages/AdminSettings";
import AdminCategories from "./pages/AdminCategories";
import AdminAds from "./pages/AdminAds";
import AdminSetupGuide from "./pages/AdminSetupGuide";
import CategoryPage from "./pages/CategoryPage";
import ArticlePage from "./pages/ArticlePage";
import DistrictPage from "./pages/DistrictPage";
import LivePage from "./pages/LivePage";
import AdminArticles from "./pages/AdminArticles";
import SearchPage from "./pages/SearchPage";
import TrendingPage from "./pages/TrendingPage";
import LatestNewsPage from "./pages/LatestNewsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProfilePage from "./pages/ProfilePage";
import TermsPage from "./pages/TermsPage";
import ChautariPage from "./pages/ChautariPage";
import ChautariPostPage from "./pages/ChautariPostPage";
import AdminYouTube from "./pages/AdminYouTube";
import VideoHub from "./pages/VideoHub";
import PrivacyPage from "./pages/PrivacyPage";
import { AuthProvider } from "./lib/auth";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import ScrollToTop from "./components/layout/ScrollToTop";
import ScrollProgress from "./components/ui/ScrollProgress";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollProgress />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          {/* Editor Routes */}
          <Route path="/editor" element={
            <ProtectedRoute allowedRoles={['editor']}>
              <EditorDashboard />
            </ProtectedRoute>
          } />

          {/* Shared Admin/Editor Routes */}
          <Route path="/admin/articles" element={
            <ProtectedRoute allowedRoles={['admin', 'editor']}>
              <AdminArticles />
            </ProtectedRoute>
          } />
          <Route path="/admin/editor" element={
            <ProtectedRoute allowedRoles={['admin', 'editor']}>
              <AdminEditor />
            </ProtectedRoute>
          } />
          <Route path="/admin/editor/:id" element={
            <ProtectedRoute allowedRoles={['admin', 'editor']}>
              <AdminEditor />
            </ProtectedRoute>
          } />
          <Route path="/admin/youtube" element={
            <ProtectedRoute allowedRoles={['admin', 'editor']}>
              <AdminYouTube />
            </ProtectedRoute>
          } />

          {/* Admin Only Specific Routes */}
          <Route path="/admin/users" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminUsers />
            </ProtectedRoute>
          } />
          <Route path="/admin/settings" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSettings />
            </ProtectedRoute>
          } />
          <Route path="/admin/categories" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminCategories />
            </ProtectedRoute>
          } />
          <Route path="/admin/ads" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminAds />
            </ProtectedRoute>
          } />
          <Route path="/admin/setup-guide" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSetupGuide />
            </ProtectedRoute>
          } />

          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/district/:districtName" element={<DistrictPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/latest" element={<LatestNewsPage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/videos" element={<VideoHub />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/profile/:uid" element={<ProfilePage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/chautari" element={<ChautariPage />} />
          <Route path="/chautari/post/:id" element={<ChautariPostPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
