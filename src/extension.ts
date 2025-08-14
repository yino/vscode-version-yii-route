import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    console.log('AHYK API Router 插件已激活');
    vscode.window.showInformationMessage('AHYK API Router 插件已激活');

    let disposable = vscode.commands.registerCommand('ahyk-api-router.jumpToController', async () => {
        vscode.window.showInformationMessage('AHYK API Router 插件已激活');
        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            vscode.window.showErrorMessage('没有活动的编辑器');
            return;
        }

        const document = editor.document;
        const selection = editor.selection;
        const wordRange = document.getWordRangeAtPosition(selection.active);

        if (!wordRange) {
            vscode.window.showErrorMessage('请将光标放在路由文本上');
            return;
        }

        const routeText = document.getText(wordRange);
        await jumpToController(routeText);
    });

    context.subscriptions.push(disposable);
}

async function jumpToController(routeText: string): Promise<void> {
    try {
        const config = vscode.workspace.getConfiguration('ahykApiRouter');
        const basePath = config.get<string>('basePath', 'api/protected');
        const modules = config.get<Record<string, string>>('modules', {});

        const routeInfo = parseRoute(routeText);
        if (!routeInfo) {
            vscode.window.showErrorMessage(`无法解析路由: ${routeText}`);
            return;
        }

        const controllerPath = buildControllerPath(routeInfo, basePath, modules);
        const methodName = buildMethodName(routeInfo.action);

        // 查找控制器文件
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders) {
            vscode.window.showErrorMessage('没有找到工作区');
            return;
        }

        const workspaceRoot = workspaceFolders[0].uri.fsPath;
        const fullControllerPath = path.join(workspaceRoot, controllerPath);

        if (!fs.existsSync(fullControllerPath)) {
            vscode.window.showErrorMessage(`控制器文件不存在: ${controllerPath}`);
            return;
        }

        // 打开文件并跳转到方法
        const document = await vscode.workspace.openTextDocument(fullControllerPath);
        const editor = await vscode.window.showTextDocument(document);

        // 查找方法位置
        const methodPosition = findMethodPosition(document, methodName);
        if (methodPosition) {
            editor.selection = new vscode.Selection(methodPosition, methodPosition);
            editor.revealRange(new vscode.Range(methodPosition, methodPosition), vscode.TextEditorRevealType.InCenter);
            vscode.window.showInformationMessage(`已跳转到 ${methodName} 方法`);
        } else {
            vscode.window.showWarningMessage(`在控制器中未找到方法: ${methodName}`);
        }

    } catch (error) {
        vscode.window.showErrorMessage(`跳转失败: ${error}`);
    }
}

interface RouteInfo {
    module?: string;
    controller: string;
    action: string;
}

function parseRoute(routeText: string): RouteInfo | null {
    // 移除可能的斜杠前缀
    const cleanRoute = routeText.replace(/^\/+/, '');
    const parts = cleanRoute.split('/');

    if (parts.length === 2) {
        // 二级路由: IndexInit/index
        return {
            controller: parts[0],
            action: parts[1]
        };
    } else if (parts.length === 3) {
        // 三级路由: ahuyikao/Controller/getCourseUrl
        return {
            module: parts[0],
            controller: parts[1],
            action: parts[2]
        };
    }

    return null;
}

function buildControllerPath(routeInfo: RouteInfo, basePath: string, modules: Record<string, string>): string {
    if (routeInfo.module) {
        // 三级路由，使用模块路径
        const modulePath = modules[routeInfo.module] || `${basePath}/modules/${routeInfo.module}`;
        return `${modulePath}/controllers/${routeInfo.controller}Controller.php`;
    } else {
        // 二级路由，使用基础路径
        return `${basePath}/controllers/${routeInfo.controller}Controller.php`;
    }
}

function buildMethodName(action: string): string {
    // 将action转换为方法名格式
    // 例如: index -> actionIndex, getCourseUrl -> actionGetCourseUrl
    return `action${action.charAt(0).toUpperCase() + action.slice(1)}`;
}

function findMethodPosition(document: vscode.TextDocument, methodName: string): vscode.Position | null {
    const text = document.getText();
    const lines = text.split('\n');

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        // 匹配方法定义，支持多种格式
        const methodPatterns = [
            new RegExp(`\\bfunction\\s+${methodName}\\s*\\(`),
            new RegExp(`\\bpublic\\s+function\\s+${methodName}\\s*\\(`),
            new RegExp(`\\bprotected\\s+function\\s+${methodName}\\s*\\(`),
            new RegExp(`\\bprivate\\s+function\\s+${methodName}\\s*\\(`)
        ];

        for (const pattern of methodPatterns) {
            if (pattern.test(line)) {
                return new vscode.Position(i, 0);
            }
        }
    }

    return null;
}

export function deactivate() { } 