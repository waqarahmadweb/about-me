import { render, screen } from "@testing-library/react";
import Page from "../page";

describe("Home Page", () => {
  it("renders without crashing", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders the hero section with name", () => {
    render(<Page />);
    expect(screen.getByText("Waqar Ahmad")).toBeInTheDocument();
  });

  it("renders the services section", () => {
    render(<Page />);
    expect(screen.getByText("What I Do")).toBeInTheDocument();
  });

  it("renders the featured projects section", () => {
    render(<Page />);
    expect(screen.getByText("Featured Work")).toBeInTheDocument();
  });

  it("renders the testimonials section", () => {
    render(<Page />);
    expect(screen.getByText("Client Feedback")).toBeInTheDocument();
  });

  it("renders the CTA section", () => {
    render(<Page />);
    expect(screen.getByText("Get in Touch")).toBeInTheDocument();
  });
});
