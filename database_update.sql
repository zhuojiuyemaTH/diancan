-- 数据库更新脚本：添加工号字段和用户注册申请表

-- 1. 为用户表添加工号字段
ALTER TABLE users ADD COLUMN employee_id VARCHAR(50) DEFAULT NULL COMMENT '工号';

-- 2. 创建用户注册申请表
CREATE TABLE IF NOT EXISTS user_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL COMMENT '用户名',
  password VARCHAR(255) NOT NULL COMMENT '密码',
  name VARCHAR(50) NOT NULL COMMENT '姓名',
  phone VARCHAR(20) NOT NULL COMMENT '手机号',
  employee_id VARCHAR(50) NOT NULL COMMENT '工号',
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending' COMMENT '状态：pending-待审核，approved-已通过，rejected-已拒绝',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户注册申请表';

-- 3. 为现有用户添加工号（可选）
UPDATE users SET employee_id = 'ADMIN001' WHERE username = 'admin';
UPDATE users SET employee_id = 'EMP001' WHERE username = 'zeshi';
