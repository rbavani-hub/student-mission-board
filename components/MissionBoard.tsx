"use client";

import { useEffect, useState } from "react";

import Navbar from "./Navbar";
import StatsCard from "./StatsCard";
import TaskCard from "./TaskCard";
import AddMission from "./AddMission";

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

const initialTasks: Task[] = [
  {
    id: 1,
    title: "DBMS Assignment",
    subject: "Database Management Systems",
    type: "Assignment",
    priority: "High",
    deadline: "Today",
    progress: 80,
    xp: 30,
  },
  {
    id: 2,
    title: "React Chapter 5",
    subject: "React Foundations",
    type: "Study",
    priority: "Medium",
    deadline: "Tomorrow",
    progress: 40,
    xp: 20,
  },
  {
    id: 3,
    title: "Java Coding Practice",
    subject: "Programming",
    type: "Coding",
    priority: "Low",
    deadline: "Aug 15",
    progress: 100,
    xp: 40,
  },
];

export default function MissionBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

useEffect(() => {
  const saved = localStorage.getItem("student-missions");

  if (saved) {
    setTasks(JSON.parse(saved));
  }
}, []);

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  useEffect(() => {
    localStorage.setItem(
      "student-missions",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  function saveTask(task: Task) {
    if (editingTask) {
      setTasks((current) =>
        current.map((item) =>
          item.id === editingTask.id ? task : item
        )
      );

      setEditingTask(null);
    } else {
      setTasks((current) => [...current, task]);
    }
  }

  function deleteTask(id: number) {
    setTasks((current) =>
      current.filter((task) => task.id !== id)
    );
  }

  function updateProgress(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              progress: Math.min(task.progress + 20, 100),
            }
          : task
      )
    );
  }

  function editTask(id: number) {
    const task = tasks.find((item) => item.id === id);

    if (task) {
      setEditingTask(task);
      setShowForm(true);
    }
  }

  function closeForm() {
    setShowForm(false);
    setEditingTask(null);
  }

  const filteredTasks = tasks.filter((task) => {
    const text = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(text) ||
      task.subject.toLowerCase().includes(text);

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const completedTasks = tasks.filter(
    (task) => task.progress === 100
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.progress < 100
  ).length;

  const completionPercentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  return (
    <main className="min-h-screen bg-slate-100">

      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* WELCOME */}

        <section
          id="dashboard"
          className="mb-8 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white md:flex-row md:items-center"
        >
          <div>
            <p className="mb-2 text-blue-100">
              Good evening 👋
            </p>

            <h1 className="text-3xl font-bold md:text-4xl">
              Welcome to your Mission Board
            </h1>

            <p className="mt-3 text-blue-100">
              Turn your academic workload into achievable missions.
            </p>
          </div>

          <div className="rounded-2xl bg-white/15 p-5 text-center backdrop-blur">
            <p className="text-sm">
              ⭐ LEVEL 4
            </p>

            <p className="mt-1 text-2xl font-bold">
              760 XP
            </p>
          </div>
        </section>


        {/* STATS */}

        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <StatsCard
            icon="📋"
            value={tasks.length}
            title="Total Missions"
          />

          <StatsCard
            icon="⏳"
            value={pendingTasks}
            title="Pending"
          />

          <StatsCard
            icon="✅"
            value={completedTasks}
            title="Completed"
          />

          <StatsCard
            icon="📈"
            value={`${completionPercentage}%`}
            title="Completion"
          />

        </section>


        {/* MISSIONS */}

        <section id="missions">

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                🎯 My Missions
              </h2>

              <p className="text-slate-500">
                Complete your academic goals
              </p>
            </div>

            <button
              onClick={() => {
                setEditingTask(null);
                setShowForm(true);
              }}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
            >
              + New Mission
            </button>

          </div>


          {/* SEARCH */}

          <div className="mb-6 flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              placeholder="🔍 Search missions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
            />

            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none"
            >
              <option value="All">
                All Priorities
              </option>

              <option value="High">
                High
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="Low">
                Low
              </option>
            </select>

          </div>


          {/* TASKS */}

          <div className="space-y-5">

            {filteredTasks.length === 0 ? (

              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">

                <div className="text-4xl">
                  🔎
                </div>

                <h3 className="mt-3 text-xl font-bold">
                  No missions found
                </h3>

                <p className="mt-1 text-slate-500">
                  Try another search or priority.
                </p>

              </div>

            ) : (

              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  {...task}
                  onDelete={deleteTask}
                  onProgress={updateProgress}
                  onEdit={editTask}
                />
              ))

            )}

          </div>

        </section>


        {/* OVERALL PROGRESS */}

        <section
          id="progress"
          className="mt-10 rounded-2xl bg-white p-6 shadow-sm"
        >

          <h2 className="text-xl font-bold text-slate-900">
            📊 Overall Progress
          </h2>

          <p className="mt-1 text-slate-500">
            You completed {completedTasks} out of{" "}
            {tasks.length} missions.
          </p>

          <div className="mt-5 h-4 overflow-hidden rounded-full bg-slate-200">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{
                width: `${completionPercentage}%`,
              }}
            />

          </div>

          <p className="mt-2 text-right font-bold text-blue-600">
            {completionPercentage}%
          </p>

        </section>

      </div>


      {/* ADD / EDIT FORM */}

      {showForm && (
        <AddMission
          onAdd={saveTask}
          onClose={closeForm}
          editingTask={editingTask}
        />
      )}

    </main>
  );
}