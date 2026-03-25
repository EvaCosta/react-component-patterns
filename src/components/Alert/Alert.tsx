import { cva, type VariantProps } from "class-variance-authority";
import "./Alert.css";

const alertVariants = cva("alert", {
  variants: {
    type: {
      success: "alert--success",
      error: "alert--error",
      warning: "alert--warning",
      info: "alert--info",
    },
  },
  defaultVariants: {
    type: "info",
  },
});

const ICONS: Record<string, string> = {
  success: "✅",
  error: "❌",
  warning: "⚠️",
  info: "ℹ️",
};

export interface AlertProps extends VariantProps<typeof alertVariants> {
  title: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function Alert({ title, children, type, dismissible = false, onDismiss }: AlertProps) {
  const typeKey = type ?? "info";

  return (
    <div className={alertVariants({ type })}>
      <span className="alert__icon">{ICONS[typeKey]}</span>
      <div className="alert__content">
        <strong className="alert__title">{title}</strong>
        <p className="alert__message">{children}</p>
      </div>
      {dismissible && (
        <button className="alert__close" onClick={onDismiss}>✕</button>
      )}
    </div>
  );
}
