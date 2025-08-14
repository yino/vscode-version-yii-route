<?php

class CourseController extends BaseController
{
    /**
     * 获取课程URL方法
     */
    public function actionGetCourseUrl()
    {
        // 这里是 actionGetCourseUrl 方法的实现
        echo "ahuyikao/Controller/getCourseUrl 路由对应的控制器方法";
        
        // 返回课程URL
        return [
            'status' => 'success',
            'courseUrl' => 'https://example.com/course/123'
        ];
    }
    
    /**
     * 课程列表方法
     */
    public function actionList()
    {
        return [
            'courses' => [
                ['id' => 1, 'name' => '课程1'],
                ['id' => 2, 'name' => '课程2']
            ]
        ];
    }
    
    /**
     * 课程详情方法
     */
    public function actionDetail()
    {
        return ['course' => ['id' => 1, 'name' => '课程详情']];
    }
} 