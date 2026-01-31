import { useState } from "react";
import { type Todo } from "../../hooks/useTodo";

export function useDeleteTodo() {
    const [todoList, setTodoList] = useState<Todo[]>([])

    const removeTodo = (id: number) => {
        setTodoList(prev =>
            prev.filter(todo => todo.id !== id)
        )
    }

    return {
        todoList,
        removeTodo
    }
}
