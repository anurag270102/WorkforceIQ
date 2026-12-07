import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLoader } from '../components/organisms/AppLoader';
import { ROUTES } from '../config/routes';

const DashboardPage = lazy(() => import('../components/pages/DashboardPage'));

function App() {
  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<AppLoader />}>
          <Routes>
            <Route path={ROUTES.HOME} element={<DashboardPage />} />
            <Route path={ROUTES.NOT_FOUND} element={<Navigate to={ROUTES.HOME} replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
