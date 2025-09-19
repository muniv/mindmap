const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// OpenAI API 초기화 (API 키는 환경변수에서 가져옴)
let openai = null;
if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });
}

// 향상된 모의 AI 생성 함수
async function generateMockAIMindmap(keyword) {
    // 의도적인 지연 추가 (AI 생성 시뮬레이션)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 키워드 분석을 통한 동적 카테고리 생성
    const techKeywords = ['개발', '프로그래밍', '코딩', '프레임워크', 'API', '데이터베이스', '서버', '클라우드'];
    const businessKeywords = ['비즈니스', '마케팅', '경영', '전략', '분석', '매출', '고객'];
    const scienceKeywords = ['과학', '연구', '이론', '실험', '분석', '가설', '데이터'];
    const aiKeywords = ['AI', '머신러닝', '딥러닝', '인공지능', '신경망', '학습', '모델'];
    
    let categories = [];
    
    // 키워드에 따른 맞춤형 카테고리 생성
    if (aiKeywords.some(k => keyword.includes(k))) {
        categories = [
            {
                name: `${keyword} 알고리즘`,
                children: [
                    { name: '지도학습 방법론', children: [
                        { name: '분류 알고리즘' },
                        { name: '회귀 분석' },
                        { name: '앙상블 기법' }
                    ]},
                    { name: '비지도학습 기법', children: [
                        { name: '클러스터링' },
                        { name: '차원 축소' }
                    ]},
                    { name: '강화학습 전략' }
                ]
            },
            {
                name: `${keyword} 아키텍처`,
                children: [
                    { name: '신경망 구조', children: [
                        { name: 'CNN 레이어' },
                        { name: 'RNN 구조' },
                        { name: 'Transformer' }
                    ]},
                    { name: '최적화 기법' },
                    { name: '하이퍼파라미터' }
                ]
            },
            {
                name: `${keyword} 응용`,
                children: [
                    { name: '컴퓨터 비전' },
                    { name: '자연어 처리' },
                    { name: '음성 인식' },
                    { name: '추천 시스템' }
                ]
            },
            {
                name: `${keyword} 도구`,
                children: [
                    { name: 'TensorFlow' },
                    { name: 'PyTorch' },
                    { name: 'Scikit-learn' },
                    { name: 'Keras' }
                ]
            }
        ];
    } else if (techKeywords.some(k => keyword.includes(k))) {
        categories = [
            {
                name: `${keyword} 아키텍처`,
                children: [
                    { name: '프론트엔드', children: [
                        { name: 'UI 컴포넌트' },
                        { name: '상태 관리' }
                    ]},
                    { name: '백엔드', children: [
                        { name: 'API 설계' },
                        { name: '데이터베이스' }
                    ]},
                    { name: '인프라' }
                ]
            },
            {
                name: `${keyword} 기술 스택`,
                children: [
                    { name: '프로그래밍 언어' },
                    { name: '프레임워크' },
                    { name: '라이브러리' },
                    { name: '개발 도구' }
                ]
            },
            {
                name: `${keyword} 방법론`,
                children: [
                    { name: '애자일 개발' },
                    { name: 'CI/CD' },
                    { name: '테스트 주도 개발' }
                ]
            },
            {
                name: `${keyword} 보안`,
                children: [
                    { name: '인증/인가' },
                    { name: '데이터 암호화' },
                    { name: '보안 테스트' }
                ]
            }
        ];
    } else if (businessKeywords.some(k => keyword.includes(k))) {
        categories = [
            {
                name: `${keyword} 전략`,
                children: [
                    { name: '시장 분석' },
                    { name: '경쟁 우위' },
                    { name: '성장 전략' }
                ]
            },
            {
                name: `${keyword} 운영`,
                children: [
                    { name: '프로세스 최적화' },
                    { name: '자원 관리' },
                    { name: 'KPI 관리' }
                ]
            },
            {
                name: `${keyword} 마케팅`,
                children: [
                    { name: '디지털 마케팅' },
                    { name: '브랜드 전략' },
                    { name: '고객 세분화' }
                ]
            },
            {
                name: `${keyword} 재무`,
                children: [
                    { name: '예산 계획' },
                    { name: '수익 모델' },
                    { name: 'ROI 분석' }
                ]
            }
        ];
    } else {
        // 일반적인 카테고리
        categories = [
            {
                name: `${keyword} 핵심 개념`,
                children: [
                    { name: '기본 정의', children: [
                        { name: '주요 특징' },
                        { name: '핵심 원리' }
                    ]},
                    { name: '이론적 배경' },
                    { name: '역사적 발전' }
                ]
            },
            {
                name: `${keyword} 구성 요소`,
                children: [
                    { name: '주요 구성', children: [
                        { name: '핵심 모듈' },
                        { name: '보조 시스템' }
                    ]},
                    { name: '상호 작용' },
                    { name: '인터페이스' }
                ]
            },
            {
                name: `${keyword} 활용 방법`,
                children: [
                    { name: '실제 적용', children: [
                        { name: '사례 연구' },
                        { name: '베스트 프랙티스' }
                    ]},
                    { name: '문제 해결' },
                    { name: '최적화 기법' }
                ]
            },
            {
                name: `${keyword} 미래 전망`,
                children: [
                    { name: '발전 방향' },
                    { name: '신기술 동향' },
                    { name: '예상 영향' }
                ]
            }
        ];
    }
    
    return {
        name: keyword,
        children: categories
    };
}

// AI로 마인드맵 데이터 생성
async function generateAIMindmap(keyword) {
    if (!openai) {
        console.log('OpenAI API 키가 설정되지 않았습니다.');
        return generateMockAIMindmap(keyword);
    }
    
    try {
        const prompt = `
키워드: "${keyword}"

위 키워드에 대한 마인드맵을 생성해주세요.
다음 JSON 형식으로 응답해주세요:
{
    "name": "메인 키워드",
    "children": [
        {
            "name": "주요 카테고리1",
            "children": [
                {
                    "name": "하위 항목1",
                    "children": [
                        {"name": "세부 항목1"},
                        {"name": "세부 항목2"}
                    ]
                },
                {"name": "하위 항목2"}
            ]
        }
    ]
}

요구사항:
1. 3-4개의 주요 카테고리
2. 각 카테고리마다 2-4개의 하위 항목
3. 일부 하위 항목은 추가 세부 항목 포함
4. 실용적이고 논리적인 구조
5. 한국어로 작성
`;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "당신은 지식 구조화 전문가입니다. 주어진 키워드에 대해 체계적이고 논리적인 마인드맵 구조를 생성합니다."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 1000
        });

        const content = response.choices[0].message.content;
        
        // JSON 파싱 시도
        try {
            // JSON 블록 추출 (```json ... ``` 형식 처리)
            let jsonStr = content;
            if (content.includes('```json')) {
                jsonStr = content.split('```json')[1].split('```')[0];
            } else if (content.includes('```')) {
                jsonStr = content.split('```')[1].split('```')[0];
            }
            
            return JSON.parse(jsonStr.trim());
        } catch (parseError) {
            console.error('JSON 파싱 실패:', parseError);
            // 파싱 실패시 모의 생성 사용
            return generateMockAIMindmap(keyword);
        }
    } catch (error) {
        console.error('OpenAI API 에러:', error.message);
        if (error.response) {
            console.error('API 응답 에러:', error.response.data);
        }
        // API 에러시 모의 생성 사용
        return generateMockAIMindmap(keyword);
    }
}

// Anthropic Claude API 사용 (대안)
async function generateClaudeMindmap(keyword) {
    // Claude API 사용 예시 (API 키 필요)
    const Anthropic = require('@anthropic-ai/sdk');
    const anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY
    });

    try {
        const message = await anthropic.messages.create({
            model: "claude-3-sonnet-20240229",
            max_tokens: 1000,
            messages: [{
                role: "user",
                content: `키워드 "${keyword}"에 대한 마인드맵을 JSON 형식으로 생성해주세요. name과 children 필드를 가진 트리 구조여야 합니다.`
            }]
        });

        return JSON.parse(message.content[0].text);
    } catch (error) {
        console.error('Claude API 에러:', error);
        return generateMockAIMindmap(keyword);
    }
}

// API 엔드포인트
app.post('/api/mindmap', async (req, res) => {
    const { keyword, useAI = true, aiProvider = 'openai' } = req.body;
    
    if (!keyword) {
        return res.status(400).json({ error: '키워드가 필요합니다' });
    }
    
    let data;
    
    if (useAI) {
        console.log(`AI를 사용하여 "${keyword}" 마인드맵 생성 중...`);
        
        // API 키 확인 및 실행
        if (aiProvider === 'openai') {
            data = await generateAIMindmap(keyword);
        } else if (aiProvider === 'claude' && process.env.ANTHROPIC_API_KEY) {
            data = await generateClaudeMindmap(keyword);
        } else {
            // 기본적으로 모의 생성 사용
            data = await generateMockAIMindmap(keyword);
        }
    } else {
        data = await generateMockAIMindmap(keyword);
    }
    
    res.json(data);
});

// 간단한 모의 AI 생성 (API 키 없이 테스트)
app.post('/api/mindmap/mock', async (req, res) => {
    const { keyword } = req.body;
    
    if (!keyword) {
        return res.status(400).json({ error: '키워드가 필요합니다' });
    }
    
    const data = await generateMockAIMindmap(keyword);
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`AI 마인드맵 서버가 http://localhost:${PORT} 에서 실행 중입니다`);
    console.log(`브라우저에서 http://localhost:${PORT}/ai-mindmap.html 를 열어주세요`);
    
    if (process.env.OPENAI_API_KEY) {
        console.log('\n✅ OpenAI API 키가 설정되었습니다.');
    } else if (process.env.ANTHROPIC_API_KEY) {
        console.log('\n✅ Claude API 키가 설정되었습니다.');
    } else {
        console.log('\n⚠️  AI API 키가 설정되지 않았습니다.');
        console.log('API 키가 없어도 향상된 모의 AI 생성을 사용할 수 있습니다.');
    }
});