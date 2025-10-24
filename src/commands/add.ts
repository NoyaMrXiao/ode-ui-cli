import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import { fileURLToPath } from "url";
import type { AddCommandOptions } from "../types/index.js";

// 读取项目配置
async function getProjectConfig(): Promise<{ componentsPath: string }> {
  const configPath = path.resolve(process.cwd(), "components.json");
  
  if (!fs.existsSync(configPath)) {
    console.log(chalk.yellow("⚠️  未找到 components.json 配置文件"));
    console.log(chalk.yellow("💡 请先运行: my-ui init\n"));
    return { componentsPath: "components" };
  }

  try {
    const config = await fs.readJSON(configPath);
    // 从 aliases.components 中提取路径，例如 "@/src/components" -> "src/components"
    const componentsAlias = config.aliases?.components || "@/components";
    const componentsPath = componentsAlias.replace(/^@\//, '');
    return { componentsPath };
  } catch (error) {
    console.log(chalk.yellow("⚠️  读取配置文件失败，使用默认路径"));
    return { componentsPath: "components" };
  }
}

export async function addCommand(component: string, options: Partial<AddCommandOptions> = {}): Promise<void> {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  
  // 读取配置获取组件路径
  const { componentsPath } = await getProjectConfig();
  
  const templateDir = path.resolve(__dirname, "../../templates", component);
  const targetDir = path.resolve(process.cwd(), componentsPath, component);

  if (!fs.existsSync(templateDir)) {
    console.log(chalk.red(`❌ 组件模板 "${component}" 不存在`));
    console.log(chalk.gray(`提示: 可用的组件模板在 templates/ 目录中\n`));
    process.exit(1);
  }

  // 检查目标目录是否已存在
  if (fs.existsSync(targetDir)) {
    console.log(chalk.yellow(`⚠️  组件 "${component}" 已存在于 ${componentsPath}/`));
    console.log(chalk.gray(`路径: ${targetDir}\n`));
    process.exit(1);
  }

  // 复制模板，但排除 .js 文件（只保留 TypeScript 版本）
  await fs.copy(templateDir, targetDir, {
    filter: (src) => {
      // 排除 .js 文件，但保留 .tsx, .ts 和其他文件
      if (src.endsWith('.js') && !src.endsWith('.tsx') && !src.endsWith('.ts')) {
        return false;
      }
      return true;
    }
  });
  
  console.log(chalk.green(`✅ 已添加 ${component} 到 ${componentsPath}/`));
  console.log(chalk.gray(`路径: ${targetDir}\n`));
}
