interface FieldErrorProps {
  message?: string;
}

const FieldError = ({ message }: FieldErrorProps) => {
  if (!message) return null;

  return <p className="mt-1 text-xs text-red-600">{message}</p>;
};

export default FieldError;
