import Modal from "./Modal";
import AppIcon from "./AppIcon";

interface StorageErrorProps {
  error: string;
  onDismiss: () => void;
}

function getErrorTitle(error: string): string {
  if (error.includes("quota")) {
    return "Storage full";
  }

  if (error.includes("blocked")) {
    return "Browser storage unavailable";
  }

  if (error.includes("corrupted")) {
    return "Saved data reset";
  }

  return "Unable to save progress";
}

function getErrorDescription(error: string): string {
  if (error.includes("quota")) {
    return "Your browser storage is full. Try clearing some browser storage or site data, then try again. Be aware that clearing site data may also delete your saved progress.";
  }

  if (error.includes("blocked")) {
    return "Your browser is blocking access to local storage. Check your browser settings and allow site data for this website before trying again.";
  }

  if (error.includes("corrupted")) {
    return "Your saved data could not be read, so it has been reset. You can continue using the app, but your previous saved progress may no longer be available.";
  }

  return "Something went wrong while accessing your saved progress. Please try again.";
}

function StorageError({ error, onDismiss }: StorageErrorProps) {
  const title = getErrorTitle(error);
  const description = getErrorDescription(error);

  return (
    <Modal
      onClose={onDismiss}
      labelledBy="storage-error-title"
      className="text-center"
    >
      <div className="flex items-center justify-center gap-2">
        <AppIcon icon="solar:danger-triangle-bold" size={24} />
        <h2
          id="storage-error-title"
          className="text-xl font-black text-(--color-bg-light)"
        >
          {title}
        </h2>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-(--color-bg-light)">
        {description}
      </p>
    </Modal>
  );
}

export default StorageError;