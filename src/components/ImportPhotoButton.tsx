"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import type { ChangeEvent } from "react";
import { shrinkPhoto } from "@/utils/shrinkPhoto";
import styles from "./ImportPhotoButton.module.css";

type ImportPhotoButtonProps = {
  mealId: string;
  hasPhoto: boolean;
};

export function ImportPhotoButton({ mealId, hasPhoto }: ImportPhotoButtonProps) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function importPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Cleared so that choosing the same file again still counts as a change.
    event.target.value = "";
    if (!file) return;

    setErrorMessage(null);
    startSaving(async () => {
      let photo: Blob;
      try {
        photo = await shrinkPhoto(file);
      } catch {
        setErrorMessage("That file couldn’t be opened. Try a JPG or PNG.");
        return;
      }

      try {
        const response = await fetch(`/api/meals/${mealId}/photo`, { method: "PUT", body: photo });
        if (!response.ok) throw new Error(`Saving failed with status ${response.status}`);
        router.refresh();
      } catch {
        setErrorMessage("The photo couldn’t be saved. Please try again.");
      }
    });
  }

  const label = hasPhoto ? "Change photo" : "Add photo";

  return (
    <>
      <button
        className={styles.button}
        type="button"
        disabled={isSaving}
        onClick={() => fileInput.current?.click()}
      >
        <span>{isSaving ? "Saving…" : label}</span>
      </button>
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={importPhoto} />
      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}
    </>
  );
}
