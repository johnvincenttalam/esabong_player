import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Providers } from "@/app/providers";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { LiveEventPage } from "@/pages/LiveEventPage";
import { HistoryPage } from "@/pages/HistoryPage";
import { OpenBetsPage } from "@/pages/OpenBetsPage";
import { AccountPage } from "@/pages/AccountPage";
import { SignInPage } from "@/pages/SignInPage";
import { WalletPage } from "@/pages/WalletPage";
import { LimitsPage } from "@/pages/LimitsPage";
import { useSyncDocumentLocale } from "@/i18n";

function AppShell() {
  useSyncDocumentLocale();

  return (
    <Routes>
      <Route path="/sign-in" element={<SignInPage />} />
      <Route element={<MainLayout />}>
        <Route
          index
          element={
            <ProtectedRoute>
              <LiveEventPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="history"
          element={
            <ProtectedRoute>
              <HistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="my-bets"
          element={
            <ProtectedRoute>
              <OpenBetsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="wallet"
          element={
            <ProtectedRoute>
              <WalletPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="account"
          element={
            <ProtectedRoute>
              <AccountPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="account/limits"
          element={
            <ProtectedRoute>
              <LimitsPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Providers>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <AppShell />
      </BrowserRouter>
    </Providers>
  );
}
