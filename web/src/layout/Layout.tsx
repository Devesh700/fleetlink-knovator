import { Toaster } from "react-hot-toast";
import Navigation from "./Navigation";
interface LayoutProps {
  children: React.ReactElement
}
const Layout = ({ children }: LayoutProps) => {
  return (
     <div className="min-h-dvh bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full blur-3xl bg-emerald-500/10" />
        <div className="absolute -top-10 right-0 h-72 w-72 rounded-full blur-3xl bg-cyan-500/10" />
      </div>

      <Navigation />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        {children}
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#4ade80',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
};

export default Layout;