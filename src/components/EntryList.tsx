export type ListEntry = {
  href: string;
  title: string;
  description: string;
  date: string;
  displayDate: string;
};

export function EntryList({ entries, empty }: { entries: ListEntry[]; empty: string }) {
  if (entries.length === 0) return <p className="muted">{empty}</p>;

  return (
    <ul className="entry-list" role="list">
      {entries.map((entry) => (
        <li key={entry.href}>
          <h2><a href={entry.href}>{entry.title}</a></h2>
          <p>{entry.description}</p>
          <time dateTime={entry.date}>{entry.displayDate}</time>
        </li>
      ))}
    </ul>
  );
}
