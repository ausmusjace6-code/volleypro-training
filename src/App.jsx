import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import { StoreProvider } from '@/lib/store';
import AppShell from '@/components/AppShell';
import Home from '@/pages/Home';
import Train from '@/pages/Train';
import Drills from '@/pages/Drills';
import Practices from '@/pages/Practices';
import PracticeDetail from '@/pages/PracticeDetail';
import Progress from '@/pages/Progress';
import Profile from '@/pages/Profile';
import Session from '@/pages/Session';
import Development from '@/pages/Development';
import Vertical from '@/pages/Vertical';
import ClubVolleyball from '@/pages/ClubVolleyball';

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <StoreProvider>
          <Router>
            <ScrollToTop />
            <Routes>
              <Route element={<AppShell />}>
                <Route path="/" element={<Home />} />
                <Route path="/train" element={<Train />} />
                <Route path="/drills" element={<Drills />} />
                <Route path="/practices" element={<Practices />} />
                <Route path="/practices/:id" element={<PracticeDetail />} />
                <Route path="/development" element={<Development />} />
                <Route path="/vertical" element={<Vertical />} />
                <Route path="/club" element={<ClubVolleyball />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
              <Route path="/session" element={<Session />} />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Router>
          <Toaster />
        </StoreProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App