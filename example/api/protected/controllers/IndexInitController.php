<?php

class IndexInitController extends BaseController
{
    /**
     * 首页初始化方法
     */
    public function actionIndex()
    {
        // 这里是 actionIndex 方法的实现
        echo "IndexInit/index 路由对应的控制器方法";
        
        // 返回首页数据
        return [
            'status' => 'success',
            'message' => '首页初始化成功'
        ];
    }
    
    /**
     * 其他方法示例
     */
    public function actionList()
    {
        // 列表方法
        return ['items' => []];
    }
} 