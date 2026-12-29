"use client";

import { Modal } from "@mantine/core";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Meal } from "@/types/Country";
import styles from "./DeleteMealButton.module.css";

type DeleteMealButtonProps = {
  meal: Meal;
};

export function DeleteMealButton({ meal }: DeleteMealButtonProps) {
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [isDeleting, startDeleting] = useTransition();

  function askToConfirm() {
    setHasFailed(false);
    setIsConfirming(true);
  }

  function deleteMeal() {
    setHasFailed(false);
    startDeleting(async () => {
      try {
        const response = await fetch(`/api/meals/${meal.id}`, { method: "DELETE" });
        if (!response.ok) throw new Error(`Deleting failed with status ${response.status}`);
        // Replaces this page, so the browser's back button doesn't lead to a missing recipe.
        router.replace("/");
        router.refresh();
      } catch {
        setHasFailed(true);
      }
    });
  }

  return (
    <>
      <button className={styles.open} type="button" onClick={askToConfirm}>
        <span>Delete recipe</span>
      </button>

      <Modal
        opened={isConfirming}
        onClose={() => setIsConfirming(false)}
        title={`Delete ${meal.name}?`}
        centered
        withCloseButton={false}
        overlayProps={{ color: "#000000", backgroundOpacity: 0.65 }}
        classNames={{ content: styles.dialog, header: styles.header, title: styles.title }}
      >
        <p className={styles.message}>It will no longer appear in the app.</p>
        {hasFailed && (
          <p className={styles.message} role="alert">
            The recipe couldn’t be deleted. Please try again.
          </p>
        )}

        <div className={styles.actions}>
          <button
            className={styles.cancel}
            type="button"
            disabled={isDeleting}
            onClick={() => setIsConfirming(false)}
          >
            <span>Keep recipe</span>
          </button>
          <button
            className={styles.confirm}
            type="button"
            disabled={isDeleting}
            onClick={deleteMeal}
          >
            <span>{isDeleting ? "Deleting…" : "Delete recipe"}</span>
          </button>
        </div>
      </Modal>
    </>
  );
}
