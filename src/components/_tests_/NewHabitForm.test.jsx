import React from "react";
import ReactDOM from "react-dom";
import { act } from "react";
import NewHabitForm from "../NewHabitForm";
import { test, expect, beforeEach, afterEach, jest } from "@jest/globals";


let container = null;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
});

afterEach(() => {
  ReactDOM.unmountComponentAtNode(container);
  document.body.removeChild(container);
  container = null;
});

test("calls onSubmit with correct data and clears input", () => {
  const mockSubmit = jest.fn();

  act(() => {
    ReactDOM.render(<NewHabitForm onSubmit={mockSubmit} />, container);
  });

  const input = container.querySelector("input");
  const button = container.querySelector("button");

  act(() => {
    input.value = "Drink Water";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  act(() => {
    button.click();
  });

  expect(mockSubmit).toHaveBeenCalledTimes(1);
  const submittedHabit = mockSubmit.mock.calls[0][0];

  expect(submittedHabit.name).toBe("Drink Water");
  expect(submittedHabit.history).toEqual({});
  expect(submittedHabit.id).toMatch(/[a-f0-9-]{36}/); // UUID format
  expect(input.value).toBe(""); // Confirm input is cleared
});

