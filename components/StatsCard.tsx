type StatsCardProps = {
  icon: string;
  value: string | number;
  title: string;
};

export default function StatsCard({
  icon,
  value,
  title,
}: StatsCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="flex items-center gap-4">

        {/* ICON */}

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl transition group-hover:bg-blue-100">
          {icon}
        </div>

        {/* VALUE + TITLE */}

        <div>
          <h3 className="text-3xl font-bold text-slate-900">
            {value}
          </h3>

          <p className="mt-1 text-sm font-medium text-slate-500">
            {title}
          </p>
        </div>

      </div>

    </div>
  );
}