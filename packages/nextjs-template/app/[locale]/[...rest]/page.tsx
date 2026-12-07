/**
 * Responds with not found for any path without a page.
 */

import { notFound } from "next/navigation";

/** Responds with not found for any path without a page. */
const UnknownPage = () => notFound();

export default UnknownPage;
