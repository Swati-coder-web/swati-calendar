import { render, screen } from "@testing-library/react";
import Calendar from "./Calendar";

test("renders correct month and highlights selected date", () => {
  render(<Calendar date={new Date("2022-10-03")} />);

  expect(screen.getByText("October 2022")).toBeInTheDocument();
  expect(screen.getByText("3")).toHaveClass("selected");
});
