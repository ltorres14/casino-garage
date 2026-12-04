import { Route, Routes } from 'react-router-dom';
import { SlotsDemoPage } from './pages/SlotsDemoPage.js';

function NotFoundPage() {
  return <main className="landing"><h1>Página no encontrada</h1></main>;
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SlotsDemoPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
