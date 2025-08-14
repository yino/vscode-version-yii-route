# AHYK API Router VSCode 插件

这是一个用于快速跳转到控制器方法的VSCode插件，支持AHYK项目的路由解析和跳转功能。

## 功能特性

- 支持二级路由跳转（如：`IndexInit/index`）
- 支持三级路由跳转（如：`ahuyikao/Controller/getCourseUrl`）
- 可配置模块路径
- 自动查找控制器文件和方法
- 快捷键支持

## 使用方法

### 基本使用

1. 将光标放在路由文本上（如：`IndexInit/index` 或 `ahuyikao/Controller/getCourseUrl`）
2. 按快捷键 `Ctrl+Shift+R`（Windows/Linux）或 `Cmd+Shift+R`（Mac）
3. 插件会自动跳转到对应的控制器方法

### 路由格式

#### 二级路由
- 格式：`控制器名/方法名`
- 示例：`IndexInit/index`
- 跳转到：`api/protected/controllers/IndexInitController.php` 的 `actionIndex` 方法

#### 三级路由
- 格式：`模块名/控制器名/方法名`
- 示例：`ahuyikao/Controller/getCourseUrl`
- 跳转到：`api/protected/modules/ahuyikao/controllers/CourseController.php` 的 `actionGetCourseUrl` 方法

## 配置

### 基础路径配置
在VSCode设置中配置 `ahykApiRouter.basePath`：
```json
{
    "ahykApiRouter.basePath": "api/protected"
}
```

### 模块路径配置
在VSCode设置中配置 `ahykApiRouter.modules`：
```json
{
    "ahykApiRouter.modules": {
        "tiku": "api/protected/modules/ahutiku",
        "ahuyikao": "api/protected/modules/ahuyikao"
    }
}
```

## 安装和开发

### 安装依赖
```bash
npm install
```

### 编译插件
```bash
npm run compile
```

### 开发模式
```bash
npm run watch
```

### 打包插件
```bash
vsce package
```

## 注意事项

1. 确保控制器文件存在且路径正确
2. 方法名会自动添加 `action` 前缀
3. 支持多种方法定义格式（public、protected、private）
4. 如果找不到对应的方法，会显示警告信息

## 示例

### 示例1：二级路由
路由：`IndexInit/index`
- 控制器文件：`api/protected/controllers/IndexInitController.php`
- 方法：`actionIndex`

### 示例2：三级路由
路由：`ahuyikao/Controller/getCourseUrl`
- 控制器文件：`api/protected/modules/ahuyikao/controllers/CourseController.php`
- 方法：`actionGetCourseUrl`

### 示例3：自定义模块配置
如果配置了 `tiku` 模块：
```json
{
    "ahykApiRouter.modules": {
        "tiku": "api/protected/modules/ahutiku"
    }
}
```

路由：`tiku/Question/list`
- 控制器文件：`api/protected/modules/ahutiku/controllers/QuestionController.php`
- 方法：`actionList` 