import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Target, 
  BarChart2, 
  ShieldAlert, 
  Cpu, 
  Award, 
  TrendingUp, 
  Users,
  Eye,
  Database,
  Globe,
  Search,
  ChevronRight,
  Zap,
  Code,
  CheckCircle,
  Radio,
  Server,
  Brain,
  Activity,
  Layers,
  ArrowUpRight,
  FileSpreadsheet
} from 'lucide-react';

import SharkBackground from './components/SharkBackground';
import Navigation from './components/Navigation';
import SharkMascot from './components/SharkMascot';
import { TIMELINE_DATA, SKILLS, FUTURE_GOALS } from './constants';

// References to the local PNG images provided by the user
const SHARK_IMGS = [
  "./shark_1.png", // Standing
  "./shark_2.png", // Walking
  "./shark_3.png", // Floating
  "./shark_4.png", // Action
  "./shark_5.png", // Flying
  "./shark_6.png", // Idle
  "./shark_7.png"  // Happy
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Cover
    {
      id: 1,
      render: () => (
        <div className="flex flex-col items-center justify-center h-full text-center relative z-10 px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
            <motion.div
               initial={{ y: -50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.3 }}
               className="relative"
            >
               <SharkMascot scale={2.8} variant="float" src={SHARK_IMGS[0]} />
            </motion.div>
          </div>
          
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display text-7xl md:text-[9rem] font-bold text-white mb-8 tracking-tighter leading-none"
          >
            实习与工作<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">总结</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-12 text-left bg-black/40 p-10 rounded-[2rem] border border-white/10 backdrop-blur-md"
          >
             <div className="border-l-4 border-blue-500 pl-6">
                <p className="text-gray-400 text-xl font-display uppercase tracking-widest mb-1">汇报人</p>
                <p className="text-5xl font-bold text-white">李婷慧</p>
             </div>
             <div className="border-l-4 border-blue-500 pl-6">
                <p className="text-gray-400 text-xl font-display uppercase tracking-widest mb-1">部门</p>
                <p className="text-5xl font-bold text-white">共享技术部</p>
             </div>
             <div className="border-l-4 border-red-500 pl-6">
                <p className="text-red-300 text-xl font-display uppercase tracking-widest mb-1">时间</p>
                <p className="text-5xl font-bold text-white">2025.07 - NOW</p>
             </div>
          </motion.div>
        </div>
      )
    },
    // Slide 2: Timeline
    {
      id: 2,
      render: () => (
        <div className="h-full flex flex-col justify-center px-8 md:px-24 relative">
          <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-80 pointer-events-none">
             <SharkMascot scale={3} variant="swim" src={SHARK_IMGS[1]} />
          </div>

          <h2 className="text-8xl font-display font-black text-white mb-20">
            TIME<span className="text-blue-500">LINE</span>
          </h2>
          
          <div className="relative border-l-4 border-blue-900/50 ml-6 space-y-16">
            {TIMELINE_DATA.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.15 }}
                className="relative pl-16"
              >
                <div className="absolute -left-[18px] top-3 w-8 h-8 rounded-full bg-black border-4 border-blue-500 shadow-[0_0_20px_#0ea5e9] z-10" />
                
                <div className="flex flex-col xl:flex-row xl:items-baseline gap-6 relative z-20">
                  <span className="text-red-400 font-display font-bold text-4xl tracking-wider min-w-[200px]">{item.date}</span>
                  <div>
                    <h3 className="text-5xl text-white font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-400 text-2xl font-light leading-relaxed max-w-4xl">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },
    // Slide 3: Internship Phase
    {
      id: 3,
      render: () => (
        <div className="h-full flex flex-col justify-center px-12">
          <div className="flex items-end justify-between mb-20 border-b border-gray-800 pb-8">
             <div>
                <h2 className="text-7xl font-display font-bold text-white mb-4">实习阶段</h2>
                <span className="text-blue-400 text-3xl font-mono">PHASE 1: FOUNDATION BUILDING</span>
             </div>
             <SharkMascot scale={1.2} variant="hover" src={SHARK_IMGS[2]} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
             {[
               { icon: <Target className="w-32 h-32 text-red-500" />, title: "产品体系", desc: "掌握全链路业务闭环" },
               { icon: <Users className="w-32 h-32 text-blue-500" />, title: "团队协作", desc: "打通需求到落地协作流" },
               { icon: <Cpu className="w-32 h-32 text-purple-500" />, title: "AI 认知", desc: "探索技术业务融合价值" }
             ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.2 }}
                  className="bg-slate-900/40 p-12 rounded-[2.5rem] border border-white/5 hover:border-blue-500 hover:bg-slate-900/80 transition-all duration-500 group"
                >
                   <div className="mb-10 flex justify-center group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                     {item.icon}
                   </div>
                   <h3 className="text-5xl font-bold text-white mb-6 text-center">{item.title}</h3>
                   <p className="text-gray-400 text-2xl text-center">{item.desc}</p>
                </motion.div>
             ))}
          </div>
        </div>
      )
    },
    // Slide 4: Yi Jian Dian (Optimized for space and size)
    {
      id: 4,
      render: () => (
        <div className="h-full flex flex-col justify-center px-8 md:px-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-7xl md:text-8xl font-display font-bold text-white tracking-tight">
               易间店 <span className="text-blue-500 text-4xl align-middle ml-4 font-mono tracking-widest">PROJECT YI JIAN DIAN</span>
            </h2>
          </div>

          <div className="flex flex-col xl:flex-row gap-8 h-[65vh]">
            <div className="flex-1 flex flex-col justify-between gap-4">
               {[
                 { title: '审核与抽检', text: '标注样本审核，交付质量 100% 把控', color: 'red' },
                 { title: '效率看板', text: '实时监控提交量、完成率、趋势', color: 'blue' },
                 { title: '工具体系化', text: 'Norma + SQL + Excel 标准化工作流', color: 'purple' }
               ].map((t, i) => (
                 <motion.div 
                   key={i}
                   className={`bg-slate-900/70 p-8 rounded-[2rem] border-l-[16px] border-${t.color}-500 flex flex-col justify-center flex-1 shadow-lg backdrop-blur-md`}
                   initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.2 }}
                 >
                    <h3 className="text-5xl font-bold text-white mb-2">{t.title}</h3>
                    <p className="text-gray-300 text-3xl font-light">{t.text}</p>
                 </motion.div>
               ))}
            </div>
            
            <div className="flex-1 bg-gradient-to-br from-black/80 to-slate-900/80 rounded-[3rem] border-[3px] border-blue-500/30 p-8 relative flex flex-col items-center justify-center overflow-hidden">
               <div className="absolute top-10 left-10 flex items-center gap-4">
                 <div className="w-6 h-6 bg-green-500 rounded-full animate-pulse shadow-[0_0_20px_#22c55e]" />
                 <span className="text-blue-400 font-mono text-2xl tracking-widest">DASHBOARD_LIVE</span>
               </div>
               <SharkMascot scale={2.5} variant="float" src={SHARK_IMGS[3]} />
               <div className="absolute bottom-12 w-full px-12">
                 <div className="flex justify-between text-4xl text-gray-300 mb-4 font-display font-bold">
                   <span>EFFICIENCY</span>
                   <span className="text-green-400">98.5%</span>
                 </div>
                 <div className="w-full bg-gray-800 h-6 rounded-full overflow-hidden border border-white/10">
                   <div className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-green-400 w-[98.5%] shadow-[0_0_30px_#22d3ee]" />
                 </div>
               </div>
            </div>
          </div>
        </div>
      )
    },
    // Slide 5: Special Ops (Optimized for space and size)
    {
      id: 5,
      render: () => (
        <div className="h-full flex flex-col justify-center px-8 md:px-12">
          <div className="flex items-end justify-between mb-12">
             <h2 className="text-7xl md:text-8xl font-display font-bold text-white text-center">
               专项支持 <span className="text-red-500">SPECIAL OPS</span>
             </h2>
             <div className="hidden xl:block -mb-8 mr-12 opacity-80">
                <SharkMascot scale={1.5} variant="swim" src={SHARK_IMGS[4]} />
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[60vh]">
            <motion.div 
               className="bg-slate-900/70 p-10 rounded-[3rem] border-t-[16px] border-red-500 relative overflow-hidden flex flex-col justify-center shadow-lg backdrop-blur-md"
               initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            >
              <div className="absolute right-8 top-8 opacity-10"><ShieldAlert size={180} /></div>
              <h3 className="text-6xl font-bold text-white mb-8">新媒体专项</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-5 text-3xl text-gray-200">
                  <CheckCircle className="text-red-500 shrink-0 mt-1 w-10 h-10" />
                  验证数据库与社媒数据闭环
                </li>
                <li className="flex items-start gap-5 text-3xl text-gray-200">
                  <CheckCircle className="text-red-500 shrink-0 mt-1 w-10 h-10" />
                  追踪异常数据与程序缺陷
                </li>
              </ul>
            </motion.div>

            <motion.div 
               className="bg-slate-900/70 p-10 rounded-[3rem] border-t-[16px] border-blue-500 relative overflow-hidden flex flex-col justify-center shadow-lg backdrop-blur-md"
               initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            >
              <div className="absolute right-8 top-8 opacity-10"><Database size={180} /></div>
              <h3 className="text-6xl font-bold text-white mb-8">支持性工作</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-5 text-3xl text-gray-200">
                  <ChevronRight className="text-blue-500 shrink-0 mt-1 w-10 h-10" />
                  发布通天晓月报，信息同步
                </li>
                <li className="flex items-start gap-5 text-3xl text-gray-200">
                  <ChevronRight className="text-blue-500 shrink-0 mt-1 w-10 h-10" />
                  SQL 临时提数与业务分析
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      )
    },
    // Slide 6: Skills
    {
      id: 6,
      render: () => {
        const detailedSkills = [
          {
            category: "数据工具 & 处理",
            icon: <FileSpreadsheet className="text-cyan-400" size={40} />,
            items: [
              "Norma / 数询 / 数语 / 蓝图智慧 (独立分析)",
              "Excel 透视表 / 函数应用 / 数据格式化",
              "高效数据清洗与可视化"
            ]
          },
          {
            category: "SQL 深度应用",
            icon: <Code className="text-blue-400" size={40} />,
            items: [
              "CTE (Common Table Expressions) 简化嵌套",
              "Union / Union All 跨源整合",
              "Hive & Presto 查询逻辑 (Badcase 分析)"
            ]
          },
          {
            category: "AI 技术融合",
            icon: <Cpu className="text-purple-400" size={40} />,
            items: [
              "DeepSeek / 豆包 工具应用",
              "产品质检自动化流程搭建",
              "AI + 现有工作流深度融合"
            ]
          },
          {
            category: "业务与软技能",
            icon: <Users className="text-green-400" size={40} />,
            items: [
              "产品测试: 准确率 / 一致性率 / 召回率",
              "专业表达: 文档自查 / 减少错误",
              "跨部门沟通协作能力"
            ]
          }
        ];

        return (
          <div className="h-full flex flex-col justify-center px-12 relative">
             <div className="absolute top-24 right-24 hidden 2xl:block pointer-events-none opacity-80">
                 <SharkMascot scale={2.5} variant="float" src={SHARK_IMGS[5]} />
             </div>

            <div className="mb-12 z-10 text-center md:text-left">
              <h2 className="text-7xl font-display font-bold text-white mb-4">
                 技能升级 <span className="text-blue-500">LEVEL UP</span>
              </h2>
              <p className="text-2xl text-gray-400 max-w-3xl">
                从工具掌握到业务认知，全方位构建数据产品核心竞争力
              </p>
            </div>
  
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 z-10 max-w-[1500px]">
              {detailedSkills.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  className="bg-slate-900/60 p-10 rounded-[2.5rem] border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 group backdrop-blur-md relative overflow-hidden"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.15 }}
                >
                   {/* Subtle background glow */}
                   <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />

                   <div className="flex items-center gap-6 mb-8">
                     <div className="p-5 bg-black/40 rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-300">
                       {skill.icon}
                     </div>
                     <h3 className="text-4xl font-bold text-white tracking-tight">{skill.category}</h3>
                   </div>
                   
                   <div className="space-y-5 pl-4 border-l-4 border-gray-800 group-hover:border-blue-500 transition-colors duration-300">
                      {skill.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-4">
                           <div className="w-2.5 h-2.5 rounded-full bg-blue-400 mt-2 shrink-0 shadow-[0_0_8px_#3b82f6]" />
                           <span className="text-2xl text-gray-300 group-hover:text-white transition-colors leading-relaxed">{item}</span>
                        </div>
                      ))}
                   </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }
    },
    // Slide 7: Core Missions (Consolidated & Redesigned)
    {
      id: 7,
      render: () => (
        <div className="h-full flex flex-col px-6 md:px-12 relative overflow-hidden justify-center">
           {/* Header */}
           <div className="flex justify-between items-end mb-6 relative z-20">
              <div>
                <h2 className="text-6xl md:text-8xl font-display font-black text-white">
                   核心业务 <span className="text-red-600">MISSION CONTROL</span>
                </h2>
                <div className="flex items-center gap-4 mt-2">
                   <div className="h-2 w-32 bg-blue-500" />
                   <p className="text-2xl text-blue-400 font-mono tracking-widest uppercase">
                     Current Projects Overview
                   </p>
                </div>
              </div>
              <div className="hidden xl:block -mb-12 z-30">
                 <SharkMascot scale={2.2} variant="pose" src={SHARK_IMGS[6]} />
              </div>
           </div>

           {/* 3-Panel Dashboard - Reduced gap, increased text size */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[70vh] relative z-10">
              
              {/* Panel 1: Yi Xin Traffic */}
              <motion.div 
                 className="bg-slate-900/70 border-t-[12px] border-blue-500 rounded-[2rem] p-5 flex flex-col relative overflow-hidden backdrop-blur-md shadow-lg"
                 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
              >
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-5xl font-bold text-white mb-1 tracking-tight">易鑫投流</h3>
                      <span className="text-blue-400 font-mono text-base font-bold tracking-wider">TRAFFIC OPTIMIZATION</span>
                    </div>
                    <div className="p-3 bg-blue-500/20 rounded-2xl"><TrendingUp className="text-blue-400 w-10 h-10" /></div>
                 </div>
                 
                 <div className="flex-1 flex flex-col justify-between">
                    <ul className="space-y-3">
                       <li className="bg-black/50 p-5 rounded-2xl border border-white/5">
                          <div className="text-gray-400 text-base font-bold mb-1 uppercase tracking-wide">Monitoring</div>
                          <div className="text-white text-3xl font-bold">跟踪播放量 / 互动量</div>
                       </li>
                       <li className="bg-black/50 p-5 rounded-2xl border border-white/5">
                          <div className="text-gray-400 text-base font-bold mb-1 uppercase tracking-wide">Strategy</div>
                          <div className="text-white text-3xl font-bold">数据驱动内容优化</div>
                       </li>
                    </ul>
                    <div className="mt-2 border-2 border-blue-500/40 bg-blue-500/10 p-5 rounded-2xl">
                       <div className="flex items-center gap-3 text-blue-300 font-bold mb-1 text-xl"><Target size={24}/> PRIMARY GOAL</div>
                       <div className="text-4xl text-white font-display font-bold">提升线索转化率</div>
                    </div>
                 </div>
              </motion.div>

              {/* Panel 2: MCP System */}
              <motion.div 
                 className="bg-slate-900/70 border-t-[12px] border-red-500 rounded-[2rem] p-5 flex flex-col relative overflow-hidden backdrop-blur-md shadow-lg"
                 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
              >
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-5xl font-bold text-white mb-1 tracking-tight">MCP 维护</h3>
                      <span className="text-red-400 font-mono text-base font-bold tracking-wider">SYSTEM STABILITY</span>
                    </div>
                    <div className="p-3 bg-red-500/20 rounded-2xl"><Server className="text-red-400 w-10 h-10" /></div>
                 </div>
                 
                 <div className="flex-1 flex flex-col justify-between">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                       <div className="bg-black/50 p-4 rounded-2xl text-center border border-white/5">
                          <div className="text-gray-400 text-sm font-bold uppercase">Peak Calls</div>
                          <div className="text-red-400 text-3xl font-bold font-display">600K+</div>
                       </div>
                       <div className="bg-black/50 p-4 rounded-2xl text-center border border-white/5">
                          <div className="text-gray-400 text-sm font-bold uppercase">Status</div>
                          <div className="text-green-400 text-3xl font-bold font-display">STABLE</div>
                       </div>
                    </div>
                    <ul className="space-y-2 mb-3">
                       <li className="flex items-center gap-3 text-gray-100 text-2xl font-medium">
                          <ArrowUpRight className="text-red-500 shrink-0" size={28} /> 梳理调用数据
                       </li>
                       <li className="flex items-center gap-3 text-gray-100 text-2xl font-medium">
                          <ArrowUpRight className="text-red-500 shrink-0" size={28} /> 自动化邮件推送
                       </li>
                    </ul>
                    <div className="mt-auto border-2 border-red-500/40 bg-red-500/10 p-5 rounded-2xl">
                       <div className="flex items-center gap-3 text-red-300 font-bold mb-1 text-xl"><Layers size={24}/> DEEP DIVE</div>
                       <div className="text-3xl text-white font-bold">AI 项目部署逻辑</div>
                    </div>
                 </div>
              </motion.div>

              {/* Panel 3: Overseas AI */}
              <motion.div 
                 className="bg-slate-900/70 border-t-[12px] border-cyan-500 rounded-[2rem] p-5 flex flex-col relative overflow-hidden backdrop-blur-md shadow-lg"
                 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              >
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-5xl font-bold text-white mb-1 tracking-tight">海外 AI</h3>
                      <span className="text-cyan-400 font-mono text-base font-bold tracking-wider">GLOBAL RESEARCH</span>
                    </div>
                    <div className="p-3 bg-cyan-500/20 rounded-2xl"><Globe className="text-cyan-400 w-10 h-10" /></div>
                 </div>
                 
                 <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                       <div className="bg-black/50 p-5 rounded-2xl border-l-4 border-green-500 border-t border-r border-b border-white/5">
                          <div className="text-green-400 text-sm font-bold mb-1 uppercase">Completed</div>
                          <div className="text-white text-2xl font-bold leading-tight">TikTok Ads / Salesforce / Bricks</div>
                       </div>
                       <div className="bg-black/50 p-5 rounded-2xl border-l-4 border-yellow-500 border-t border-r border-b border-white/5">
                          <div className="text-yellow-400 text-sm font-bold mb-1 uppercase">In Progress</div>
                          <div className="text-white text-2xl font-bold leading-tight">Palantir / AI Insights Tool</div>
                       </div>
                    </div>
                    <div className="mt-4 border-2 border-cyan-500/40 bg-cyan-500/10 p-5 rounded-2xl">
                       <div className="flex items-center gap-3 text-cyan-300 font-bold mb-1 text-xl"><Brain size={24}/> FUTURE FOCUS</div>
                       <div className="text-3xl text-white font-bold">自动化洞察与分析</div>
                    </div>
                 </div>
              </motion.div>

           </div>
        </div>
      )
    },
    // Slide 8: Achievements (Renumbered)
    {
      id: 8,
      render: () => (
        <div className="h-full flex flex-col justify-center px-12">
           <h2 className="text-8xl font-display font-bold text-white mb-24 text-center">
             荣誉与成果 <span className="text-yellow-500">AWARDS</span>
           </h2>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1400px] mx-auto w-full">
              {[
                { id: "01", title: "自动化突破", desc: "效率提升 100% (MCP Push)" },
                { id: "02", title: "公开分享", desc: "首次全中文部门内部分享" },
                { id: "03", title: "社会责任", desc: "获得公益融裕证书" },
                { id: "04", title: "比赛荣誉", desc: "AI 视频梦工厂优秀奖" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  className="bg-slate-900/60 p-12 rounded-[2rem] border-l-[16px] border-blue-500 flex items-center gap-8"
                  whileHover={{ x: 10, backgroundColor: 'rgba(15, 23, 42, 0.8)' }}
                >
                   <div className="text-7xl font-display font-bold text-blue-500/50">#{item.id}</div>
                   <div>
                      <h3 className="text-4xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-2xl">{item.desc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      )
    },
    // Slide 9: Future (Renumbered)
    {
      id: 9,
      render: () => (
        <div className="h-full flex flex-col justify-center px-12 md:px-32">
           <div className="flex justify-between items-center mb-20">
             <h2 className="text-8xl font-display font-bold text-white">
               ROAD<span className="text-red-500">MAP</span>
             </h2>
             <SharkMascot scale={1.8} variant="swim" src={SHARK_IMGS[0]} />
           </div>

           <div className="space-y-10 pl-12 border-l-8 border-gray-800">
              {FUTURE_GOALS.map((goal, idx) => (
                <motion.div 
                  key={idx}
                  className="relative pl-12"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.15 }}
                >
                   <div className="absolute -left-[3.2rem] top-2 w-16 h-16 rounded-full bg-slate-900 border-4 border-blue-500 flex items-center justify-center text-white font-bold text-2xl z-10">
                     {idx + 1}
                   </div>
                   <h3 className="text-blue-400 font-bold text-4xl mb-2">{goal.title}</h3>
                   <p className="text-white text-3xl font-light">{goal.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
      )
    },
    // Slide 10: Thanks (Renumbered)
    {
      id: 10,
      render: () => (
        <div className="h-full flex flex-col items-center justify-center text-center px-4">
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ type: 'spring', stiffness: 50 }}
             className="mb-20 relative"
           >
              <div className="absolute -top-64 left-1/2 -translate-x-1/2">
                 <SharkMascot scale={3.5} variant="pose" src={SHARK_IMGS[1]} />
              </div>
              <h1 className="text-[12rem] leading-none font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-200 to-blue-500">
                THANKS
              </h1>
           </motion.div>

           <div className="bg-black/40 backdrop-blur-lg p-16 rounded-[3rem] border border-white/10 max-w-5xl mx-auto">
              <p className="text-white leading-loose text-4xl font-light">
                特别感谢 <span className="text-blue-400 font-bold">腾易科技</span><br/>
                感谢导师 <span className="text-red-400 font-bold">牟秋燕</span> 指导<br/>
                以及所有给予帮助的同事
              </p>
           </div>
        </div>
      )
    }
  ];

  const handleNext = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  }

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <div className="w-full h-screen relative bg-black text-white overflow-hidden font-sans selection:bg-red-500 selection:text-white">
      <SharkBackground />
      
      {/* Content Area */}
      <main className="relative z-10 w-full h-full pt-10 pb-24 max-w-full mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            {slides[currentSlide].render()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation 
        currentSlide={currentSlide} 
        totalSlides={slides.length} 
        onNext={handleNext} 
        onPrev={handlePrev}
        goToSlide={goToSlide}
      />
      
      {/* Decorative Corner Elements */}
      <div className="fixed top-8 left-8 z-20 font-display text-lg text-blue-500/70 tracking-widest border-l-4 border-blue-500 pl-4">
        TENGYI TECH // SHARE DEPT
      </div>
      <div className="fixed top-8 right-8 z-20 font-display text-lg text-red-500/70 animate-pulse flex items-center gap-3">
         <div className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444]" /> LIVE
      </div>
    </div>
  );
};

export default App;