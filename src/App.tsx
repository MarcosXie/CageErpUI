import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AuthProvider from './auth/AuthProvider'
import AppLayout from './components/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'

const ApresentacaoPage = lazy(() => import('./pages/ApresentacaoPage'))
const CageClustersPage = lazy(() => import('./pages/CageClustersPage'))
const CageOutsPage = lazy(() => import('./pages/CageOutsPage'))
const CageOutsRealtimePage = lazy(() => import('./pages/CageOutsRealtimePage'))
const CageOutsReportPage = lazy(() => import('./pages/CageOutsReportPage'))
const ClientesPage = lazy(() => import('./pages/ClientesPage'))
const FuncionariosPage = lazy(() => import('./pages/FuncionariosPage'))
const HomePage = lazy(() => import('./pages/HomePage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const ProdutosPage = lazy(() => import('./pages/ProdutosPage'))
const RejeitosPage = lazy(() => import('./pages/RejeitosPage'))
const InstaladoresPage = lazy(() => import('./pages/InstaladoresPage'))
const UnidadesPage = lazy(() => import('./pages/UnidadesPage'))
const VendasPage = lazy(() => import('./pages/VendasPage'))

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="p-6 text-sm text-[#5e675f]" role="status">Carregando página...</div>}>
          <Routes>
            <Route path="/apresentacao" element={<ApresentacaoPage />} />
            <Route path="/apresentacao/fluxos" element={<ApresentacaoPage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route index element={<HomePage />} />
                <Route path="clientes" element={<ClientesPage />} />
                <Route path="unidades" element={<UnidadesPage />} />
                <Route path="cageclusters" element={<CageClustersPage />} />
                <Route path="funcionarios" element={<FuncionariosPage />} />
                <Route path="cageouts" element={<CageOutsPage />} />
                <Route path="produtos" element={<ProdutosPage />} />
                <Route path="relatorios/vendas" element={<VendasPage />} />
                <Route path="relatorios/rejeitos" element={<RejeitosPage />} />
                <Route path="relatorios/monitoramento" element={<CageOutsReportPage />} />
                <Route path="relatorios/monitoramento/:cageOutId/realtime" element={<CageOutsRealtimePage />} />
                <Route path="instaladores" element={<InstaladoresPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}
