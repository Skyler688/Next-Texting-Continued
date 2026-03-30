import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoItem from "../TodoItem";

const mockTodo = {
    userId: 1,
    title: "Wave hello! 👋",
    completed: false,
    id: 1,
};

const mockSetTodos = jest.fn();
const mockSetEditItem = jest.fn();
const mockSetDisplayEdit = jest.fn();

describe("AddTodo", () => {
    describe("Render", () => {
        it("should render an article", () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const article = screen.getByRole("article");

            expect(article).toBeInTheDocument(); // ASSERT
        });

        it("should render a label", () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const label = screen.getByTestId("todo-item");

            expect(label).toBeInTheDocument(); // ASSERT
        });

        it("should render a checkbox", () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const checkbox = screen.getByRole("checkbox");

            expect(checkbox).toBeInTheDocument(); // ASSERT
        });

        it("should render a edit and delete button", () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const edit_button = screen.getByTestId("edit-button");
            const delete_button = screen.getByTestId("delete-button");

            expect(edit_button).toBeInTheDocument(); // ASSERT
            expect(delete_button).toBeInTheDocument();
        });
    });

    describe("Behavior", () => {
        it("should call setTodos when checkbox clicked", async () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const checkbox = screen.getByRole("checkbox");
            await userEvent.click(checkbox);

            expect(mockSetTodos).toBeCalled(); // ASSERT
        });

        it("should call setTodos when delete button clicked", async () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            ); // ARRANGE

            //ACT
            const button = screen.getByTestId("delete-button");
            await userEvent.click(button);

            expect(mockSetTodos).toBeCalled(); // ASSERT
        });

        // My additions
        it("should call setEditItem and setDisplayEdit when edit button is clicked", async () => {
            render(
                <TodoItem
                    todo={mockTodo}
                    setTodos={mockSetTodos}
                    setEditItem={mockSetEditItem}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const button = screen.getByTestId("edit-button");
            await userEvent.click(button);

            expect(mockSetEditItem).toBeCalled();
            expect(mockSetDisplayEdit).toBeCalled();
        });
    });
});
