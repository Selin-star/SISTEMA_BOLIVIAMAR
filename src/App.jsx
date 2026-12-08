import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/auth/ProtectedRoute.jsx'
import { AppShell } from './components/layout/AppShell.jsx'
import { PageLoader } from './components/ui/PageLoader.jsx'
import { TooltipLayer } from './components/ui/TooltipLayer.jsx'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { InventoryProvider } from './context/InventoryContext.jsx'
import { SectionGuideProvider } from './context/SectionGuideContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { homeForRole } from './lib/auth.js'
import { StoreHomePage } from './pages/store/StoreHomePage.jsx'

const loadPage = (loader, exportName) =>
  lazy(() => loader().then((module) => ({ default: module[exportName] })))

const AlertsPage = loadPage(() => import('./pages/AlertsPage.jsx'), 'AlertsPage')
const KardexPage = loadPage(() => import('./pages/KardexPage.jsx'), 'KardexPage')
const LoginPage = loadPage(() => import('./pages/LoginPage.jsx'), 'LoginPage')
const MovementsPage = loadPage(() => import('./pages/MovementsPage.jsx'), 'MovementsPage')
const NotFoundPage = loadPage(() => import('./pages/NotFoundPage.jsx'), 'NotFoundPage')
const ProfilePage = loadPage(() => import('./pages/ProfilePage.jsx'), 'ProfilePage')
const RegisterPage = loadPage(() => import('./pages/RegisterPage.jsx'), 'RegisterPage')
const ReportsPage = loadPage(() => import('./pages/ReportsPage.jsx'), 'ReportsPage')
const ResourcePage = loadPage(() => import('./pages/ResourcePage.jsx'), 'ResourcePage')
const AdminDashboardPage = loadPage(
  () => import('./pages/admin/AdminDashboardPage.jsx'),
  'AdminDashboardPage',
)
const NewSalePage = loadPage(() => import('./pages/admin/NewSalePage.jsx'), 'NewSalePage')
const SalesPage = loadPage(() => import('./pages/admin/SalesPage.jsx'), 'SalesPage')
const UsersPage = loadPage(() => import('./pages/admin/UsersPage.jsx'), 'UsersPage')
const EmployeeDashboardPage = loadPage(
  () => import('./pages/employee/EmployeeDashboardPage.jsx'),
  'EmployeeDashboardPage',
)
const AcademicPage = loadPage(() => import('./pages/report/AcademicPage.jsx'), 'AcademicPage')
const CartPage = loadPage(() => import('./pages/store/CartPage.jsx'), 'CartPage')
const CatalogPage = loadPage(() => import('./pages/store/CatalogPage.jsx'), 'CatalogPage')
const CheckoutPage = loadPage(() => import('./pages/store/CheckoutPage.jsx'), 'CheckoutPage')
const ClientDashboardPage = loadPage(
  () => import('./pages/store/ClientDashboardPage.jsx'),
  'ClientDashboardPage',
)
const MyOrdersPage = loadPage(() => import('./pages/store/MyOrdersPage.jsx'), 'MyOrdersPage')
const ProductDetailPage = loadPage(
  () => import('./pages/store/ProductDetailPage.jsx'),
  'ProductDetailPage',
)

function RouteFallback({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

const STAFF = ['admin', 'empleado']
const ADMIN = ['admin']
const CLIENT = ['cliente']

function RoleRedirect() {
  const { currentUser } = useAuth()
  return <Navigate to={currentUser ? homeForRole(currentUser.rol) : '/inicio'} replace />
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <InventoryProvider>
            <CartProvider>
              <SectionGuideProvider>
                <TooltipLayer />
                <Routes>
                  <Route path="/" element={<Navigate to="/inicio" replace />} />
                  <Route
                    path="/login"
                    element={
                      <RouteFallback>
                        <LoginPage />
                      </RouteFallback>
                    }
                  />
                  <Route
                    path="/registro"
                    element={
                      <RouteFallback>
                        <RegisterPage />
                      </RouteFallback>
                    }
                  />
                  <Route path="/informe" element={<Navigate to="/proyecto/generalidades" replace />} />
                  <Route element={<AppShell />}>
                    <Route path="/proyecto/generalidades" element={<AcademicPage chapter="generalidades" />} />
                    <Route path="/proyecto/estructurado" element={<AcademicPage chapter="estructurado" />} />
                    <Route path="/proyecto/objetos" element={<AcademicPage chapter="objetos" />} />
                    <Route path="/videos" element={<AcademicPage chapter="videos" />} />
                    <Route path="/inicio" element={<StoreHomePage />} />
                    <Route path="/catalogo" element={<CatalogPage />} />
                    <Route path="/producto/:id" element={<ProductDetailPage />} />
                    <Route path="/dashboard" element={<RoleRedirect />} />

                    <Route
                      path="/perfil"
                      element={
                        <ProtectedRoute roles={['admin', 'empleado', 'cliente']}>
                          <ProfilePage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/mi-cuenta"
                      element={
                        <ProtectedRoute roles={CLIENT}>
                          <ClientDashboardPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/carrito"
                      element={
                        <ProtectedRoute roles={CLIENT}>
                          <CartPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/checkout"
                      element={
                        <ProtectedRoute roles={CLIENT}>
                          <CheckoutPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/mis-compras"
                      element={
                        <ProtectedRoute roles={CLIENT}>
                          <MyOrdersPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <AdminDashboardPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin/usuarios"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <UsersPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin/empleados"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <UsersPage roleFilter="empleado" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/admin/clientes"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <UsersPage roleFilter="cliente" />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/empleado"
                      element={
                        <ProtectedRoute roles={['empleado']}>
                          <EmployeeDashboardPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/productos"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <ResourcePage type="productos" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/categorias"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <ResourcePage type="categorias" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/almacenes"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <ResourcePage type="almacenes" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/proveedores"
                      element={
                        <ProtectedRoute roles={ADMIN}>
                          <ResourcePage type="proveedores" />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/ventas"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <SalesPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/ventas/nueva"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <NewSalePage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/entradas"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <MovementsPage type="entradas" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/salidas"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <MovementsPage type="salidas" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/transferencias"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <MovementsPage type="transferencias" />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/kardex"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <KardexPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/alertas"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <AlertsPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/reportes"
                      element={
                        <ProtectedRoute roles={STAFF}>
                          <ReportsPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </SectionGuideProvider>
            </CartProvider>
          </InventoryProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
