export function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
      {children}
    </li>
  );
}
