import { useState } from "react";

import Button from "./Button";
import Modal from "./Modal";
import SpeechBubble from "./SpeechBubble";
import AppIcon from "./AppIcon";

import useTheme from "../hooks/useTheme";
import {
	shuffleSugarMessages,
	type SugarMessage,
} from "../utils/sugarMessages";

const SUGAR_IMAGES = [
	"/images/determined.png",
	"/images/happy_waving.png",
	"/images/sad.png",
	"/images/grumpy.png",
	"/images/peekaboo.png",
	"/images/confident.png",
];

// Pick a random image without repeating the previous one
function getRandomSugarImage(previousImage?: string) {
	const availableImages = SUGAR_IMAGES.filter(
		(image) => image !== previousImage,
	);

	const randomIndex = Math.floor(
		Math.random() * availableImages.length,
	);

	return availableImages[randomIndex];
}

function SugarSOS() {
	const { theme } = useTheme();

	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState<SugarMessage[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [currentImage, setCurrentImage] = useState(
		() => getRandomSugarImage(),
	);

	const currentMessage = messages[currentIndex];

	const bubbleVariant =
		theme === "violet" ? "dragonfruit" : "champagne";

	// Open SOS with shuffled messages and a random expression
	const handleOpen = () => {
		setMessages(shuffleSugarMessages());
		setCurrentIndex(0);
		setCurrentImage((previousImage) =>
			getRandomSugarImage(previousImage),
		);
		setIsOpen(true);
	};

	// Show the next message and a new random expression
	const handleNextMessage = () => {
		if (currentIndex < messages.length - 1) {
			setCurrentIndex((previousIndex) => previousIndex + 1);
		} else {
			// Shuffle again when all messages have been shown
			const shuffled = shuffleSugarMessages();

			// Avoid showing the last message again immediately
			if (
				shuffled.length > 1 &&
				shuffled[0].id === currentMessage?.id
			) {
				[shuffled[0], shuffled[1]] = [
					shuffled[1],
					shuffled[0],
				];
			}

			setMessages(shuffled);
			setCurrentIndex(0);
		}

		setCurrentImage((previousImage) =>
			getRandomSugarImage(previousImage),
		);
	};

	const handleClose = () => {
		setIsOpen(false);
	};

	return (
		<>
			<Button
				type="button"
				variant="danger"
				onClick={handleOpen}
				ariaLabel="Open Sugar SOS for help with sugar cravings"
			>
				<AppIcon icon="solar:danger-triangle-bold" size={20} />
				PANIC BUTTON
			</Button>

			{isOpen && currentMessage && (
				<Modal
					onClose={handleClose}
					labelledBy="sugar-sos-title"
					className="text-center"
				>
					<h2
						id="sugar-sos-title"
						className="text-xl font-black text-(--color-badge)"
					>
						Sugar SOS!
					</h2>

					<p className="mt-1 text-sm text-(--color-badge)/80">
						Think twice before reaching for sugar.
					</p>

					<div className="mt-5 flex items-center gap-3">
						<img
							src={currentImage}
							alt="Sugar the cat"
							className="h-24 w-24 shrink-0 object-contain"
						/>

						<SpeechBubble
							variant={bubbleVariant}
							tail="left"
							className="flex-1"
						>
							<p aria-live="polite" aria-atomic="true">
								{currentMessage.message}
							</p>
						</SpeechBubble>
					</div>

					<div className="mt-6 flex items-center justify-end gap-2.5">

						<Button
							type="button"
							variant="primary"
							size="sm"
							onClick={handleNextMessage}
						>
							TELL ME MORE!
						</Button>
					</div>

				</Modal>
			)}
		</>
	);
}

export default SugarSOS;