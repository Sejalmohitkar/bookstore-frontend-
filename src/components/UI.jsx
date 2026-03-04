export function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
      <p className="text-gray-500 text-sm">{message}</p>
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-3xl">⚠️</div>
      <div className="text-center">
        <p className="text-gray-800 font-medium mb-1">Something went wrong</p>
        <p className="text-red-500 text-sm mb-4">{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="btn-secondary text-sm">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ title = 'No books found', description = '' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="text-5xl">📚</div>
      <p className="font-semibold text-gray-700 text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>{title}</p>
      {description && <p className="text-gray-400 text-sm text-center max-w-xs">{description}</p>}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="bg-gray-200" style={{ paddingBottom: '140%' }} />
      <div className="p-4 space-y-2">
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-3 bg-gray-200 rounded w-1/4 mt-4" />
      </div>
    </div>
  );
}
