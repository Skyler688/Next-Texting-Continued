import type { Todo } from "@/types/Todo";
import { useState } from "react";

type Props = {
    todoItem: Todo;
    setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
    setDisplayEdit: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditPopUp({
    todoItem,
    setTodos,
    setDisplayEdit,
}: Props) {
    const [newTitle, setNewTitle] = useState<string>("");
    return (
        <div className="fixed top-0 left-0 z-10 w-screen h-screen bg-[#00000055] flex justify-center items-center">
            <form
                data-testid="edit-form"
                className="w-[600px]  flex flex-col items-center bg-[#dad9d9] rounded-[15px]"
            >
                <h2 className="text-[28px] mt-[20px]">
                    Enter new name and click confirm to edit
                </h2>
                <input
                    data-testid="edit-input"
                    className="mt-[10px] text-[25px] rounded-[8px]"
                    placeholder={todoItem.title}
                    onChange={(e) => {
                        setNewTitle(e.currentTarget.value);
                    }}
                ></input>

                <div className="self-end justify-self-end mt-[20px] mb-[20px]">
                    <button
                        data-testid="cancel-button"
                        className="bg-[#e25252] w-[80px] p-[5px] mr-[10px] rounded-[5px]"
                        onClick={() => {
                            setDisplayEdit(false);
                        }}
                    >
                        cancel
                    </button>
                    <button
                        data-testid="confirm-button"
                        type="button"
                        className="bg-[#31db31] w-[80px] p-[5px] mr-[15px] rounded-[5px]"
                        disabled={newTitle === "" ? true : false}
                        onClick={() => {
                            setTodos((prev) => {
                                prev.every((todo, index) => {
                                    if (todoItem.id === todo.id) {
                                        const new_item = todoItem;
                                        new_item.title = newTitle;

                                        prev[index] = new_item;
                                        return false;
                                    }

                                    return true;
                                });

                                return prev;
                            });

                            setDisplayEdit(false);
                        }}
                    >
                        confirm
                    </button>
                </div>
            </form>
        </div>
    );
}
