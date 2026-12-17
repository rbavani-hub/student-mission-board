"use client";

type Task = {
  id: number;
  title: string;
  subject: string;
  type: string;
  priority: string;
  deadline: string;
  progress: number;
  xp: number;
};

type AddMissionProps = {
  onAdd: (task: Task) => void;
  onClose: () => void;
  editingTask: Task | null;
};

export default function AddMission({
  onAdd,
  onClose,
  editingTask,
}: AddMissionProps) {

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const task: Task = {
      id: editingTask?.id ?? Date.now(),

      title: String(data.get("title")),

      subject: String(data.get("subject")),

      type: String(data.get("type")),

      priority: String(data.get("priority")),

      deadline: String(data.get("deadline")),

      progress: editingTask?.progress ?? 0,

      xp: editingTask?.xp ?? 20,
    };

    onAdd(task);
    onClose();
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">

        {/* HEADER */}

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              {editingTask
                ? "✏️ Edit Mission"
                : "🚀 New Mission"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {editingTask
                ? "Update your mission details"
                : "Create a new academic mission"}
            </p>

          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
          >
            ✕
          </button>

        </div>


        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* TITLE */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Mission Name
            </label>

            <input
              name="title"
              defaultValue={editingTask?.title ?? ""}
              placeholder="Example: DBMS Assignment"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>


          {/* SUBJECT */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Subject
            </label>

            <input
              name="subject"
              defaultValue={editingTask?.subject ?? ""}
              placeholder="Example: Database Management Systems"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>


          {/* TYPE */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Type
            </label>

            <select
              name="type"
              defaultValue={editingTask?.type ?? "Assignment"}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
            >
              <option>Assignment</option>
              <option>Study</option>
              <option>Lab</option>
              <option>Coding</option>
              <option>Exam</option>
              <option>Project</option>
            </select>

          </div>


          {/* PRIORITY */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Priority
            </label>

            <select
              name="priority"
              defaultValue={editingTask?.priority ?? "Medium"}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

          </div>


          {/* DEADLINE */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Deadline
            </label>

            <input
              name="deadline"
              defaultValue={editingTask?.deadline ?? ""}
              placeholder="Example: Tomorrow"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>


          {/* BUTTON */}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white shadow-md transition hover:bg-blue-700"
          >
            {editingTask
              ? "💾 Save Changes"
              : "🚀 Create Mission"}
          </button>

        </form>

      </div>

    </div>
  );
}