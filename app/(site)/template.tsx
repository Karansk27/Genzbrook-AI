/** Page transition. CSS only, so content is never hidden if JavaScript is slow or off. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
