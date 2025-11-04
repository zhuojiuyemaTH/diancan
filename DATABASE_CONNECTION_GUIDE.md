# 教育科技点餐系统 - 数据库连接指南

## 概述

本系统采用前后端分离架构，admin.html（前端）通过RESTful API与后端服务器通信，后端服务器通过MySQL数据库连接器与数据库交互。

## 数据库连接架构

1. **前端 (admin.html)**：通过HTTP请求与后端API交互
2. **后端服务器 (backend/index.js)**：处理API请求，执行业务逻辑
3. **数据库连接模块 (utils/db.js)**：提供数据库操作接口
4. **MySQL数据库**：存储所有业务数据

## 数据库配置

数据库配置位于 `utils/db.js` 文件中：

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Br13jhhrhl#',
  database: 'yongcan',
  port: 3306
};
```

## 如何确保数据库连接正常

### 1. 数据库初始化

首次使用系统前，需要运行数据库初始化脚本：

```bash
cd backend
node ../init-database.js
```

这将创建必要的表结构并插入初始数据。

### 2. 启动后端服务

确保后端服务正在运行：

```bash
cd backend
node index.js
```

后端服务默认运行在 `http://localhost:3000`

### 3. 前端配置

admin.html中的API配置位于文件底部：

```javascript
// API配置
const API_BASE_URL = 'http://localhost:3000';
```

确保此URL与后端服务地址一致。

## 数据库表结构

系统包含以下主要数据表：

1. **users** - 用户表
   - id: 主键
   - username: 用户名
   - password: 密码
   - name: 姓名
   - phone: 手机号
   - employee_id: 工号
   - is_admin: 是否管理员

2. **meal_plans** - 用餐计划表
   - id: 主键
   - user_id: 用户ID
   - project_name: 项目名称
   - project_type: 项目类型
   - meal_date: 用餐日期
   - meal_time: 用餐时间
   - meal_people: 用餐人数
   - meal_type: 用餐类型
   - standard: 标准
   - dishes: 菜品
   - amount: 金额
   - status: 状态

3. **welfares** - 福利商品表
   - id: 主键
   - name: 商品名称
   - price: 价格
   - people_count: 数量
   - category: 分类
   - image: 图片
   - end_time: 结束时间

4. **user_registrations** - 用户注册申请表
   - id: 主键
   - username: 用户名
   - password: 密码
   - name: 姓名
   - phone: 手机号
   - employee_id: 工号
   - status: 状态

## 常见问题与解决方案

### 问题1：无法连接数据库

**症状**：后端启动时显示数据库连接错误

**解决方案**：
1. 检查MySQL服务是否运行
2. 验证db.js中的数据库配置是否正确
3. 确保数据库'yongcan'已创建

### 问题2：前端无法获取数据

**症状**：admin.html显示"加载数据失败"

**解决方案**：
1. 检查后端服务是否运行在正确端口
2. 确认API_BASE_URL配置正确
3. 检查浏览器控制台是否有CORS错误

### 问题3：数据不一致

**症状**：前端显示的数据与数据库中的数据不一致

**解决方案**：
1. 检查后端日志，确认数据库操作是否成功
2. 刷新页面，重新加载数据
3. 检查数据库表结构是否与代码预期一致

## 数据库备份与恢复

### 备份数据库

```bash
mysqldump -u root -p yongcan > yongcan_backup.sql
```

### 恢复数据库

```bash
mysql -u root -p yongcan < yongcan_backup.sql
```

## 总结

admin.html已经通过API与后端服务器连接，后端服务器通过db.js模块与MySQL数据库连接。确保数据库连接正常的关键是：

1. 正确初始化数据库
2. 启动后端服务
3. 确保前端API配置正确

如果遇到问题，请检查上述步骤，并参考常见问题与解决方案部分。
