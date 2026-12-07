/**
 * Configures shared Vitest assertions and cleanup.
 */

import "@testing-library/jest-dom/vitest";
import "@/i18n/config";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);
