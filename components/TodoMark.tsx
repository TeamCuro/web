export type TodoOwner = "product" | "partner" | "ops" | "scheduler" | "counsel" | "billy";

/** Visible on purpose: an unconfirmed fact or missing asset must not ship unnoticed. */
export default function TodoMark({ owner, children }: { owner: TodoOwner; children: React.ReactNode }) {
  return (
    <span className="todo-mark" data-todo={owner}>
      TODO({owner}): {children}
    </span>
  );
}
