import { memo } from "react";

function Skeleton({
  width = "100%",
  height = "h-4",
  rounded = "rounded-lg",
  className = "",
}) {
  return (
    <div
      className={`bg-gray-200 animate-pulse ${height} ${rounded} ${className}`}
      style={{ width }}
    />
  );
}

function SkeletonCard() {
  return (
    <div className="flex-1 min-w-[140px] p-5 rounded-xl border border-gray-200 bg-gray-50">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton width="40px" height="h-10" rounded="rounded-lg" />
        <Skeleton width="100px" height="h-4" />
      </div>
      <Skeleton width="80%" height="h-8" />
    </div>
  );
}

function SkeletonTable() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
          <Skeleton width="200px" height="h-4" />
          <Skeleton width="150px" height="h-4" />
          <Skeleton width="100px" height="h-4" />
          <Skeleton width="100px" height="h-4" />
        </div>
      ))}
    </div>
  );
}

function SkeletonChart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="space-y-4">
        <Skeleton width="200px" height="h-6" />
        <Skeleton width="150px" height="h-4" />
        <div className="space-y-2 mt-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} height="h-8" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(Skeleton);
export { SkeletonCard, SkeletonTable, SkeletonChart };
