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

function AppContent() {
	const { theme, setTheme } = useTheme();

	return (
		<div className={`app ${theme} min-h-screen`}>
			<header className="mx-auto flex max-w-md items-center justify-end gap-3 px-5 pt-5 md:max-w-2xl">
				<span className="text-xs font-bold tracking-wide">
					Choose theme
				</span>

				<button
					type="button"
					onClick={() => setTheme("emerald")}
					aria-label="Choose Emerald theme"
					aria-pressed={theme === "emerald"}
					className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#064E3B] shadow-md transition-transform hover:scale-110"
				>
					{theme === "emerald" && (
						<span className="text-sm font-black text-white">✓</span>
					)}
				</button>

				<button
					type="button"
					onClick={() => setTheme("violet")}
					aria-label="Choose Violet theme"
					aria-pressed={theme === "violet"}
					className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#FF4696] shadow-md transition-transform hover:scale-110"
				>
					{theme === "violet" && (
						<span className="text-sm font-black text-white">✓</span>
					)}
				</button>
			</header>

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