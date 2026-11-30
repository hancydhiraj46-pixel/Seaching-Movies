 import { vi } from "vitest";
// import { render, screen } from "@testing-library/react";
// import userEvent from "@testing-library/user-event";
// import { describe, test, expect } from "vitest";
// import App from "./App";

// describe("Student Management System", () => {

//   test("displays student heading", () => {
//     render(<App />);

//     expect(
//       screen.getByRole("heading", {
//         name: "Student Management System"
//       })
//     ).toBeInTheDocument();
//   });

//   test("displays initial students", () => {
//     render(<App />);

//     expect(screen.getByText("Dhiraj")).toBeInTheDocument();
//     expect(screen.getByText("Rahul")).toBeInTheDocument();
//     expect(screen.getByText("Anjali")).toBeInTheDocument();
//   });

//   test("adds a new student", async () => {
//     const user = userEvent.setup();

//     render(<App />);

//     await user.type(
//       screen.getByPlaceholderText("Enter student name"),
//       "Amit"
//     );

//     await user.click(
//       screen.getByRole("button", {
//         name: "Add Student"
//       })
//     );

//     expect(screen.getByText("Amit")).toBeInTheDocument();
//     expect(screen.getByText("Total Students: 4")).toBeInTheDocument();
//   });

//   test("searches for a student", async () => {
//     const user = userEvent.setup();

//     render(<App />);

//     await user.type(
//       screen.getByPlaceholderText("Search student"),
//       "Rahul"
//     );

//     expect(screen.getByText("Rahul")).toBeInTheDocument();
//     expect(screen.queryByText("Dhiraj")).not.toBeInTheDocument();
//   });

//   test("deletes a student", async () => {
//     const user = userEvent.setup();

//     render(<App />);

//     const deleteButtons = screen.getAllByRole("button", {
//       name: "Delete"
//     });

//     await user.click(deleteButtons[0]);

//     expect(screen.queryByText("Dhiraj")).not.toBeInTheDocument();
//     expect(screen.getByText("Total Students: 2")).toBeInTheDocument();
//   });

//   test("shows message when no students are found", async () => {
//     const user = userEvent.setup();

//     render(<App />);

//     await user.type(
//       screen.getByPlaceholderText("Search student"),
//       "XYZ"
//     );

//     expect(screen.getByText("No students found")).toBeInTheDocument();
//   });

// });

import { vi } from "vitest";
import { describe, test, expect, vi } from "vitest";

test("mock function testing", () => {
  const mockFunction = vi.fn();

  mockFunction("Dhiraj");

  expect(mockFunction).toHaveBeenCalled();
  expect(mockFunction).toHaveBeenCalledWith("Dhiraj");
  expect(mockFunction).toHaveBeenCalledTimes(1);
});

test("mock function returns a value", () => {
  const getUser = vi.fn();

  getUser.mockReturnValue("Dhiraj Yadav");

  expect(getUser()).toBe("Dhiraj Yadav");
});