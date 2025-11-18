const { createApp } = Vue;

createApp({
    data() {
        return {
            currentPage: 'home',
            previousPage: 'home',
            currentResource: null,
            courses: [
                {
                    id: 1,
                    title: '脑机接口',
                    imageUrl:'asset/course/BCI/cover.png',
                    summary: '探索大脑与计算机交互的前沿技术，学习神经信号采集、处理与应用',
                    contentFile: 'asset/course/BCI/介绍.txt',
                    content: null,
                    images: ['asset/course/BCI/图片1.png', 'asset/course/BCI/图片2.png', 'asset/course/BCI/图片3.png']
                },
                {
                    id: 2,
                    title: '类脑计算',
                    imageUrl:'asset/course/brain_computing/cover.png',
                    summary: '模拟大脑的计算模式，学习神经形态计算与智能系统设计',
                    contentFile: 'asset/course/brain_computing/介绍.txt',
                    content: null,
                    images: ['asset/course/brain_computing/图片1.png', 'asset/course/brain_computing/图片2.png', 'asset/course/brain_computing/图片3.png']
                },
                {
                    id: 3,
                    title: '数字图像处理',
                    imageUrl:'asset/course/digital_image/cover.png',
                    summary: '掌握图像处理的核心算法，学习计算机视觉与深度学习技术',
                    contentFile: 'asset/course/digital_image/介绍.txt',
                    content: null,
                    images: ['asset/course/digital_image/图片1.png', 'asset/course/digital_image/图片2.png', 'asset/course/digital_image/图片3.png']
                }
            ],
            researchProjects: [
                {
                    id: 1,
                    title: '医学图像分割',
                    imageUrl:'asset/research/qianchengcan1/图片1.png',
                    summary: '基于深度学习的医学影像自动分割技术研究，助力精准医疗诊断',
                    contentFile: 'asset/research/qianchengcan1/介绍.txt',
                    content: null,
                    images: ['asset/research/qianchengcan1/图片2.png', 'asset/research/qianchengcan1/图片3.png']
                },
                {
                    id: 2,
                    title: '医学图像分割',
                    imageUrl:'asset/research/qianchengcan2/图片3.png',
                    summary: '基于深度学习的医学影像自动分割技术研究，助力精准医疗诊断',
                    contentFile: 'asset/research/qianchengcan2/介绍.txt',
                    content: null,
                    images: ['asset/research/qianchengcan2/图片1.png', 'asset/research/qianchengcan2/图片2.png']
                },
                {
                    id: 3,
                    title: 'fMRI-to-text',
                    imageUrl:'asset/research/luwentao/图片1.png',
                    summary: '从大脑活动中解码认知状态与意图，探索思维的神经机制',
                    contentFile: 'asset/research/luwentao/介绍.txt',
                    content: null,
                    images: ['asset/research/luwentao/图片2.png', 'asset/research/luwentao/图片3.png']
                },
                {
                    id: 4,
                    title: 'fMRI-to-image',
                    imageUrl:'asset/research/cuizheng/图片1.png',
                    summary: '从大脑活动中解码认知状态与意图，探索思维的神经机制',
                    contentFile: 'asset/research/cuizheng/介绍.txt',
                    content: null,
                    images: ['asset/research/cuizheng/图片2.png', 'asset/research/cuizheng/图片5.png']
                },

                {
                    id: 5,
                    title: '婴幼儿发育',
                    imageUrl:'asset/research/luojie/图片2.png',
                    summary: '利用多模态数据研究婴幼儿大脑与认知发育规律',
                    contentFile: 'asset/research/luojie/介绍.txt',
                    content: null,
                    images: ['asset/research/luojie/图片1.png', 'asset/research/luojie/图片3.png']
                },
            ],
            internships: [
                {
                    id: 1,
                    title: '基于多模态生理信号的个体压力智能评估',
                    imageUrl:'asset/internship/guolijie/图片1.jpg',
                    summary: '参与前沿AI项目开发，积累深度学习实践经验',
                    contentFile: 'asset/internship/guolijie/介绍.txt',
                    content: null,
                    images: ['asset/internship/guolijie/图片2.png', 'asset/internship/guolijie/图片3.png']
                },
                {
                    id: 2,
                    title: '基于单通道脑电的情绪识别方法研究',
                    imageUrl:'asset/internship/liujiangyu/图片1.png',
                    summary: '在医疗AI领域积累经验，推动医疗技术创新',
                    contentFile: 'asset/internship/liujiangyu/介绍.txt',
                    content: null,
                    images: ['asset/internship/liujiangyu/图片2.png', 'asset/internship/liujiangyu/图片3.png']
                },
                {
                    id: 3,
                    title: '基于扩散模型的脑解码方法',
                    imageUrl:'asset/internship/mazhixuan/图片3.png',
                    summary: '参与下一代人机交互技术研发，探索脑科学应用',
                    contentFile: 'asset/internship/mazhixuan/介绍.txt',
                    content: null,
                    images: ['asset/internship/mazhixuan/图片1.png', 'asset/internship/mazhixuan/图片2.png']
                },
                {
                    id: 4,
                    title: '基于磁共振影像的先天性心脏病神经发育障碍机制解析和行为预测',
                    imageUrl:'asset/internship/liyinxin/图片1.png',
                    summary: '挖掘数据价值，用数据驱动决策',
                    contentFile: 'asset/internship/liyinxin/介绍.txt',
                    content: null,
                    images: ['asset/internship/liyinxin/图片2.png', 'asset/internship/liyinxin/图片3.png']
                },
                {
                    id: 5,
                    title: '基于脑机接口的认知状态识别系统',
                    imageUrl:'asset/internship/wuxiang/图片1.png',
                    summary: '打造优质用户界面，提升用户体验',
                    contentFile: 'asset/internship/wuxiang/介绍.txt',
                    content: null,
                    images: ['asset/internship/wuxiang/图片2.png', 'asset/internship/wuxiang/图片3.png']
                },
                {
                    id: 6,
                    title: '基于脑机接口的智能情绪识别方法',
                    imageUrl:'asset/internship/huangzhiwei/图片1.png',
                    summary: '从用户需求到产品实现，塑造优秀产品',
                    contentFile: 'asset/internship/huangzhiwei/介绍.txt',
                    content: null,
                    images: ['asset/internship/huangzhiwei/图片2.png', 'asset/internship/huangzhiwei/图片3.png']
                },
                // {
                //     id: 7,
                //     title: '基于人类神经环路的深度学习模型机制解析',
                //     imageUrl:'asset/internship/luwentao/图片3.png',
                //     summary: '从用户需求到产品实现，塑造优秀产品',
                //     contentFile: 'asset/internship/luwentao/介绍.txt',
                //     content: null,
                //     images: ['asset/internship/luwentao/图片1.png', 'asset/internship/luwentao/图片2.png']
                // }

            ]
        }
    },
    methods: {
        goToPage(page) {
            this.currentPage = page;
            this.currentResource = null;
            window.scrollTo(0, 0);
        },
        async showDetail(type, id) {
            let resource = null;
            this.previousPage = this.currentPage;

            if (type === 'courses') {
                resource = this.courses.find(c => c.id === id);
            } else if (type === 'research') {
                resource = this.researchProjects.find(p => p.id === id);
            } else if (type === 'internship') {
                resource = this.internships.find(i => i.id === id);
            }

            if (resource) {
                // 如果有txt文件，读取内容
                if (resource.contentFile) {
                    const response = await fetch(resource.contentFile);
                    let text = await response.text();
                    // 将换行符转成<br>,防止页面上不换行
                    resource.content = text.replace(/\n/g, '<br>');
                }

                this.currentResource = resource;
                this.currentPage = 'detail';
                window.scrollTo(0, 0);
            }
        },
        goBack() {
            this.currentPage = this.previousPage;
            this.currentResource = null;
            window.scrollTo(0, 0);
        }
    }
}).mount('#app');