/* One full screen per menu item. The content slides out from under the left menu (DESIGN.md section 6). */
export default function Panel({ id, inner = '', children }: { id: string; inner?: string; children: React.ReactNode }) {
  return (
    <section className="panel on" id={id}>
      <div className={('in ' + inner).trim()}>{children}</div>
    </section>
  );
}
