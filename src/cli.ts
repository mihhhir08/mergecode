#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();

program
  .name("mergecode")
  .description("Maintainer-grade evaluation for AI-generated code.")
  .version("0.1.0");

program
  .command("judge")
  .description("Judge a candidate patch against a repo and task. Core implementation pending.")
  .requiredOption("--repo <path>", "Repository path")
  .requiredOption("--task <path>", "Task description path")
  .requiredOption("--patch <path>", "Patch file path")
  .action((opts) => {
    console.log("MergeCode judge spine is specified in docs/build-plan.md.");
    console.log(`Repo: ${opts.repo}`);
    console.log(`Task: ${opts.task}`);
    console.log(`Patch: ${opts.patch}`);
    process.exitCode = 2;
  });

program.parse(process.argv);

