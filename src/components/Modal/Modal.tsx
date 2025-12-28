import { createPortal } from "react-dom";
import styled from "./Modal.module.css";
import type { Photo } from "../../types/photo";
import { useEffect } from "react";
const modalRoot = document.getElementById("modal-root");

interface ModalProps {
  photo: Photo;
  onClose(): void;
  children: React.ReactNode;
}

export default function Modal({ photo, children, onClose }: ModalProps) {
  
  useEffect(() => {
    const handleEsk = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsk)

    return () => {
      window.removeEventListener("keydown", handleEsk);
      document.body.style.overflow = "auto";
    }

  }, [onClose]);

  console.log("Modal rendered", photo);
  return createPortal(
    <div onClick={onClose} className={styled.backdrop} role="dialog" aria-modal="true">
      <div onClick={(event) => event.stopPropagation()} className={styled.modal}>
        <button onClick={onClose} className={styled.closeButton} aria-label="Close modal">
          &times;
        </button>
        {children}
      </div>
    </div>
    , modalRoot!)
};
