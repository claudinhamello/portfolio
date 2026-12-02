import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GerenciaRolagem } from './components/GerenciaRolagem';
import { Home } from './paginas/Home';
import { BeReady } from './paginas/BeReady';
import { FocusClinica } from './paginas/FocusClinica';
import { FastMoney } from './paginas/FastMoney';
import { Placas } from './paginas/Placas';
import { WokSaudavel } from './paginas/WokSaudavel';
import { SouJunior } from './paginas/SouJunior';
import { NaoEncontrada } from './paginas/NaoEncontrada';
import { rotas } from './conteudo';

export default function App() {
  return (
    <BrowserRouter>
      <GerenciaRolagem />
      <Routes>
        <Route path={rotas.home} element={<Home />} />
        <Route path={rotas.beready} element={<BeReady />} />
        {/* Endereço antigo do app de mochilas */}
        <Route path="/beready-app" element={<Navigate to={rotas.beready} replace />} />
        <Route path={rotas.focusClinica} element={<FocusClinica />} />
        <Route path={rotas.fastMoney} element={<FastMoney />} />
        <Route path={rotas.placas} element={<Placas />} />
        <Route path={rotas.wok} element={<WokSaudavel />} />
        <Route path={rotas.soujunior} element={<SouJunior />} />
        {/* Endereço que não existe */}
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </BrowserRouter>
  );
}
