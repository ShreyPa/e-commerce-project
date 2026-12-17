import { useUserStore } from "../store/useUserStore.js";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "long" });

export default function ProfilePage() {
  const user = useUserStore((state) => state.user);
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const details = [
    ["Email", user.email],
    ["Role", user.role === "admin" ? "Administrator" : "Customer"],
    ["Member since", dateFormat.format(new Date(user.createdAt))],
  ];

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-full bg-zinc-900 text-lg font-semibold text-brand">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{user.name}</h1>
            <p className="text-sm text-zinc-500">Your account</p>
          </div>
        </div>

        <dl className="mt-8 divide-y divide-zinc-100">
          {details.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3 text-sm">
              <dt className="text-zinc-500">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
