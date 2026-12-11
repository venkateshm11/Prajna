import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { TopicReaderPage } from './pages/TopicReaderPage';
import { PracticePage } from './pages/PracticePage';
import { RevisionPage } from './pages/RevisionPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { SearchPage } from './pages/SearchPage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/subjects" element={<SubjectsPage />} />
      <Route path="/subjects/:subjectId" element={<SubjectsPage />} />
      <Route path="/subjects/:subjectId/topics/:topicId" element={<TopicReaderPage />} />
      <Route path="/practice" element={<PracticePage />} />
      <Route path="/practice/:topicId" element={<PracticePage />} />
      <Route path="/revision" element={<RevisionPage />} />
      <Route path="/bookmarks" element={<BookmarksPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/progress" element={<ProgressPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export const App: React.FC = () => (
  <LearningProvider>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </LearningProvider>
);

export default App;
