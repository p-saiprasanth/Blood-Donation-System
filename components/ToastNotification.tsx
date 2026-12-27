import { ToastType } from '../types';
type Props = { message: string; type: ToastType; onClose: () => void };
export function ToastNotification({ message,type,onClose }: Props) {
  return <div className={'toast toast-' + type} role="status"><span>{message}</span><button className="close" onClick={onClose} aria-label="Dismiss notification">×</button></div>;
}
