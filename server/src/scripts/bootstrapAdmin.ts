import "dotenv/config";
import { IsolationLevel } from "@prisma/orm-postgres/runtime";

function readEmailArgument(args: string[]): string | undefined {
  const index = args.indexOf("--email");
  return index >= 0 ? args[index + 1] : undefined;
}

function getEndpointId(connectionString: string): string {
  const url = new URL(connectionString);
  const hostLabel = url.hostname.split(".")[0];

  if (hostLabel === undefined) {
    throw new Error("Invalid database endpoint");
  }

  return hostLabel.endsWith("-pooler")
    ? hostLabel.slice(0, -"-pooler".length)
    : hostLabel;
}

async function main(): Promise<void> {
  const emailArgument = readEmailArgument(process.argv.slice(2));
  const email = emailArgument?.trim().toLowerCase();
  const directUrl = process.env["DATABASE_URL_UNPOOLED"];
  const branch = process.env["NEON_BRANCH"];
  const expectedEndpointId = process.env["NEON_DEVELOPMENT_ENDPOINT_ID"];
  const confirmedDevelopment = process.argv.includes("--confirm-development");

  if (
    process.env["NODE_ENV"] === "production" ||
    branch !== "development" ||
    !confirmedDevelopment ||
    directUrl === undefined ||
    expectedEndpointId === undefined ||
    expectedEndpointId.length === 0 ||
    getEndpointId(directUrl) !== expectedEndpointId ||
    email === undefined ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    throw new Error(
      "Bootstrap refused: verify development branch, endpoint, email, and confirmation flag.",
    );
  }

  process.env["DATABASE_URL"] = directUrl;
  const { db } = await import("../config/prismaClient.js");

  try {
    const userId = await db.transaction(async (tx) => {
      const existingAdmins = await tx.orm.public.User
        .where({ role: "admin" })
        .all();

      if (existingAdmins.length > 0) {
        throw new Error("An administrator already exists");
      }

      const user = await tx.orm.public.User.first({ email });
      if (user === null || user.status !== "active") {
        throw new Error("The selected active user does not exist");
      }

      await tx.orm.public.User
        .where({ id: user.id })
        .updateAll({ role: "admin" });

      return user.id;
    }, { isolationLevel: IsolationLevel.Serializable });

    console.info("Bootstrap completed for development user", { userId });
  } finally {
    await db.close();
  }
}

main().catch((error: unknown) => {
  const code = error instanceof Error ? error.name : "UnknownError";
  console.error("Admin bootstrap aborted", { code });
  process.exitCode = 1;
});
