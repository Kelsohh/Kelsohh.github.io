type Level = "info" | "warn" | "error";

/**
 * Shared structured logger. Per our engineering standards, every module should
 * log through this — not console.log / process.stdout directly.
 *
 * NOTE (demo): some modules intentionally violate this to give the sub-agent
 * "logging consistency audit" something to find.
 */
export const logger = {
  log(level: Level, message: string, context: Record<string, unknown> = {}): void {
    const entry = { ts: new Date().toISOString(), level, message, ...context };
    process.stdout.write(JSON.stringify(entry) + "\n");
  },
  info(message: string, context?: Record<string, unknown>): void {
    this.log("info", message, context);
  },
  warn(message: string, context?: Record<string, unknown>): void {
    this.log("warn", message, context);
  },
  error(message: string, context?: Record<string, unknown>): void {
    this.log("error", message, context);
  },
};
