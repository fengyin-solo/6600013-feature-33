import type { PatternInfo } from '../types'

export const PATTERN_INFO: PatternInfo[] = [
  {
    type: 'spiral',
    label: '螺旋',
    emoji: '🌀',
    description: '由中心向外旋转扩散的螺旋线图案，具有强烈的动感和视觉张力。',
    features: [
      '中心对称，视觉焦点集中',
      '螺旋臂数量随机，层次丰富',
      '适合表现能量、漩涡等概念',
    ],
    suggestion: {
      iterations: 200,
      scale: 1.0,
      strokeWidth: 1.5,
      opacity: 0.8,
    },
    previewFocus: [
      '中心区域的螺旋起点',
      '螺旋臂之间的间距变化',
      '外圈的色彩过渡效果',
    ],
    useCases: [
      '音乐专辑封面',
      '科技感海报',
      '抽象艺术装饰',
    ],
  },
  {
    type: 'fractal',
    label: '分形树',
    emoji: '🌳',
    description: '基于递归分形算法生成的树形结构，展现自然生长的有机美感。',
    features: [
      '自相似结构，越看越有细节',
      '生长方向自然随机',
      '深度层次分明，色彩渐变',
    ],
    suggestion: {
      iterations: 200,
      scale: 1.0,
      strokeWidth: 1.0,
      opacity: 0.9,
    },
    previewFocus: [
      '主干与分支的衔接处',
      '最细枝梢的末梢形态',
      '整体树形的轮廓美感',
    ],
    useCases: [
      '自然主题设计',
      '环保宣传物料',
      '有机风格插画',
    ],
  },
  {
    type: 'wave',
    label: '波浪',
    emoji: '🌊',
    description: '多层叠加的正弦波浪曲线，营造流动感和律动感。',
    features: [
      '水平分层，节奏舒缓',
      '波浪频率和振幅随机变化',
      '适合表现水流、声波等流动感',
    ],
    suggestion: {
      iterations: 150,
      scale: 1.0,
      strokeWidth: 1.5,
      opacity: 0.7,
    },
    previewFocus: [
      '波浪峰谷的起伏变化',
      '层与层之间的色彩层次',
      '整体画面的流动韵律',
    ],
    useCases: [
      '音乐节海报',
      '水波主题设计',
      '动态感背景',
    ],
  },
  {
    type: 'circles',
    label: '圆环',
    emoji: '⭕',
    description: '随机分布的彩色圆环，大小不一，疏密有致，充满活力。',
    features: [
      '随机散布，构图自由',
      '圆环大小差异明显',
      '色彩丰富，活泼明快',
    ],
    suggestion: {
      iterations: 100,
      scale: 1.0,
      strokeWidth: 1.5,
      opacity: 0.6,
    },
    previewFocus: [
      '大圆环的视觉重心',
      '圆环之间的叠压关系',
      '疏密分布的整体平衡',
    ],
    useCases: [
      '儿童主题设计',
      '节日庆典海报',
      '活力品牌视觉',
    ],
  },
  {
    type: 'noise',
    label: '噪声场',
    emoji: '🎲',
    description: '基于网格的随机短线段，形成质感丰富的噪声纹理场。',
    features: [
      '网格化分布，秩序中带随机',
      '线段方向和长度随机',
      '适合做背景纹理和质感',
    ],
    suggestion: {
      iterations: 250,
      scale: 1.2,
      strokeWidth: 1.0,
      opacity: 0.5,
    },
    previewFocus: [
      '局部纹理的细节密度',
      '色彩的网格分布规律',
      '整体画面的噪点质感',
    ],
    useCases: [
      '背景纹理素材',
      '科技感底纹',
      '抽象肌理表现',
    ],
  },
]

export function getPatternInfo(type: string): PatternInfo | undefined {
  return PATTERN_INFO.find(p => p.type === type)
}
