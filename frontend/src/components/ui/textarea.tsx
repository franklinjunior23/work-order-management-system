type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  className?: string;
  error?: string;
  label?: string;
};

export default function Textarea({ className, ...props }: TextareaProps) {
  return (
    <>
      {props.label && (
        <label className="">{props.label}</label>
      )}
      <textarea
        {...props}
        className={`w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
      {props.error && (
        <span className="text-sm text-red-600">{props.error}</span>
      )}
    </>
  );
}
