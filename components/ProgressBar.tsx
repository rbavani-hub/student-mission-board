type ProgressBarProps = {
  progress: number;
};

export default function ProgressBar({
  progress,
}: ProgressBarProps) {
  return (
    <div className="mt-4">

      <div className="mb-2 flex items-center justify-between">

        <span className="text-sm font-medium text-slate-600">
          Progress
        </span>

        <span className="text-sm font-bold text-blue-600">
          {progress}%
        </span>

      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">

        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-500"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}