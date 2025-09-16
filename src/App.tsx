import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { DashboardLayout } from './dashboard/layouts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import { usePerformance } from './hooks/usePerformance';

// Lazy load public pages
const Home = lazy(() => import('./pages/Home'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Lazy load dashboard pages
const DashboardOverview = lazy(() => import('./dashboard/pages/DashboardOverview'));
const UploadPage = lazy(() => import('./dashboard/pages/UploadPage'));
const ReportsPage = lazy(() => import('./dashboard/pages/ReportsPage'));
const AnalyticsPage = lazy(() => import('./dashboard/pages/AnalyticsPage'));
const ModelsPage = lazy(() => import('./dashboard/pages/ModelsPage'));
const SettingsPage = lazy(() => import('./dashboard/pages/SettingsPage'));

// Optimized loading component with minimal footprint
const EnhancedLoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-black">
    <div className="text-center p-8">
      <div className="w-12 h-12 mx-auto mb-4 relative">
        <div className="absolute inset-0 rounded-full border-2 border-gray-800"></div>
        <div className="absolute inset-0 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
      </div>
      <p className="text-white font-medium">Loading...</p>
    </div>
  </div>
);

function App() {
  // Initialize performance optimizations
  const { prefetchRoute } = usePerformance();
  
  return (
    <AuthProvider>
      <Router>
        <div className="App min-h-screen bg-black text-white">
            <Navbar />
            
            <main className="flex-1 min-h-screen">
              <Suspense fallback={<EnhancedLoadingFallback />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/features" element={<FeaturesPage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  
                  {/* Auth Routes */}
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="/login" element={<AuthPage />} />
                  <Route path="/register" element={<AuthPage />} />
                  
                  {/* Protected Dashboard Routes */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <DashboardOverview />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/upload" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <UploadPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/reports" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <ReportsPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/analytics" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <AnalyticsPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/models" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <ModelsPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                  
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <SettingsPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  } />
                </Routes>
              </Suspense>
            </main>
            
            <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;