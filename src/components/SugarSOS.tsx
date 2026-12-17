import { useState } from "react";

import Button from "./Button";
import Modal from "./Modal";
import SpeechBubble from "./SpeechBubble";
import AppIcon from "./AppIcon";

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

// Pick a random image without repeating the previous one.
function getRandomSugarImage(previousImage?: string) {
  const availableImages = SUGAR_IMAGES.filter(
    (image) => image !== previousImage,
  );

  const randomIndex = Math.floor(Math.random() * availableImages.length);

  return availableImages[randomIndex];
}

// Use the sleepy image for the sleep-related message.
function getMessageImage(message: SugarMessage, previousImage?: string) {
  if (message.id === 41) {
    return "/images/sleepy.png";
  }

  return getRandomSugarImage(previousImage);
}

function SugarSOS() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<SugarMessage[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState(() => getRandomSugarImage());

  const currentMessage = messages[currentIndex];

  // Open SOS with shuffled messages and a matching expression.
  const handleOpen = () => {
    const shuffled = shuffleSugarMessages();
    const firstMessage = shuffled[0];

    setMessages(shuffled);
    setCurrentIndex(0);
    setCurrentImage(getMessageImage(firstMessage, currentImage));
    setIsOpen(true);
  };

  // Show the next message and a new random expression.
  const handleNextMessage = () => {
    let nextMessages = messages;
    let nextIndex = currentIndex + 1;

    if (currentIndex >= messages.length - 1) {
      nextMessages = shuffleSugarMessages();
      nextIndex = 0;

      // Avoid showing the last message again immediately.
      if (
        nextMessages.length > 1 &&
        nextMessages[0].id === currentMessage?.id
      ) {
        [nextMessages[0], nextMessages[1]] = [nextMessages[1], nextMessages[0]];
      }

      setMessages(nextMessages);
    }

    setCurrentIndex(nextIndex);

    const nextMessage = nextMessages[nextIndex];

    setCurrentImage((previousImage) =>
      getMessageImage(nextMessage, previousImage),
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
            className="text-xl font-black text-(--color-bg-light)"
          >
            Sugar SOS!
          </h2>

          <p className="mt-1 text-sm text-(--color-bg-light)">
            You better think twice...
          </p>

          <div className="mt-5 flex items-center gap-3">
            <img
              src={currentImage}
              alt="Sugar the cat"
              className="h-24 w-24 shrink-0 object-contain"
            />

            <SpeechBubble tail="left" className="flex-1">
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