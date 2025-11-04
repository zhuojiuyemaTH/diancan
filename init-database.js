const mysql = require('mysql2/promise');

async function initDatabase() {
  try {
    // 连接数据库
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Br13jhhrhl#',
      database: 'yongcan'
    });

    console.log('✅ 成功连接到MySQL数据库');

    // 创建用户表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(100) NOT NULL,
        name VARCHAR(50),
        phone VARCHAR(20),
        employee_id VARCHAR(50),
        is_admin TINYINT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ 用户表创建成功');

    // 创建用户注册申请表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS user_registrations (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) NOT NULL,
        password VARCHAR(100) NOT NULL,
        name VARCHAR(50) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        employee_id VARCHAR(50) NOT NULL,
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ 用户注册申请表创建成功');

    // 创建用餐计划表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS meal_plans (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        project_name VARCHAR(100) NOT NULL,
        project_type VARCHAR(50) NOT NULL,
        meal_date DATE NOT NULL,
        meal_time VARCHAR(20) NOT NULL,
        meal_people INT NOT NULL,
        meal_type VARCHAR(50) NOT NULL,
        standard VARCHAR(50),
        dishes TEXT,
        amount DECIMAL(10,2) DEFAULT 0.00,
        status TINYINT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);
    console.log('✅ 用餐计划表创建成功');

    // 创建福利商品表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS welfares (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        people_count INT NOT NULL,
        category VARCHAR(50) NOT NULL,
        image VARCHAR(255) DEFAULT '/static/logo.png',
        end_time TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ 福利商品表创建成功');

    // 插入默认管理员用户
    await connection.execute(`
      INSERT IGNORE INTO users (username, password, name, phone, employee_id, is_admin) VALUES 
      ('admin', 'admin123', '管理员', '13800138000', 'ADMIN001', 1),
      ('zeshi', '123', '泽世', '13900139000', 'EMP001', 0)
    `);
    console.log('✅ 默认用户创建成功');

    console.log('\n🎉 数据库初始化完成！');
    
    await connection.end();
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error.message);
    process.exit(1);
  }
}

initDatabase();
