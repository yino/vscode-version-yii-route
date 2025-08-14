<?php

class QuestionController extends BaseController
{
    /**
     * 题目列表方法
     */
    public function actionList()
    {
        // 这里是 actionList 方法的实现
        echo "tiku/Question/list 路由对应的控制器方法";
        
        // 返回题目列表
        return [
            'status' => 'success',
            'questions' => [
                ['id' => 1, 'title' => '题目1'],
                ['id' => 2, 'title' => '题目2']
            ]
        ];
    }
    
    /**
     * 题目详情方法
     */
    public function actionDetail()
    {
        return ['question' => ['id' => 1, 'title' => '题目详情']];
    }
    
    /**
     * 添加题目方法
     */
    public function actionAdd()
    {
        return ['message' => '题目添加成功'];
    }
} 