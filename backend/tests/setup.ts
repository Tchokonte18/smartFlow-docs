import { config } from "dotenv";

// Load the test database settings before any test file is imported
config({ path: ".env.test", override: true, quiet: true });

// Safety net: tests delete data, so they must never run against another database
if (!process.env.DATABASE_URL?.includes("smartflow_test")) {
  throw new Error(
    "Refusing to run tests: DATABASE_URL does not point to smartflow_test",
  );
}
