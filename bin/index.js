#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import { addCommand } from "../commands/add.js";

const program = new Command();

program
  .name("my-ui")
  .description("Custom UI CLI like shadcn/ui")
  .version("1.0.0");

program
  .command("add <component>")
  .description("Add a UI component to your project")
  .action((component) => addCommand(component));

program.parse();