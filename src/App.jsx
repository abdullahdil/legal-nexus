import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import './i18n/config';
import useAuthStore from './store/authStore';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Cases from './pages/Cases';
import NewCase from './pages/NewCase';
import CauseList from './pages/CauseList';
import CaseDetails from './pages/CaseDetails';
import LegalResearch from './pages/LegalResearch';
import CaseLawDetails from './pages/CaseLawDetails';
import Chat from './pages/Chat';
import Network from './pages/Network';
import LawyerProfile from './pages/LawyerProfile';
import Analytics from './pages/Analytics';
import Elections from './pages/Elections';
import ElectionDetails from './pages/ElectionDetails';
import AIAssistant from './pages/AIAssistant';
import Marketplace from './pages/Marketplace';
import CreateListing from './pages/CreateListing';
import ProductDetails from './pages/ProductDetails';
import Payments from './pages/Payments';
import FindLawyer from './pages/FindLawyer';
import QuickHire from './pages/QuickHire';
import ClientCases from './pages/ClientCases';
import Notifications from './pages/Notifications';
import DashboardLayout from './components/DashboardLayout';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  const { i18n } = useTranslation();

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background text-foreground">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cases" element={<Cases />} />
              <Route path="/cases/new" element={<NewCase />} />
              <Route path="/cases/cause-list" element={<CauseList />} />
              <Route path="/cases/:id" element={<CaseDetails />} />
              <Route path="/research" element={<LegalResearch />} />
              <Route path="/research/:id" element={<CaseLawDetails />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/network" element={<Network />} />
              <Route path="/network/:id" element={<LawyerProfile />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/elections" element={<Elections />} />
              <Route path="/elections/:id" element={<ElectionDetails />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/marketplace/new" element={<CreateListing />} />
              <Route path="/marketplace/:id" element={<ProductDetails />} />
              <Route path="/payments" element={<Payments />} />

              {/* Litigant Routes */}
              <Route path="/find-lawyer" element={<FindLawyer />} />
              <Route path="/quick-hire" element={<QuickHire />} />
              <Route path="/client/cases" element={<ClientCases />} />
              <Route path="/notifications" element={<Notifications />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
