import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import { fileURLToPath } from "url";
import type { AddCommandOptions } from "../types/index.js";

export async function addCommand(component: string, options: Partial<AddCommandOptions> = {}): Promise<void> {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  
  const templateDir = path.resolve(__dirname, "../../templates", component);
  const targetDir = path.resolve(process.cwd(), "components", component);

  if (!fs.existsSync(templateDir)) {
    console.log(chalk.red(`❌ Component "${component}" not found.`));
    process.exit(1);
  }

  await fs.copy(templateDir, targetDir);
  console.log(chalk.green(`✅ Added ${component} to components/`));
}
