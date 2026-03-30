import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EditPopUp from "../EditPopUp";

const mockTodo = {
    userId: 1,
    title: "test",
    completed: false,
    id: 1,
};

const mockSetTodos = jest.fn();
const mockSetDisplayEdit = jest.fn();

describe("EditPopUp", () => {
    describe("Render", () => {
        it("Should render a form", async () => {
            render(
                <EditPopUp
                    todoItem={mockTodo}
                    setTodos={mockSetTodos}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const form = await screen.findByTestId("edit-form");

            expect(form).toBeInTheDocument();
        });

        it("should render a input", async () => {
            render(
                <EditPopUp
                    todoItem={mockTodo}
                    setTodos={mockSetTodos}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const input = await screen.findByTestId("edit-input");

            expect(input).toBeInTheDocument();
        });

        it("should render a cancel and confirm button", async () => {
            render(
                <EditPopUp
                    todoItem={mockTodo}
                    setTodos={mockSetTodos}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const cancel = await screen.findByTestId("cancel-button");
            const confirm = await screen.findByTestId("confirm-button");

            expect(cancel).toBeInTheDocument();
            expect(confirm).toBeInTheDocument();
        });
    });

    describe("Behavior", () => {
        it("should call setDisplayEdit when cancel button is clicked", async () => {
            render(
                <EditPopUp
                    todoItem={mockTodo}
                    setTodos={mockSetTodos}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const cancel_button = await screen.findByTestId("cancel-button");
            expect(cancel_button).toBeInTheDocument();

            await userEvent.click(cancel_button);

            expect(mockSetDisplayEdit).toBeCalled();
        });

        it("should call setTodos and setDisplayEdit when confirm button is clicked", async () => {
            render(
                <EditPopUp
                    todoItem={mockTodo}
                    setTodos={mockSetTodos}
                    setDisplayEdit={mockSetDisplayEdit}
                />,
            );

            const input = await screen.findByTestId("edit-input");
            expect(input).toBeInTheDocument();

            // Filling out the form input to enable the confirm button;
            await userEvent.click(input);
            await userEvent.keyboard("test");

            const confirm_button = await screen.findByTestId("confirm-button");
            expect(confirm_button).toBeInTheDocument();

            await userEvent.click(confirm_button);

            expect(mockSetTodos).toBeCalled();
            expect(mockSetDisplayEdit).toBeCalled();
        });
    });
});
