import { render, screen } from "@testing-library/react";
import Page from "../page";

vi.mock("next/image", () => ({
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("Home Page", () => {
  it("renders without crashing", () => {
    render(<Page />);
    expect(
      screen.getByRole("img", { name: /next\.js logo/i }),
    ).toBeInTheDocument();
  });

  it("renders the main heading", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
