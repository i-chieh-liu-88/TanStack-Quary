import { createFileRoute } from "@tanstack/react-router";
import TodoPage from "../pages/todo.page";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <TodoPage />;
}
