/**
 * Renders a component inside a router at the given path.
 */

import { type RenderResult, render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";

/** Renders a component inside a router at the given path. */
export const renderWithRouter = (ui: ReactNode, path = "/"): RenderResult =>
  render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);
