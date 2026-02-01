import React from 'react';
import { TimelineItem } from './types';
import { 
  BarChart, 
  Activity, 
  Database, 
  Search, 
  Cpu, 
  TrendingUp, 
  ShieldCheck, 
  Globe, 
  Award, 
  Target 
} from 'lucide-react';

export const TIMELINE_DATA: TimelineItem[] = [
  {
    date: '2025.07',
    title: '实习开始',
    description: '熟悉业务流程，适应互联网工作环境。',
  },
  {
    date: '2025.07 - 2025.09',
    title: '实习阶段',
    description: '参与核心项目，完成基础能力与业务认知搭建。',
  },
  {
    date: '2025.09.20',
    title: '正式入职',
    description: '完成身份转变，开启职业生涯新篇章。',
  },
  {
    date: '2025.10 - 2025.12',
    title: '独立承担',
    description: '逐步承担更独立的工作内容，明确长期发展方向。',
  },
  {
    date: '2026.02 - 至今',
    title: '项目负责人',
    description: '负责易鑫投流数据、MCP维护及AI产品调研。',
  },
];

export const SKILLS = [
  { name: 'Norma', icon: <Database className="w-6 h-6" />, level: 90 },
  { name: 'SQL / Hive / Presto', icon: <Search className="w-6 h-6" />, level: 85 },
  { name: 'Excel', icon: <BarChart className="w-6 h-6" />, level: 95 },
  { name: 'AI Tools (DeepSeek/Doubao)', icon: <Cpu className="w-6 h-6" />, level: 80 },
];

export const FUTURE_GOALS = [
  { title: '思维转变', desc: '从应届生心态转向职业化思维，培养 leader 意识' },
  { title: '业务深化', desc: '不局限于数据分析，深化业务与产品管理理解' },
  { title: '技术拓展', desc: '掌握 AI/Agent 工具，探索 Python/ML 技术' },
  { title: '行业洞察', desc: '加深对易车业务及汽车行业生态理解' },
  { title: '成果沉淀', desc: '产出可量化、可复用的成果' },
];
