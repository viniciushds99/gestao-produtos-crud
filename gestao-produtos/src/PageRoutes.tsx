import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { Layout } from "./pages/layout";
import { ProductList } from "./pages/ProductList";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./pages/ProtectedRoutes";
import { ProductProvider } from "./contexts/ProductContext";

export const PageRoutes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <Routes>
            <Route index path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Layout />}>
              <Route
                path="/produtos/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/produtos/listaProdutos"
                element={
                  <ProtectedRoute>
                    <ProductList />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};
