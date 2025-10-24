#!/usr/bin/env node
import { Command } from "commander";
import { addCommand } from "../commands/add.js";
import { initCommand } from "../commands/init.js";

const program = new Command();

program
  .name("my-ui")
  .description("Custom UI CLI like shadcn/ui")
  .version("1.0.0");

program
  .command("init")
  .description("Initialize your project with required configuration")
  .action(() => initCommand());

program
  .command("add <component>")
  .description("Add a UI component to your project")
  .action((component: string) => addCommand(component));

program.parse();
