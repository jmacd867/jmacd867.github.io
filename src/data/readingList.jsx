export const papersData = [
  {
    id: 'prefix-generation',
    title: 'Prefix-Tuning: Optimizing Continuous Prompts for Generation',
    authors: 'Xiang Lisa Li, Percy Liang',
    dateRead: 'Spring 2026',
    url: 'https://arxiv.org/abs/2101.00190',
    tags: ['CS', 'Computation and Language'],
    notes: '',
  },
  {
    id: 'attention-is-all-you-need',
    title: 'Attention Is All You Need',
    authors: 'Vaswani et al.',
    dateRead: 'Fall 2025',
    url: 'https://arxiv.org/abs/1706.03762',
    tags: ['NLP', 'Transformers', 'Deep Learning'],
    notes:
      'The paper that introduced the Transformer architecture, replacing recurrence with self-attention. Essential reading for understanding modern LLMs.',
  },
  {
    id: 'llm-agents-survey',
    title: 'A Survey on Large Language Model based Autonomous Agents',
    authors: 'Wang et al.',
    dateRead: 'February 2026',
    url: 'https://arxiv.org/abs/2308.11432',
    tags: ['AI Agents', 'LLMs', 'Survey'],
    notes:
      'Comprehensive overview of how LLMs are being used as the backbone for autonomous agents — planning, memory, tool use, and multi-agent systems.',
  },
  {
    id: 'towards-monosemanticity',
    title:
      'Towards Monosemanticity: Decomposing Language Models With Dictionary Learning',
    authors: 'Bricken, Templeton et al., Anthropic',
    dateRead: 'Spring 2026',
    url: 'https://www.anthropic.com/research/towards-monosemanticity-decomposing-language-models-with-dictionary-learning',
    tags: [
      'Mechanistic Interpretability',
      'Dictionary Learning',
      'Language Models',
    ],
    notes: '',
  },
  {
    id: 'ai-assistance-coding-skills',
    title: 'How AI Assistance Impacts the Formation of Coding Skills',
    authors: 'Judy Hanwen Shen, Alex Tamkin',
    dateRead: 'Spring 2026',
    url: 'https://www.anthropic.com/research/AI-assistance-coding-skills',
    tags: ['AI', 'Coding', 'Education'],
    notes: '',
  },
  {
    id: 'agents-md-impact',
    title:
      'On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents',
    authors: 'Lulla, Mohsenimofidi, Galster, Zhang, Baltes, Treude',
    dateRead: 'Spring 2026',
    url: 'https://arxiv.org/abs/2601.20404',
    tags: ['AI Agents', 'Software Engineering', 'Coding'],
    notes: '',
  },
  {
    id: 'meta-context-engineering',
    title: 'Meta Context Engineering via Agentic Skill Evolution',
    authors: 'Haoran Ye, Xuning He, Vincent Arak, Haonan Dong, Guojie Song',
    dateRead: 'March 2026',
    url: 'https://arxiv.org/abs/2601.21557',
    tags: ['AI Agents', 'Context Engineering', 'Meta-Learning'],
    notes:
      'Bi-level framework for context optimization where a meta-level agent refines engineering skills through deliberative search. Demonstrates 5.6-53.8% improvement over state-of-the-art agentic CE methods.',
  },
  {
    id: 'llmlingua',
    title:
      'LLMLingua: Compressing Prompts for Accelerated Inference of Large Language Models',
    authors: 'Huiqiang Jiang, Qianhui Wu, Chin-Yew Lin, Yuqing Yang, Lili Qiu',
    dateRead: 'March 2026',
    url: 'https://arxiv.org/abs/2310.05736',
    tags: ['LLMs', 'Prompt Compression', 'Inference Optimization'],
    notes:
      'Coarse-to-fine prompt compression method achieving up to 20x compression with minimal performance loss. Uses budget controller to maintain semantic integrity under high compression ratios.',
  },
  {
    id: 'gist-tokens',
    title: 'Learning to Compress Prompts with Gist Tokens',
    authors: 'Jesse Mu, Xiang Lisa Li, Noah Goodman',
    dateRead: 'March 2026',
    url: 'https://arxiv.org/abs/2304.08467',
    tags: ['LLMs', 'Prompt Compression', 'NeurIPS 2023'],
    notes: '',
  },
  {
    id: 'path-autonomous-intelligence',
    title: 'A Path Towards Autonomous Machine Intelligence',
    authors: 'Yann LeCun',
    dateRead: 'March 2026',
    url: 'https://openreview.net/forum?id=BZ5a1r-kVsf',
    tags: ['AI', 'Autonomous Agents', 'World Models', 'Self-Supervised Learning'],
    notes: '',
  },
  {
    id: 'local-global-attention',
    title: 'Local-Global Attention: An Adaptive Mechanism for Multi-Scale Feature Integration',
    authors: 'Yifan Shao',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/abs/2411.09604',
    tags: ['Attention', 'Object Detection', 'Computer Vision'],
    notes: '',
  },
  {
    id: 'mamba',
    title: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
    authors: 'Albert Gu, Tri Dao',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/abs/2312.00752',
    tags: ['Sequence Modeling', 'State Space Models', 'LLMs'],
    notes: '',
  },
  {
    id: 'multi-query-attention',
    title: 'Fast Transformer Decoding: One Write-Head is All You Need',
    authors: 'Noam Shazeer',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/abs/1911.02150',
    tags: ['Transformers', 'Inference', 'Attention'],
    notes: '',
  },
  {
    id: 'deepseek-v3-2',
    title: 'DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models',
    authors: 'DeepSeek-AI',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/abs/2512.02556',
    tags: ['LLMs', 'Open Source', 'Reasoning'],
    notes: '',
  },
  {
    id: 'glm-52',
    title: 'GLM-5.2: Built for Long-Horizon Tasks',
    authors: 'Z.AI',
    dateRead: 'June 2026',
    url: 'https://huggingface.co/blog/zai-org/glm-52-blog',
    tags: ['LLMs', 'Open Source', 'Long Context'],
    notes: '',
  },
  {
    id: 'pipeline-parallel-speculative-decoding',
    title: 'Pipeline Parallelism is All You Need for Optimized Early-Exit Based Self-Speculative Decoding',
    authors: 'Ruanjun Li, Ziheng Liu, Yuanming Shi, Jiawei Shao, Chi Zhang, Xuelong Li',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/abs/2509.19368',
    tags: ['LLMs', 'Inference Optimization', 'Speculative Decoding'],
    notes: '',
  },
  {
    id: 'tpla',
    title: 'TPLA: Tensor Parallel Latent Attention for Efficient Disaggregated Prefill & Decode Inference',
    authors: 'Xiaojuan Tang, Fanxu Meng, Pingzhi Tang, Yuxuan Wang, Di Yin, Xing Sun, Muhan Zhang',
    dateRead: 'June 2026',
    url: 'https://arxiv.org/html/2508.15881v1',
    tags: ['LLMs', 'Inference Optimization', 'Distributed Systems', 'Attention'],
    notes: '',
  },
  {
    id: 'mai-thinking-1',
    title: 'MAI-Thinking-1: Building a Hill-Climbing Machine',
    authors: 'The Microsoft AI Team',
    dateRead: 'June 2026',
    url: 'https://microsoft.ai/pdf/mai-thinking-1.pdf',
    tags: ['LLMs', 'Reasoning', 'Reinforcement Learning', 'MoE'],
    notes: '',
  },
  {
    id: 'nemotron-3-ultra',
    title: 'Nemotron 3 Ultra: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning',
    authors: 'NVIDIA',
    dateRead: 'June 2026',
    url: 'https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3-Ultra-Technical-Report.pdf',
    tags: ['LLMs', 'MoE', 'Inference Optimization', 'Agentic', 'Open Source'],
    notes: '',
  },
  {
    id: 'agent-r1',
    title: 'Agent-R1: A Unified and Modular Framework for Agentic Reinforcement Learning',
    authors: 'Mingyue Cheng, Shuo Yu, Daoyu Wang, Qingchuan Li, Xiaoyu Tao, Jie Ouyang, Yucong Luo, Yitong Zhou, Qi Liu, Enhong Chen',
    dateRead: 'July 2026',
    url: 'https://arxiv.org/abs/2511.14460',
    tags: ['AI Agents', 'Reinforcement Learning', 'LLMs'],
    notes: '',
  },
  {
    id: 'generalized-advantage-estimation',
    title: 'High-Dimensional Continuous Control Using Generalized Advantage Estimation',
    authors: 'John Schulman, Philipp Moritz, Sergey Levine, Michael Jordan, Pieter Abbeel',
    dateRead: 'July 2026',
    url: 'https://arxiv.org/abs/1506.02438',
    tags: ['Reinforcement Learning', 'Policy Gradient', 'Advantage Estimation'],
    notes: '',
  },
  {
    id: 'fg2-gdn',
    title: 'FG²-GDN: Enhancing Long-Context Gated Delta Networks with Doubly Fine-Grained Control',
    authors: 'Pingwei Sun, Yuxuan Hu, Jianchao Tan, Xue Wang, Jiaqi Zhang, Yifan Lu, Yerui Sun, Yuchen Xie, Xunliang Cai',
    dateRead: 'August 2026',
    url: 'https://arxiv.org/abs/2604.19021',
    tags: ['Linear Attention', 'Gated DeltaNet', 'Long Context'],
    notes: '',
  },
  {
    id: 'poly-encoders',
    title: 'Poly-encoders: Transformer Architectures and Pre-training Strategies for Fast and Accurate Multi-sentence Scoring',
    authors: 'Samuel Humeau, Kurt Shuster, Marie-Anne Lachaux, Jason Weston',
    dateRead: 'December 2026',
    url: 'https://arxiv.org/abs/1905.01969',
    tags: ['Retrieval', 'Bi-encoders', 'ICLR 2020'],
    notes: '',
  },
  {
    id: 'dense-passage-retrieval',
    title: 'Dense Passage Retrieval for Open-Domain Question Answering',
    authors: 'Vladimir Karpukhin, Barlas Oğuz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, Wen-tau Yih',
    dateRead: 'December 2026',
    url: 'https://arxiv.org/abs/2004.04906',
    tags: ['Retrieval', 'Bi-encoders', 'EMNLP 2020'],
    notes: '',
  },
  {
    id: 'sentence-bert',
    title: 'Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks',
    authors: 'Nils Reimers, Iryna Gurevych',
    dateRead: 'December 2026',
    url: 'https://arxiv.org/abs/1908.10084',
    tags: ['Embeddings', 'Bi-encoders', 'NLP'],
    notes: '',
  },
  {
    id: 'faiss-gpu-similarity-search',
    title: 'Billion-scale similarity search with GPUs',
    authors: 'Jeff Johnson, Matthijs Douze, Hervé Jégou',
    dateRead: 'December 2026',
    url: 'https://arxiv.org/abs/1702.08734',
    tags: ['Retrieval', 'Vector Search', 'Systems'],
    notes: '',
  },
  {
    id: 'steervit',
    title: 'Steerable Visual Representations',
    authors: 'Jona Ruthardt, Manu Gaur, Deva Ramanan, Makarand Tapaswi, Yuki M. Asano',
    dateRead: 'December 2026',
    url: 'https://arxiv.org/abs/2604.02327',
    tags: ['Computer Vision', 'Vision Transformers', 'Multimodal'],
    notes: '',
  },
]

const SEMESTER_MONTH = { Spring: 2, Summer: 6, Fall: 9 }
const MONTH_INDEX = {
  January: 1,
  February: 2,
  March: 3,
  April: 4,
  May: 5,
  June: 6,
  July: 7,
  August: 8,
  September: 9,
  October: 10,
  November: 11,
  December: 12,
}

// Returns a sortable number (year * 100 + month) from strings like "Spring 2026" or "February 2026"
export const parseDateRead = (dateStr) => {
  const [term, yearStr] = dateStr.split(' ')
  const year = parseInt(yearStr) || 0
  const month = SEMESTER_MONTH[term] ?? MONTH_INDEX[term] ?? 0
  return year * 100 + month
}

export const getPapersByTag = (tag) => {
  return papersData.filter((p) => p.tags.includes(tag))
}

export const getAllTags = () => {
  const allTags = papersData.flatMap((p) => p.tags)
  return [...new Set(allTags)]
}
