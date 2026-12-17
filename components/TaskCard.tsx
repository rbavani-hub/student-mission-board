"use client";

import ProgressBar from "./ProgressBar";

type TaskCardProps = {
  id: number;
  title: string;
  subject: string;
  type: string;
  priority: string;
  deadline: string;
  progress: number;
  xp: number;
  onDelete: (id: number) => void;
  onProgress: (id: number) => void;
  onEdit: (id: number) => void;
};

export default function TaskCard({
  id,
  title,
  subject,
  type,
  priority,
  deadline,
  progress,
  xp,
  onDelete,
  onProgress,
  onEdit,
}: TaskCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* TOP SECTION */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            {title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {subject}
          </p>
        </div>

        {/* PRIORITY */}

        <span
          className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
            priority === "High"
              ? "bg-red-100 text-red-600"
              : priority === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-600"
          }`}
        >
          {priority}
        </span>

      </div>


      {/* INFORMATION */}

      <div className="mt-5 flex flex-wrap gap-3">

        <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
          📚 {type}
        </span>

        <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">
          📅 {deadline}
        </span>

        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
          ⭐ +{xp} XP
        </span>

      </div>


      {/* PROGRESS */}

      <ProgressBar progress={progress} />


      {/* BOTTOM */}

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">

        <div>

          {progress === 100 ? (
            <span className="font-semibold text-green-600">
              ✅ Mission Complete
            </span>
          ) : (
            <span className="font-medium text-slate-500">
              🔥 {progress}% completed
            </span>
          )}

        </div>


        {/* ACTION BUTTONS */}

        <div className="flex flex-wrap gap-2">

          {/* EDIT */}

          <button
            onClick={() => onEdit(id)}
            className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            ✏️ Edit
          </button>


          {/* CONTINUE */}

          {progress < 100 ? (
            <button
              onClick={() => onProgress(id)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              ▶ Continue
            </button>
          ) : (
            <button
              disabled
              className="cursor-not-allowed rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-600"
            >
              ✅ Completed
            </button>
          )}


          {/* DELETE */}

          <button
            onClick={() => onDelete(id)}
            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          >
            🗑 Delete
          </button>

        </div>

      </div>

    </div>
  );
}