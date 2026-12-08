import type { Course } from "@/content/courses";

/** Course list with exam codes. Codes: verify before use (see content/courses.ts). */
export default function CourseTable({ courses, showBoard = false }: { courses: Course[]; showBoard?: boolean }) {
  const key = (c: Course) => `${c.board}-${c.level}-${c.name}`;
  return (
    <>
      {/* Phones: stacked list */}
      <ul className="md:hidden m-0 list-none divide-y divide-line overflow-hidden rounded-xl border border-line bg-white p-0">
        {courses.map((c) => (
          <li key={key(c)} className="flex items-start justify-between gap-4 px-4 py-3.5">
            <div>
              <div className="text-[15.5px] font-bold text-navy">{c.name}</div>
              <div className="text-[13.5px] text-muted">
                {showBoard ? `${c.board}, ` : ""}
                {c.level}
              </div>
            </div>
            {c.code && <div className="shrink-0 rounded-lg bg-mist px-2.5 py-1 text-[13.5px] font-semibold text-navy">{c.code}</div>}
          </li>
        ))}
      </ul>

      {/* Larger screens: table */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-line bg-white">
        <table className="w-full text-left text-[15px]">
          <thead>
            <tr className="bg-mist text-[13px] font-semibold text-navy/70">
              {showBoard && <th className="px-4 py-3 font-semibold">Board</th>}
              <th className="px-4 py-3 font-semibold">Level</th>
              <th className="px-4 py-3 font-semibold">Course</th>
              <th className="px-4 py-3 font-semibold">Code</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={key(c)} className="border-t border-line align-top">
                {showBoard && <td className="px-4 py-3 text-ink">{c.board}</td>}
                <td className="px-4 py-3 text-ink">{c.level}</td>
                <td className="px-4 py-3 font-semibold text-navy">{c.name}</td>
                <td className="px-4 py-3 text-ink">{c.code ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
