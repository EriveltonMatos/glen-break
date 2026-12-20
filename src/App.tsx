import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Draw from './pages/Draw';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* Página de uso interno (live). Não aparece na navbar: acesse digitando /sorteio */}
      <Route path="/sorteio" element={<Draw />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
