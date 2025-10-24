import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import prompts from "prompts";

export async function initCommand(): Promise<void> {
  console.log(chalk.blue("🚀 正在初始化项目...\n"));

  // 询问用户配置
  const response = await prompts([
    {
      type: "text",
      name: "componentsPath",
      message: "组件存放路径（相对路径）？",
      initial: "components",
      validate: (value: string) => {
        const cleaned = value.replace(/^\/+/, '');
        if (cleaned !== value) {
          return "请使用相对路径，例如：components 或 src/components";
        }
        return true;
      }
    },
    {
      type: "text",
      name: "utilsPath",
      message: "工具函数存放路径（相对路径）？",
      initial: "lib",
      validate: (value: string) => {
        const cleaned = value.replace(/^\/+/, '');
        if (cleaned !== value) {
          return "请使用相对路径，例如：lib 或 src/lib";
        }
        return true;
      }
    },
    {
      type: "confirm",
      name: "installDeps",
      message: "是否显示需要安装的依赖？",
      initial: true
    }
  ]);

  const componentsPath = response.componentsPath || "components";
  const utilsPath = response.utilsPath || "lib";

  // 移除路径开头的斜杠，确保使用相对路径
  const cleanComponentsPath = componentsPath.replace(/^\/+/, '');
  const cleanUtilsPath = utilsPath.replace(/^\/+/, '');

  // 创建目录
  const componentsDir = path.resolve(process.cwd(), cleanComponentsPath);
  const utilsDir = path.resolve(process.cwd(), cleanUtilsPath);

  await fs.ensureDir(componentsDir);
  await fs.ensureDir(utilsDir);

  // 创建 utils.ts 文件
  const utilsFile = path.join(utilsDir, "utils.ts");
  const utilsContent = `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

  await fs.writeFile(utilsFile, utilsContent, "utf-8");

  // 创建配置文件
  const configFile = path.resolve(process.cwd(), "components.json");
  const config = {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "default",
    tailwind: {
      config: "tailwind.config.js",
      css: "app/globals.css",
      baseColor: "slate",
      cssVariables: true
    },
    aliases: {
      components: `@/${cleanComponentsPath}`,
      utils: `@/${cleanUtilsPath}`
    }
  };

  await fs.writeFile(configFile, JSON.stringify(config, null, 2), "utf-8");

  console.log(chalk.green(`✅ 已创建 ${cleanUtilsPath}/utils.ts`));
  console.log(chalk.green(`✅ 已创建 components.json`));
  console.log(chalk.green(`✅ 已创建 ${cleanComponentsPath}/ 目录\n`));

  if (response.installDeps) {
    console.log(chalk.yellow("📦 请安装以下依赖：\n"));
    console.log(chalk.cyan("  npm install clsx tailwind-merge"));
    console.log(chalk.cyan("  npm install -D tailwindcss"));
    console.log(chalk.cyan("  npm install -D @types/node\n"));
    
    console.log(chalk.yellow("💡 请确保配置 tsconfig.json 路径别名：\n"));
    console.log(chalk.gray('  {'));
    console.log(chalk.gray('    "compilerOptions": {'));
    console.log(chalk.gray('      "baseUrl": ".",'));
    console.log(chalk.gray('      "paths": {'));
    console.log(chalk.gray(`        "@/${cleanComponentsPath}/*": ["./${cleanComponentsPath}/*"],`));
    console.log(chalk.gray(`        "@/${cleanUtilsPath}/*": ["./${cleanUtilsPath}/*"]`));
    console.log(chalk.gray('      }'));
    console.log(chalk.gray('    }'));
    console.log(chalk.gray('  }\n'));
  }

  console.log(chalk.gray(`📁 组件目录: ${componentsDir}`));
  console.log(chalk.gray(`📁 工具目录: ${utilsDir}\n`));

  console.log(chalk.green("✨ 初始化完成！现在可以运行："));
  console.log(chalk.cyan("  my-ui add button\n"));
}

