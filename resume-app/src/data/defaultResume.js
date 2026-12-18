// 仅用于 CV Craft 公开演示。人物、学校和项目均为虚构。
export const defaultResume = {
  "personalInfo": {
    "name": "示例同学",
    "intent": "前端开发实习（演示）",
    "phone": "",
    "email": "candidate@example.com",
    "github": "https://example.com/portfolio",
    "city": "",
    "birthDate": "",
    "photo": ""
  },
  "education": {
    "school": "示例职业学院（虚构）",
    "major": "软件技术",
    "degree": "专科",
    "startDate": "2024.09",
    "endDate": "2027.06",
    "status": "在读（演示）",
    "courses": [
      "Web 前端开发",
      "数据库基础",
      "软件测试"
    ]
  },
  "skills": [
    {
      "category": "前端开发",
      "items": [
        "React",
        "TypeScript",
        "CSS"
      ]
    },
    {
      "category": "工程实践",
      "items": [
        "Git",
        "浏览器调试",
        "回归测试"
      ]
    }
  ],
  "projects": [
    {
      "name": "社区活动看板",
      "role": "个人练习",
      "type": "演示项目",
      "startDate": "2026.04",
      "endDate": "2026.06",
      "enabled": true,
      "repo": "https://example.com/projects/community-board",
      "work": [
        "实现活动列表、日期筛选和空结果提示。",
        "将筛选状态写入 URL，刷新后能恢复筛选条件。"
      ],
      "outcomes": [
        "通过组合筛选、空结果和刷新恢复三项演示验收。"
      ]
    }
  ],
  "honors": [],
  "certificates": [],
  "hobbies": [],
  "selfEvaluation": [
    "习惯先定义验收标准，再实现页面和异常状态。项目文档会记录复现步骤和已知限制。"
  ]
};
