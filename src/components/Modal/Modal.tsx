import { useEffect } from "react";
import css from "./Modal.module.css";
import { createPortal } from "react-dom";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        return onClose();
      }
    };
      
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    }

  }, [onClose])

  return createPortal(
    <div onClick={onClose} className={css.backdrop} role="dialog" aria-modal="true">
      <div onClick={(event) => event.stopPropagation()} className={css.modal}>{children}</div>
    </div>,
    document.getElementById("modal-root") as HTMLElement
  )}
