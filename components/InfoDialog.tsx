"use client";

import { X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";

type InfoDialogProps = {
  label: string;
  title: string;
  children: ReactNode;
};

export default function InfoDialog({ label, title, children }: InfoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        className="inline-flex min-h-8 cursor-pointer items-center rounded-sm py-1 text-left text-[13px] leading-5 text-on-navy-muted transition-colors duration-200 ease-soft hover:text-white focus-visible:outline-white"
      >
        {label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[26px] border border-line bg-surface p-0 text-ink shadow-card"
      >
        <div className="relative p-7 sm:p-8">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close dialog"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-200 ease-soft hover:bg-page hover:text-ink"
          >
            <X size={19} strokeWidth={2} aria-hidden="true" />
          </button>
          <p className="text-sm font-semibold leading-6 text-accent">
            Prototype information
          </p>
          <h2
            id={titleId}
            className="mt-2 pr-10 font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink"
          >
            {title}
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-secondary">
            {children}
          </div>
        </div>
      </dialog>
    </>
  );
}
