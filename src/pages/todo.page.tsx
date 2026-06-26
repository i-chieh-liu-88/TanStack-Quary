import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Spinner } from "../components/atoms/spinner.atm";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
};

type NewTodo = {
  title: string;
};

async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!response.ok) {
    throw new Error("Could not load to-dos");
  }
  return response.json();
}

async function createTodo(input: NewTodo): Promise<Todo> {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: input.title,
      completed: false,
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not create to-do");
  }
  return response.json();
}

async function toggleTodo(todo: Todo): Promise<Todo> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    },
  );
  if (!response.ok) throw new Error("Could not update to-do");
  return response.json();
}

export default function TodosPage() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const createTodoMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setTitle("");
    },
  });

  const toggleTodoMutation = useMutation({
    mutationFn: toggleTodo,
    onSuccess: (updatedTodo) => {
      queryClient.setQueryData<Todo[]>(["todos"], (oldTodos) => {
        if (!oldTodos) {
          return oldTodos;
        }

        return oldTodos.map((todo) => {
          return todo.id === updatedTodo.id ? updatedTodo : todo;
        });
      });
    },
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }

    createTodoMutation.mutate({ title: trimmed });
  }

  if (todosQuery.isPending) {
    return <Spinner />
  }

  if (todosQuery.isError) {
    return <p>Error loading to-dos.</p>
  }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder='New To-do'
             />
            <button type='submit' disabled={createTodoMutation.isPending}>{createTodoMutation.isPending ? 'Saving...' : 'Add'}</button>
        </form>

        <ul>
            {todosQuery.data.map((todo) => (
                <li key={todo.id}>
                    <button onClick={() => toggleTodoMutation.mutate(todo)}
              disabled={toggleTodoMutation.isPending}>{todo.completed ? '✅' : '⬜'}</button>
                    {' '}
                    {todo.title}
                </li>
            ))}
        </ul>
    </div>
  )
}
