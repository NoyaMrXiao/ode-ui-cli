// 组件配置类型
export interface ComponentConfig {
  name: string;
  description: string;
  files: ComponentFile[];
  dependencies?: string[];
}

// 组件文件类型
export interface ComponentFile {
  path: string;
  content: string;
  type: 'tsx' | 'ts' | 'css' | 'scss' | 'json';
}

// CLI命令选项类型
export interface AddCommandOptions {
  component: string;
  path?: string;
  force?: boolean;
}

// 模板变量类型
export interface TemplateVariables {
  componentName: string;
  componentNamePascal: string;
  componentNameKebab: string;
  componentNameSnake: string;
}

// 项目配置类型
export interface ProjectConfig {
  framework: 'react' | 'vue' | 'angular' | 'svelte';
  typescript: boolean;
  styling: 'css' | 'scss' | 'tailwind' | 'styled-components';
  path: string;
}

// Init命令选项类型
export interface InitCommandOptions {
  componentsPath?: string;
  utilsPath?: string;
  force?: boolean;
}
