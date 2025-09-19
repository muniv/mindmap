function setExample(keyword) {
    document.getElementById('keyword').value = keyword;
}

async function generateMindmap() {
    const keyword = document.getElementById('keyword').value.trim();
    if (!keyword) {
        alert('키워드를 입력해주세요!');
        return;
    }

    const mindmapContainer = document.getElementById('mindmap');
    const loadingDiv = mindmapContainer.querySelector('.loading');
    
    mindmapContainer.innerHTML = '';
    loadingDiv.style.display = 'block';
    mindmapContainer.appendChild(loadingDiv);

    try {
        const data = await generateMindmapData(keyword);
        
        loadingDiv.style.display = 'none';
        
        const chart = createMindmapChart(data);
        mindmapContainer.appendChild(chart);
    } catch (error) {
        loadingDiv.style.display = 'none';
        mindmapContainer.innerHTML = '<p style="color: red;">마인드맵 생성에 실패했습니다. 다시 시도해주세요.</p>';
    }
}

async function generateMindmapData(keyword) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const templates = {
        '머신러닝': {
            name: '머신러닝',
            children: [
                {
                    name: '지도학습',
                    children: [
                        {
                            name: '분류',
                            children: [
                                { name: 'SVM' },
                                { name: '결정트리' },
                                { name: '랜덤포레스트' },
                                { name: '로지스틱 회귀' }
                            ]
                        },
                        {
                            name: '회귀',
                            children: [
                                { name: '선형회귀' },
                                { name: '다항회귀' },
                                { name: '릿지회귀' },
                                { name: '라쏘회귀' }
                            ]
                        }
                    ]
                },
                {
                    name: '비지도학습',
                    children: [
                        {
                            name: '클러스터링',
                            children: [
                                { name: 'K-means' },
                                { name: 'DBSCAN' },
                                { name: '계층적 클러스터링' }
                            ]
                        },
                        {
                            name: '차원축소',
                            children: [
                                { name: 'PCA' },
                                { name: 't-SNE' },
                                { name: 'LDA' }
                            ]
                        }
                    ]
                },
                {
                    name: '딥러닝',
                    children: [
                        {
                            name: 'CNN',
                            children: [
                                { name: '이미지 분류' },
                                { name: '객체 탐지' },
                                { name: '세그멘테이션' }
                            ]
                        },
                        {
                            name: 'RNN',
                            children: [
                                { name: 'LSTM' },
                                { name: 'GRU' },
                                { name: '시계열 예측' }
                            ]
                        },
                        {
                            name: 'Transformer',
                            children: [
                                { name: 'BERT' },
                                { name: 'GPT' },
                                { name: 'Vision Transformer' }
                            ]
                        }
                    ]
                },
                {
                    name: '강화학습',
                    children: [
                        { name: 'Q-Learning' },
                        { name: 'DQN' },
                        { name: 'Policy Gradient' },
                        { name: 'Actor-Critic' }
                    ]
                }
            ]
        },
        '웹개발': {
            name: '웹개발',
            children: [
                {
                    name: '프론트엔드',
                    children: [
                        {
                            name: 'HTML/CSS',
                            children: [
                                { name: 'Semantic HTML' },
                                { name: 'CSS Grid' },
                                { name: 'Flexbox' },
                                { name: '반응형 디자인' }
                            ]
                        },
                        {
                            name: 'JavaScript',
                            children: [
                                { name: 'ES6+' },
                                { name: 'DOM 조작' },
                                { name: '비동기 처리' },
                                { name: 'TypeScript' }
                            ]
                        },
                        {
                            name: '프레임워크',
                            children: [
                                { name: 'React' },
                                { name: 'Vue' },
                                { name: 'Angular' },
                                { name: 'Svelte' }
                            ]
                        }
                    ]
                },
                {
                    name: '백엔드',
                    children: [
                        {
                            name: 'Node.js',
                            children: [
                                { name: 'Express' },
                                { name: 'NestJS' },
                                { name: 'Fastify' }
                            ]
                        },
                        {
                            name: 'Python',
                            children: [
                                { name: 'Django' },
                                { name: 'FastAPI' },
                                { name: 'Flask' }
                            ]
                        },
                        {
                            name: 'Database',
                            children: [
                                { name: 'MySQL' },
                                { name: 'PostgreSQL' },
                                { name: 'MongoDB' },
                                { name: 'Redis' }
                            ]
                        }
                    ]
                },
                {
                    name: 'DevOps',
                    children: [
                        {
                            name: '컨테이너',
                            children: [
                                { name: 'Docker' },
                                { name: 'Kubernetes' }
                            ]
                        },
                        {
                            name: 'CI/CD',
                            children: [
                                { name: 'GitHub Actions' },
                                { name: 'Jenkins' }
                            ]
                        },
                        {
                            name: '클라우드',
                            children: [
                                { name: 'AWS' },
                                { name: 'GCP' },
                                { name: 'Azure' }
                            ]
                        }
                    ]
                }
            ]
        },
        '데이터베이스': {
            name: '데이터베이스',
            children: [
                {
                    name: '관계형 DB',
                    children: [
                        {
                            name: 'SQL',
                            children: [
                                { name: 'SELECT/JOIN' },
                                { name: 'INDEX' },
                                { name: 'Transaction' }
                            ]
                        },
                        {
                            name: '제품',
                            children: [
                                { name: 'MySQL' },
                                { name: 'PostgreSQL' },
                                { name: 'Oracle' }
                            ]
                        }
                    ]
                },
                {
                    name: 'NoSQL',
                    children: [
                        {
                            name: '문서형',
                            children: [
                                { name: 'MongoDB' },
                                { name: 'CouchDB' }
                            ]
                        },
                        {
                            name: '키-값',
                            children: [
                                { name: 'Redis' },
                                { name: 'DynamoDB' }
                            ]
                        },
                        {
                            name: '그래프',
                            children: [
                                { name: 'Neo4j' },
                                { name: 'ArangoDB' }
                            ]
                        }
                    ]
                }
            ]
        }
    };

    if (templates[keyword]) {
        return templates[keyword];
    }

    return {
        name: keyword,
        children: [
            {
                name: '핵심 개념',
                children: [
                    { name: '기본 이론' },
                    { name: '주요 원리' },
                    { name: '핵심 구성요소' }
                ]
            },
            {
                name: '응용 분야',
                children: [
                    { name: '실무 활용' },
                    { name: '산업 적용' },
                    { name: '연구 개발' }
                ]
            },
            {
                name: '기술 스택',
                children: [
                    { name: '필수 도구' },
                    { name: '프레임워크' },
                    { name: '라이브러리' }
                ]
            },
            {
                name: '학습 경로',
                children: [
                    { name: '입문 과정' },
                    { name: '중급 과정' },
                    { name: '고급 과정' }
                ]
            }
        ]
    };
}

function createMindmapChart(data) {
    const width = 928;
    const marginTop = 10;
    const marginRight = 10;
    const marginBottom = 10;
    const marginLeft = 40;

    const root = d3.hierarchy(data);
    const dx = 10;
    const dy = (width - marginRight - marginLeft) / (1 + root.height);

    const tree = d3.tree().nodeSize([dx, dy]);
    const diagonal = d3.linkHorizontal().x(d => d.y).y(d => d.x);

    const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", dx)
        .attr("viewBox", [-marginLeft, -marginTop, width, dx])
        .attr("style", "max-width: 100%; height: auto; font: 10px sans-serif; user-select: none;");

    const gLink = svg.append("g")
        .attr("fill", "none")
        .attr("stroke", "#555")
        .attr("stroke-opacity", 0.4)
        .attr("stroke-width", 1.5);

    const gNode = svg.append("g")
        .attr("cursor", "pointer")
        .attr("pointer-events", "all");

    function update(event, source) {
        const duration = event?.altKey ? 2500 : 250;
        const nodes = root.descendants().reverse();
        const links = root.links();

        tree(root);

        let left = root;
        let right = root;
        root.eachBefore(node => {
            if (node.x < left.x) left = node;
            if (node.x > right.x) right = node;
        });

        const height = right.x - left.x + marginTop + marginBottom;

        const transition = svg.transition()
            .duration(duration)
            .attr("height", height)
            .attr("viewBox", [-marginLeft, left.x - marginTop, width, height])
            .tween("resize", window.ResizeObserver ? null : () => () => svg.dispatch("toggle"));

        const node = gNode.selectAll("g")
            .data(nodes, d => d.id);

        const nodeEnter = node.enter().append("g")
            .attr("transform", d => `translate(${source.y0},${source.x0})`)
            .attr("fill-opacity", 0)
            .attr("stroke-opacity", 0)
            .on("click", (event, d) => {
                d.children = d.children ? null : d._children;
                update(event, d);
            });

        nodeEnter.append("circle")
            .attr("r", 2.5)
            .attr("fill", d => d._children ? "#667eea" : "#999")
            .attr("stroke-width", 10);

        nodeEnter.append("text")
            .attr("dy", "0.31em")
            .attr("x", d => d._children ? -6 : 6)
            .attr("text-anchor", d => d._children ? "end" : "start")
            .text(d => d.data.name)
            .attr("stroke-linejoin", "round")
            .attr("stroke-width", 3)
            .attr("stroke", "white")
            .attr("paint-order", "stroke");

        const nodeUpdate = node.merge(nodeEnter).transition(transition)
            .attr("transform", d => `translate(${d.y},${d.x})`)
            .attr("fill-opacity", 1)
            .attr("stroke-opacity", 1);

        const nodeExit = node.exit().transition(transition).remove()
            .attr("transform", d => `translate(${source.y},${source.x})`)
            .attr("fill-opacity", 0)
            .attr("stroke-opacity", 0);

        const link = gLink.selectAll("path")
            .data(links, d => d.target.id);

        const linkEnter = link.enter().append("path")
            .attr("d", d => {
                const o = {x: source.x0, y: source.y0};
                return diagonal({source: o, target: o});
            });

        link.merge(linkEnter).transition(transition)
            .attr("d", diagonal);

        link.exit().transition(transition).remove()
            .attr("d", d => {
                const o = {x: source.x, y: source.y};
                return diagonal({source: o, target: o});
            });

        root.eachBefore(d => {
            d.x0 = d.x;
            d.y0 = d.y;
        });
    }

    root.x0 = dy / 2;
    root.y0 = 0;
    root.descendants().forEach((d, i) => {
        d.id = i;
        d._children = d.children;
        if (d.depth && d.data.name.length !== 7) d.children = null;
    });

    update(null, root);

    return svg.node();
}