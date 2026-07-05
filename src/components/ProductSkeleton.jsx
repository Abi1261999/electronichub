export default function ProductSkeleton() {
  return (
    <div
      className="
        animate-pulse
        bg-white
        dark:bg-slate-800
        rounded-2xl
        shadow-lg
        overflow-hidden
      "
    >
      {/* Image */}
      <div className="h-56 bg-gray-300 dark:bg-slate-700"></div>

      {/* Content */}
      <div className="p-5 space-y-4">

        <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded w-3/4"></div>

        <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded w-1/2"></div>

        <div className="h-8 bg-gray-300 dark:bg-slate-700 rounded"></div>

      </div>

    </div>
  );
}