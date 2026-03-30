"use client";

import TodoList from "./components/TodoList/TodoList";
import AddTodo from "./components/AddTodo/AddTodo";
import { useState } from "react";
import type { Todo } from "@/types/Todo";

// My addition
import EditPopUp from "./components/EditPopUp/EditPopUp";

export default function Home() {
    const [todos, setTodos] = useState<Todo[]>([
        {
            userId: 1,
            title: "Wave hello! 👋",
            completed: false,
            id: 1,
        },
        {
            userId: 1,
            title: "Get Coffee ☕☕☕",
            completed: false,
            id: 2,
        },
        {
            userId: 1,
            title: "Go to Work ⚒",
            completed: false,
            id: 3,
        },
        {
            userId: 1,
            title: "Write Code 💻",
            completed: false,
            id: 4,
        },
    ]);

    const [displayEdit, setDisplayEdit] = useState<boolean>(false);
    const [editItem, setEditItem] = useState<Todo>({
        userId: -1,
        title: "test",
        completed: false,
        id: -1,
    });

    return (
        <>
            <AddTodo setTodos={setTodos} />
            <TodoList
                todos={todos}
                setTodos={setTodos}
                setEditItem={setEditItem}
                setDisplayEdit={setDisplayEdit}
            />
            {displayEdit ? (
                <EditPopUp
                    todoItem={editItem}
                    setTodos={setTodos}
                    setDisplayEdit={setDisplayEdit}
                />
            ) : null}
        </>
    );
}
