import { memo } from "react";

function LoadingButton({
  isLoading = false,
  children,
  className = "",
  disabled = false,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={isLoading || disabled}
      className={`${className} ${isLoading || disabled ? "opacity-75 cursor-not-allowed" : ""}`}
    >
      <span className={isLoading ? "opacity-0" : ""}>{children}</span>
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
        </span>
      )}
    </button>
  );
}

export default memo(LoadingButton);
