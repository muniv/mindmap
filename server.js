const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const mindmapTemplates = {
    '인공지능': {
        name: '인공지능',
        children: [
            {
                name: '머신러닝',
                children: [
                    {
                        name: '지도학습',
                        children: [
                            { name: 'SVM' },
                            { name: '의사결정트리' },
                            { name: '신경망' }
                        ]
                    },
                    {
                        name: '비지도학습',
                        children: [
                            { name: '클러스터링' },
                            { name: '차원 축소' }
                        ]
                    },
                    { name: '강화학습' }
                ]
            },
            {
                name: '딥러닝',
                children: [
                    {
                        name: 'CNN',
                        children: [
                            { name: 'ResNet' },
                            { name: 'VGG' },
                            { name: 'YOLO' }
                        ]
                    },
                    {
                        name: 'RNN',
                        children: [
                            { name: 'LSTM' },
                            { name: 'GRU' }
                        ]
                    },
                    {
                        name: 'Transformer',
                        children: [
                            { name: 'BERT' },
                            { name: 'GPT' },
                            { name: 'T5' }
                        ]
                    }
                ]
            },
            {
                name: '응용 분야',
                children: [
                    { name: '자연어처리' },
                    { name: '컴퓨터 비전' },
                    { name: '음성 인식' },
                    { name: '추천 시스템' }
                ]
            }
        ]
    },
    '클라우드 컴퓨팅': {
        name: '클라우드 컴퓨팅',
        children: [
            {
                name: '서비스 모델',
                children: [
                    {
                        name: 'IaaS',
                        children: [
                            { name: 'EC2' },
                            { name: 'Compute Engine' },
                            { name: 'Virtual Machines' }
                        ]
                    },
                    {
                        name: 'PaaS',
                        children: [
                            { name: 'Heroku' },
                            { name: 'App Engine' },
                            { name: 'Elastic Beanstalk' }
                        ]
                    },
                    {
                        name: 'SaaS',
                        children: [
                            { name: 'Office 365' },
                            { name: 'Salesforce' },
                            { name: 'Google Workspace' }
                        ]
                    }
                ]
            },
            {
                name: '주요 제공업체',
                children: [
                    {
                        name: 'AWS',
                        children: [
                            { name: 'S3' },
                            { name: 'Lambda' },
                            { name: 'RDS' }
                        ]
                    },
                    {
                        name: 'Azure',
                        children: [
                            { name: 'Functions' },
                            { name: 'Cosmos DB' },
                            { name: 'DevOps' }
                        ]
                    },
                    {
                        name: 'GCP',
                        children: [
                            { name: 'BigQuery' },
                            { name: 'Cloud Run' },
                            { name: 'Firestore' }
                        ]
                    }
                ]
            },
            {
                name: '핵심 기술',
                children: [
                    { name: '가상화' },
                    { name: '컨테이너' },
                    { name: '오케스트레이션' },
                    { name: '서버리스' }
                ]
            }
        ]
    }
};

function generateDynamicMindmap(keyword) {
    const categories = [
        '개념', '기술', '도구', '응용',
        '원리', '방법론', '프레임워크', '실습',
        '이론', '구현', '최적화', '트렌드'
    ];
    
    const getRandomItems = (arr, n) => {
        const shuffled = arr.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, n);
    };
    
    const generateChildren = (depth = 0, maxDepth = 2) => {
        if (depth >= maxDepth) {
            return null;
        }
        
        const numChildren = Math.floor(Math.random() * 3) + 2;
        const children = [];
        const selectedCategories = getRandomItems(categories, numChildren);
        
        for (let i = 0; i < numChildren; i++) {
            const child = {
                name: `${keyword} ${selectedCategories[i]}`
            };
            
            if (depth < maxDepth - 1 && Math.random() > 0.3) {
                const subChildren = generateChildren(depth + 1, maxDepth);
                if (subChildren) {
                    child.children = subChildren;
                }
            }
            
            children.push(child);
        }
        
        return children;
    };
    
    return {
        name: keyword,
        children: generateChildren(0, 3)
    };
}

app.post('/api/mindmap', (req, res) => {
    const { keyword } = req.body;
    
    if (!keyword) {
        return res.status(400).json({ error: '키워드가 필요합니다' });
    }
    
    let data;
    if (mindmapTemplates[keyword]) {
        data = mindmapTemplates[keyword];
    } else {
        data = generateDynamicMindmap(keyword);
    }
    
    setTimeout(() => {
        res.json(data);
    }, 500);
});

app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다`);
    console.log(`브라우저에서 http://localhost:${PORT} 를 열어주세요`);
});