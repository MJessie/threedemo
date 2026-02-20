# 🎮 3D Cube Demo

一个使用 Three.js 和 Vue.js 创建的交互式 3D 立方体演示。

## 🌐 在线演示
- **实时演示**: http://118.196.46.184/threedemo
- **服务器**: Ubuntu 24.04 LTS
- **部署**: Nginx 1.24.0

## 🚀 功能特性
- ✅ 交互式 3D 立方体渲染 (Three.js)
- ✅ 实时大小、颜色、旋转控制 (Vue.js)
- ✅ 完整的鼠标交互支持
- ✅ 响应式用户界面
- ✅ 状态同步 (UI ↔ 3D 场景)
- ✅ 预设颜色选择器
- ✅ 实时旋转控制

## 🛠️ 技术栈
- **Three.js** - 3D 图形库
- **Vue.js** - 前端框架
- **JavaScript ES6+** - 现代 JavaScript
- **HTML5 / CSS3** - 网页标准
- **OrbitControls** - 相机控制

## 📁 项目结构
```
threedemo/
├── index.html          # 主 HTML 文件
├── app.js             # 主要 JavaScript 代码 (Three.js + Vue.js)
├── index-fixed.html   # 修复版本（备用）
├── README.md          # 项目说明（本文件）
├── .gitignore         # Git 忽略文件
├── nginx-threedemo.conf # Nginx 配置示例
└── LICENSE            # MIT 许可证
```

## 🚀 快速开始

### 1. 本地运行
```bash
# 克隆仓库
git clone https://github.com/<your-username>/threedemo.git
cd threedemo

# 使用任意 HTTP 服务器运行
python3 -m http.server 8000
# 或
npx serve .
```

### 2. 部署到服务器
```bash
# 复制到 Nginx 目录
sudo cp -r . /var/www/html/threedemo/

# 配置 Nginx
sudo cp nginx-threedemo.conf /etc/nginx/sites-available/threedemo
sudo ln -s /etc/nginx/sites-available/threedemo /etc/nginx/sites-enabled/
sudo systemctl reload nginx
```

### 3. 访问应用
- 打开浏览器访问: http://your-server-ip/threedemo
- 本地访问: http://localhost:8000

## 🎮 使用说明

### 控制面板
1. **大小控制**: 1.0 - 5.0
2. **颜色选择**: 预设颜色或自定义 HEX
3. **旋转控制**: X/Y/Z 轴旋转
4. **重置按钮**: 恢复默认设置

### 鼠标交互
- **左键拖动**: 旋转立方体
- **鼠标滚轮**: 缩放视图
- **右键拖动**: 平移视图

### 键盘快捷键
- **R**: 重置相机
- **C**: 切换颜色
- **S**: 切换大小

## 🔧 开发说明

### 核心逻辑
- **app.js**: 包含所有 Three.js 和 Vue.js 逻辑
- **状态同步**: UI 控件与 3D 场景完全同步
- **事件处理**: 支持鼠标、触摸和键盘交互

### 技术实现
1. **Three.js 场景**: 创建 3D 环境
2. **Vue.js 绑定**: 双向数据绑定
3. **OrbitControls**: 交互式相机控制
4. **响应式设计**: 自适应屏幕大小

## 📝 许可证
MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献
欢迎提交 Issue 和 Pull Request！

### 开发流程
1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/your-feature`)
3. 提交更改 (`git commit -m 'Add some feature'`)
4. 推送到分支 (`git push origin feature/your-feature`)
5. 创建 Pull Request

## 📞 联系
- **项目维护者**: Web Developer
- **邮箱**: 578375250@qq.com
- **服务器**: 118.196.46.184
- **GitHub**: [你的 GitHub 用户名]

## 🎉 特别感谢
- Three.js 团队 - 强大的 3D 库
- Vue.js 团队 - 优雅的前端框架
- 所有开源贡献者

---
**愉快的 3D 编程体验！** 🚀

> 项目创建时间: $(date)
> 最后更新: $(date)
> 版本: 1.0.0
