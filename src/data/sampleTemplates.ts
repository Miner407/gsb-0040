import type { Template } from '@/types';
import { generateId } from '@/utils/templateParser';

const now = new Date().toISOString();

export const sampleTemplates: Template[] = [
  {
    id: generateId(),
    name: '会议邀请邮件',
    category: '工作沟通',
    tags: ['邮件', '会议', '通知'],
    description: '用于发送团队内部会议邀请的标准邮件模板',
    content: `主题：{{会议主题}} - 会议邀请

尊敬的{{参会人员}}：

诚邀您参加将于{{会议时间}}在{{会议地点}}举行的{{会议主题}}会议。

会议议程：
{{会议议程}}

请您提前安排好工作，准时出席。如有特殊情况无法参加，请提前告知。

此致
敬礼！

{{发件人}}
{{发件人部门}}
{{日期}}`,
    variables: [
      { name: '会议主题', defaultValue: 'Q2 季度总结会', description: '会议的主题或标题' },
      { name: '参会人员', defaultValue: '全体团队成员', description: '需要参加会议的人员' },
      { name: '会议时间', defaultValue: '', description: '会议具体时间，如 2024年6月20日 14:00' },
      { name: '会议地点', defaultValue: '3号会议室 / 线上腾讯会议', description: '会议地点或线上链接' },
      { name: '会议议程', defaultValue: '1. 工作汇报\n2. 问题讨论\n3. 下一步计划', description: '会议的主要议程安排' },
      { name: '发件人', defaultValue: '', description: '发送邀请的人员姓名' },
      { name: '发件人部门', defaultValue: '项目管理部', description: '发件人所属部门' },
      { name: '日期', defaultValue: '', description: '发送日期' },
    ],
    isFavorite: true,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '周报模板',
    category: '工作沟通',
    tags: ['邮件', '周报', '汇报'],
    description: '每周工作总结报告模板',
    content: `【{{姓名}}】{{周次}}工作周报

一、本周完成工作
1. {{本周工作1}}
2. {{本周工作2}}
3. {{本周工作3}}

二、遇到的问题及解决方案
- 问题：{{问题描述}}
- 解决方案：{{解决方案}}

三、下周工作计划
1. {{下周计划1}}
2. {{下周计划2}}

四、需要协调的资源
{{协调资源}}

备注：{{备注}}

{{日期}}`,
    variables: [
      { name: '姓名', defaultValue: '', description: '汇报人姓名' },
      { name: '周次', defaultValue: '第24周', description: '周报对应的周次' },
      { name: '本周工作1', defaultValue: '', description: '本周完成的第1项工作' },
      { name: '本周工作2', defaultValue: '', description: '本周完成的第2项工作' },
      { name: '本周工作3', defaultValue: '', description: '本周完成的第3项工作' },
      { name: '问题描述', defaultValue: '无', description: '本周遇到的问题' },
      { name: '解决方案', defaultValue: '无', description: '问题的解决措施' },
      { name: '下周计划1', defaultValue: '', description: '下周计划第1项' },
      { name: '下周计划2', defaultValue: '', description: '下周计划第2项' },
      { name: '协调资源', defaultValue: '暂无', description: '需要协调的支持资源' },
      { name: '备注', defaultValue: '无', description: '其他补充说明' },
      { name: '日期', defaultValue: '', description: '提交日期' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '请假申请',
    category: '工作沟通',
    tags: ['请假', '申请', 'HR'],
    description: '员工请假申请模板',
    content: `请假申请单

申请人：{{申请人}}
部门：{{部门}}
请假类型：{{请假类型}}
请假时间：{{开始时间}} 至 {{结束时间}}，共{{天数}}天
请假原因：{{请假原因}}

工作安排：
{{工作交接}}

审批人：{{审批人}}
申请人签字：{{申请人}}
申请日期：{{申请日期}}`,
    variables: [
      { name: '申请人', defaultValue: '', description: '请假人姓名' },
      { name: '部门', defaultValue: '', description: '所属部门' },
      { name: '请假类型', defaultValue: '年假', description: '年假/事假/病假/婚假等' },
      { name: '开始时间', defaultValue: '', description: '请假开始日期' },
      { name: '结束时间', defaultValue: '', description: '请假结束日期' },
      { name: '天数', defaultValue: '', description: '请假总天数' },
      { name: '请假原因', defaultValue: '', description: '请假的具体原因' },
      { name: '工作交接', defaultValue: '已安排同事{{同事姓名}}代为处理', description: '工作交接安排' },
      { name: '同事姓名', defaultValue: '', description: '交接工作的同事' },
      { name: '审批人', defaultValue: '', description: '直属上级姓名' },
      { name: '申请日期', defaultValue: '', description: '提交申请日期' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: 'Bug 报告模板',
    category: '代码开发',
    tags: ['测试', 'Bug', '缺陷'],
    description: '标准 Bug 缺陷报告格式',
    content: `## Bug 报告

### 基本信息
- **标题**：{{标题}}
- **严重程度**：{{严重程度}}
- **优先级**：{{优先级}}
- **报告人**：{{报告人}}
- **报告日期**：{{日期}}
- **影响版本**：{{版本号}}

### 环境信息
- **操作系统**：{{操作系统}}
- **浏览器**：{{浏览器}}
- **设备类型**：{{设备类型}}

### 复现步骤
1. {{步骤1}}
2. {{步骤2}}
3. {{步骤3}}

### 预期结果
{{预期结果}}

### 实际结果
{{实际结果}}

### 附加信息
截图/日志：{{截图日志}}

### 备注
{{备注}}`,
    variables: [
      { name: '标题', defaultValue: '', description: 'Bug 简要描述' },
      { name: '严重程度', defaultValue: '一般', description: '致命/严重/一般/轻微/建议' },
      { name: '优先级', defaultValue: 'P3', description: 'P0/P1/P2/P3/P4' },
      { name: '报告人', defaultValue: '', description: '发现 Bug 的测试人员' },
      { name: '日期', defaultValue: '', description: '报告提交日期' },
      { name: '版本号', defaultValue: 'v1.0.0', description: '测试版本号' },
      { name: '操作系统', defaultValue: 'Windows 11', description: '测试环境操作系统' },
      { name: '浏览器', defaultValue: 'Chrome 最新版', description: '使用的浏览器及版本' },
      { name: '设备类型', defaultValue: 'PC', description: 'PC/手机/平板' },
      { name: '步骤1', defaultValue: '', description: '复现步骤第1步' },
      { name: '步骤2', defaultValue: '', description: '复现步骤第2步' },
      { name: '步骤3', defaultValue: '', description: '复现步骤第3步' },
      { name: '预期结果', defaultValue: '', description: '期望的正确行为' },
      { name: '实际结果', defaultValue: '', description: '实际发生的错误' },
      { name: '截图日志', defaultValue: '见附件', description: '错误截图或日志链接' },
      { name: '备注', defaultValue: '无', description: '其他补充信息' },
    ],
    isFavorite: true,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: 'PR 描述模板',
    category: '代码开发',
    tags: ['Git', 'PR', '代码审查'],
    description: 'Git Pull Request 合并请求描述模板',
    content: `## {{PR标题}}

### 变更类型
- [ ] 新功能 (feat)
- [ ] Bug 修复 (fix)
- [ ] 文档更新 (docs)
- [ ] 代码重构 (refactor)
- [ ] 性能优化 (perf)
- [ ] 测试相关 (test)
- [ ] 构建/工具 (chore)

### 变更描述
{{变更描述}}

### 关联 Issue
Closes #{{Issue编号}}

### 测试情况
- [ ] 单元测试
- [ ] 集成测试
- [ ] 手动测试

### 截图/录屏
{{截图录屏}}

### 影响范围
{{影响范围}}

### 回滚方案
{{回滚方案}}`,
    variables: [
      { name: 'PR标题', defaultValue: '', description: 'Pull Request 标题' },
      { name: '变更描述', defaultValue: '', description: '详细说明本次代码变更内容' },
      { name: 'Issue编号', defaultValue: '', description: '关联的 Issue 编号' },
      { name: '截图录屏', defaultValue: '无', description: '前端界面变更的截图或录屏' },
      { name: '影响范围', defaultValue: '本次修改仅影响{{模块名}}模块', description: '受影响的功能模块' },
      { name: '模块名', defaultValue: '', description: '变更涉及的模块' },
      { name: '回滚方案', defaultValue: '直接 revert 本次 commit', description: '出现问题时的回滚措施' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: 'API 接口文档',
    category: '代码开发',
    tags: ['API', '文档', '接口'],
    description: 'RESTful API 接口文档模板',
    content: `# {{接口名称}}

## 基本信息
- **接口路径**：\`{{请求方法}} {{接口URL}}\`
- **接口描述**：{{接口描述}}
- **请求方式**：{{请求方法}}
- **Content-Type**：{{ContentType}}

## 请求参数

### Header 参数
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| Authorization | string | 是 | Bearer Token |

### Query 参数
| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| {{参数名1}} | {{类型1}} | {{是否必填1}} | {{默认值1}} | {{说明1}} |

### Body 参数
\`\`\`json
{{请求Body示例}}
\`\`\`

## 响应示例

### 成功响应 ({{成功状态码}})
\`\`\`json
{{成功响应示例}}
\`\`\`

### 错误响应
\`\`\`json
{
  "code": {{错误码}},
  "message": "{{错误信息}}"
}
\`\`\`

## 错误码说明
| 错误码 | 说明 |
|--------|------|
| {{错误码1}} | {{错误说明1}} |

## 备注
{{备注}}`,
    variables: [
      { name: '接口名称', defaultValue: '', description: '接口的名称' },
      { name: '请求方法', defaultValue: 'GET', description: 'GET/POST/PUT/DELETE' },
      { name: '接口URL', defaultValue: '/api/v1/', description: '接口路径' },
      { name: '接口描述', defaultValue: '', description: '接口功能的简要描述' },
      { name: 'ContentType', defaultValue: 'application/json', description: '请求体类型' },
      { name: '参数名1', defaultValue: 'page', description: 'Query 参数名' },
      { name: '类型1', defaultValue: 'number', description: '参数类型' },
      { name: '是否必填1', defaultValue: '否', description: '是否必填' },
      { name: '默认值1', defaultValue: '1', description: '默认值' },
      { name: '说明1', defaultValue: '页码', description: '参数说明' },
      { name: '请求Body示例', defaultValue: '{}', description: 'JSON 格式请求体示例' },
      { name: '成功状态码', defaultValue: '200', description: '成功 HTTP 状态码' },
      { name: '成功响应示例', defaultValue: '{}', description: '成功响应 JSON 示例' },
      { name: '错误码', defaultValue: '40001', description: '业务错误码' },
      { name: '错误信息', defaultValue: '参数错误', description: '错误描述' },
      { name: '错误码1', defaultValue: '40001', description: '错误码' },
      { name: '错误说明1', defaultValue: '参数校验失败', description: '错误码说明' },
      { name: '备注', defaultValue: '无', description: '其他说明' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '短信通知模板',
    category: '日常场景',
    tags: ['短信', '通知', '推送'],
    description: '通用短信通知格式',
    content: `【{{签名}}】{{接收人}}您好，{{通知内容}}。{{附加信息}}，如有疑问请联系{{联系方式}}。退订回T`,
    variables: [
      { name: '签名', defaultValue: '公司名', description: '短信签名，通常为公司或品牌名' },
      { name: '接收人', defaultValue: '用户', description: '短信接收人称呼' },
      { name: '通知内容', defaultValue: '', description: '主要通知内容' },
      { name: '附加信息', defaultValue: '请及时处理', description: '附加提示信息' },
      { name: '联系方式', defaultValue: '400-xxx-xxxx', description: '客服或联系电话' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '自我介绍模板',
    category: '日常场景',
    tags: ['面试', '自我介绍', '入职'],
    description: '面试或新入职时的自我介绍',
    content: `大家好，我叫{{姓名}}，今年{{年龄}}岁，来自{{籍贯}}。

我毕业于{{学校}}，所学专业是{{专业}}。拥有{{工作年限}}年的{{行业}}行业工作经验。

在上一份工作中，我主要负责{{工作内容}}，擅长{{擅长技能}}。

个人性格{{性格特点}}，业余时间喜欢{{兴趣爱好}}。

很高兴加入{{公司名}}这个大家庭，希望以后能和大家多多交流学习，共同进步！`,
    variables: [
      { name: '姓名', defaultValue: '', description: '您的姓名' },
      { name: '年龄', defaultValue: '', description: '年龄' },
      { name: '籍贯', defaultValue: '', description: '出生地或家乡' },
      { name: '学校', defaultValue: '', description: '毕业院校' },
      { name: '专业', defaultValue: '', description: '所学专业' },
      { name: '工作年限', defaultValue: '', description: '工作经验年数' },
      { name: '行业', defaultValue: '互联网', description: '从事行业' },
      { name: '工作内容', defaultValue: '', description: '主要职责和工作内容' },
      { name: '擅长技能', defaultValue: '', description: '专业技能或特长' },
      { name: '性格特点', defaultValue: '开朗、认真负责', description: '性格描述' },
      { name: '兴趣爱好', defaultValue: '阅读、运动', description: '业余爱好' },
      { name: '公司名', defaultValue: '', description: '新入职的公司名称' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '活动公告模板',
    category: '运营推广',
    tags: ['活动', '公告', '营销'],
    description: '线上活动公告文案',
    content: `🎉 {{活动标题}} 🎉

亲爱的{{用户称呼}}：

为感谢大家一直以来的支持，我们特别推出{{活动名称}}活动！

📅 活动时间：{{活动时间}}
🎁 活动内容：{{活动内容}}
💎 参与方式：{{参与方式}}
🏆 丰厚奖品：{{奖品介绍}}

立即参与，机会难得！{{行动号召}}

如需帮助，请联系客服：{{客服信息}}

{{公司名称}}
{{发布日期}}`,
    variables: [
      { name: '活动标题', defaultValue: '', description: '公告标题，突出活动亮点' },
      { name: '用户称呼', defaultValue: '新老用户', description: '面向的用户群体' },
      { name: '活动名称', defaultValue: '', description: '活动的正式名称' },
      { name: '活动时间', defaultValue: '', description: '活动起止时间' },
      { name: '活动内容', defaultValue: '', description: '活动具体内容' },
      { name: '参与方式', defaultValue: '', description: '用户如何参与' },
      { name: '奖品介绍', defaultValue: '', description: '奖品或优惠详情' },
      { name: '行动号召', defaultValue: '点击链接立即参与→{{活动链接}}', description: '引导用户操作' },
      { name: '活动链接', defaultValue: '', description: '活动页面链接' },
      { name: '客服信息', defaultValue: '400-xxx-xxxx', description: '客服联系方式' },
      { name: '公司名称', defaultValue: '', description: '发布公告的公司' },
      { name: '发布日期', defaultValue: '', description: '公告发布日期' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
  {
    id: generateId(),
    name: '客服回复模板',
    category: '运营推广',
    tags: ['客服', '回复', '售后'],
    description: '常见问题客服标准回复',
    content: `尊敬的{{用户昵称}}：

您好！非常感谢您的咨询。

关于您反馈的{{问题类型}}问题，我们已收到并高度重视。

解决方案：
{{解决方案}}

如按照上述步骤操作后仍有问题，请提供以下信息以便我们进一步排查：
1. {{所需信息1}}
2. {{所需信息2}}

您也可以直接联系我们的专属客服{{客服姓名}}，联系方式：{{联系方式}}。

再次感谢您对我们产品的支持与理解！祝您生活愉快！

{{公司名称}}客服团队
{{回复日期}}`,
    variables: [
      { name: '用户昵称', defaultValue: '', description: '用户的昵称或姓名' },
      { name: '问题类型', defaultValue: '', description: '用户反馈的问题类型' },
      { name: '解决方案', defaultValue: '请您尝试以下操作：\n1. \n2. \n3. ', description: '详细的解决步骤' },
      { name: '所需信息1', defaultValue: '您的账号信息', description: '排查需要的信息1' },
      { name: '所需信息2', defaultValue: '问题截图或录屏', description: '排查需要的信息2' },
      { name: '客服姓名', defaultValue: '小王', description: '对接客服姓名' },
      { name: '联系方式', defaultValue: '在线客服或 400-xxx-xxxx', description: '客服联系渠道' },
      { name: '公司名称', defaultValue: '', description: '公司名称' },
      { name: '回复日期', defaultValue: '', description: '回复日期' },
    ],
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
    lastUsedAt: null,
  },
];
