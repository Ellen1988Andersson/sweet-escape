import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProgressProvider } from "./context/ProgressContext";
import ThemeContextProvider from "./context/ThemeContextProvider";
import useTheme from "./hooks/useTheme";

import Home from "./pages/Home";
import Progress from "./pages/Progress";
import Streak from "./pages/Streak";
import Profile from "./pages/Profile";
import CheckIn from "./pages/CheckIn";
import Start from "./pages/Start";
import Navbar from "./components/Navbar";
import ThemeSwitcher from "./components/ThemeSwitcher";

function AppContent() {
	const { theme } = useTheme();

	return (
		<div className={`app ${theme} min-h-screen`}>
			<ThemeSwitcher />

			<main className="mx-auto min-h-screen max-w-md px-5 pb-32 pt-8 md:max-w-2xl">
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
		</div>
	);
}

function App() {
	return (
		<ThemeContextProvider>
			<ProgressProvider>
				<BrowserRouter>
					<AppContent />
				</BrowserRouter>
			</ProgressProvider>
		</ThemeContextProvider>
	);
}

export default App;