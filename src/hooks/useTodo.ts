import { useState, type FormEvent, useEffect } from "react";

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export const useTodo = () => {

    const [todoList, setTodoList] = useState<Todo[]>(() => {
        const storedTodos = localStorage.getItem('todos');
        return storedTodos ? JSON.parse(storedTodos) : [];
    });
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todoList));
    }, [todoList]);

    const addTodo = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const todoItem = formData.get('todo') as string;

        if (!todoItem.trim()) return;

        setTodoList(prev => [...prev, {
            id: Date.now(),
            text: todoItem,
            completed: false
        }])

        event.currentTarget.reset()

        setFilter("all")
    }

    const toogleTodoCompleted = (id: number) => {

        const newTodoList = todoList.map(todo => {
            if (id === todo.id) {
                const completed = !todo.completed

                return {
                    ...todo,
                    completed,
                }
            }

            return todo;
        });

        setTodoList(newTodoList);
    };

    const filteredTodos = todoList.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true
    })

    const clearCompleted = () => {
        setTodoList(prev => prev.filter(todo => !todo.completed));
    }

    const removeTodo = (id: number) => {
        setTodoList(prev => prev.filter(todo => todo.id !== id))
    }

    return {
        filter,
        setFilter,
        addTodo,
        toogleTodoCompleted,
        filteredTodos,
        clearCompleted,
        removeTodo
    }
}