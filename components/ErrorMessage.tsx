interface ErrorMessageProps {
    message: string
    onRetry?: () => void
  }
  
  export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
        <div className="text-red-600 text-xl font-semibold mb-4">
          {message}
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        )}
      </div>
    )
  }