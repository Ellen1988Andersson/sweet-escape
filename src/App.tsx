import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import ThemeContextProvider from "./context/ThemeContextProvider";
import useTheme from "./hooks/useTheme";
import { useProgress } from "./hooks/useProgress";

import Home from "./pages/Home";
import Progress from "./pages/Progress";
import Streak from "./pages/Streak";
import Profile from "./pages/Profile";
import CheckIn from "./pages/CheckIn";
import Start from "./pages/Start";
import Navbar from "./components/Navbar";
import ThemeSwitcher from "./components/ThemeSwitcher";
import StorageError from "./components/StorageError";
import ScrollToTop from "./components/ScrollToTop";

function AppContent() {
  const { theme } = useTheme();
  const { storageError, clearStorageError } = useProgress();

  return (
    <div className={`app ${theme} min-h-screen`}>
      <ThemeSwitcher />

      <main className="mx-auto min-h-screen max-w-md px-5 pb-20 pt-0 md:max-w-2xl md:pb-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/streak" element={<Streak />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/check-in" element={<CheckIn />} />
          <Route path="/start" element={<Start />} />
        </Routes>
      </main>

      <Navbar />

      {storageError && (
        <StorageError error={storageError} onDismiss={clearStorageError} />
      )}
    </div>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <ProgressProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppContent />
        </BrowserRouter>
      </ProgressProvider>
    </ThemeContextProvider>
  );
}

export default App;