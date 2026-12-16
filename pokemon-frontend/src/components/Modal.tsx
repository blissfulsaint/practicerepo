import classes from './Modal.module.css';

interface ModalProps {
  onClose: () => void,
  children: React.ReactNode
}

export default function Modal({children, onClose}: ModalProps) {
  return (
    <>
      <div className={classes.backdrop} onClick={onClose} />
      <dialog open className={classes.modal}>
        {children}
      </dialog>
    </>
  )
}