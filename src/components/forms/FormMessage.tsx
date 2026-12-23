interface FormMessageProps {
  message: string;
  type?: "success" | "error" | "info";
}

export default function FormMessage({
  message,
  type = "info",
}: FormMessageProps) {
  const styles = {
    success: "border-green-200 bg-green-50 text-green-800",
    error: "border-red-200 bg-red-50 text-red-800",
    info: "border-info bg-info/30 text-text-primary",
  };

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`rounded-lg border px-4 py-3 text-sm ${styles[type]}`}
    >
      {message}
    </div>
  );
}