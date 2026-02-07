module.exports = {
  // 缩进规则：2个空格（Vue 官方推荐）
  tabWidth: 2,
  // 使用空格缩进（而非 Tab）
  useTabs: false,
  // 语句末尾添加分号
  semi: true,
  // 使用单引号（Vue 项目常用风格）
  singleQuote: true,
  // 对象属性名是否加引号（as-needed 表示仅必要时加）
  quoteProps: "as-needed",
  // 尾随逗号（es5 兼容模式，数组/对象最后一项加逗号）
  trailingComma: "es5",
  // 箭头函数参数是否加括号（always 表示即使单个参数也加）
  arrowParens: "always",
  // 换行符格式（lf 是跨平台通用的）
  endOfLine: "lf",
  // 每行最大字符数（超过自动换行）
  printWidth: 100,
  // 对象大括号两侧是否加空格（{ foo: bar }）
  bracketSpacing: true,
  // Vue 单文件组件中，脚本和样式标签内的缩进是否跟随外层
  vueIndentScriptAndStyle: false,
  // 格式化时是否忽略 node_modules 等目录（可单独配置 .prettierignore）
  ignorePath: ".prettierignore",
};
