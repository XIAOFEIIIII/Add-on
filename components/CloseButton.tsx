interface CloseButtonProps {
  onClick?: () => void;
}

export default function CloseButton({ onClick }: CloseButtonProps) {
  return (
    <button
      onClick={onClick}
      className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center
                 text-text-caption hover:text-text-title transition-colors"
      aria-label="关闭对话框"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M12.8 4.1L8.9 8l3.9 3.9-0.8 0.8L8.1 8.8l-3.9 3.9-0.8-0.8L7.3 8 3.4 4.1l0.8-0.8L8.1 7.2l3.9-3.9z"/>
      </svg>
    </button>
  );
}