import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './layouts/AppShell.jsx';
import { ProtectedRoute } from './routes/ProtectedRoute.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { CoursePage } from './pages/CoursePage.jsx';
import { LessonPage } from './pages/LessonPage.jsx';
import { LibraryPage } from './pages/LibraryPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import { SearchPage } from './pages/SearchPage.jsx';
import { HospitalCaseStudyPage } from './pages/HospitalCaseStudyPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export function App() {
  return <Routes>
    <Route element={<AppShell />}>
      <Route index element={<DashboardPage />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="case-study" element={<HospitalCaseStudyPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="learn/:courseSlug" element={<ProtectedRoute><CoursePage /></ProtectedRoute>} />
      <Route path="learn/:courseSlug/lesson/:lessonId" element={<ProtectedRoute><LessonPage /></ProtectedRoute>} />
      <Route path="library" element={<ProtectedRoute><LibraryPage /></ProtectedRoute>} />
      <Route path="admin" element={<ProtectedRoute roles={['ADMIN']}><AdminPage /></ProtectedRoute>} />
      <Route path="404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Route>
  </Routes>;
}
