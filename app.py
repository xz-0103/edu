from flask import Flask, send_file
import os

app = Flask(__name__)

# 设置静态文件夹
app.static_folder = 'asset'

@app.route('/')
def index():
    """主页路由 - 显示 V1 页面"""
    return send_file('edu_V1.html')

@app.route('/v2')
def v2_page():
    """V2 页面路由 - 直接发送 HTML 文件"""
    return send_file('index.html')

if __name__ == '__main__':
    # 开启调试模式，方便开发
    app.run(debug=True, host='0.0.0.0', port=5000)