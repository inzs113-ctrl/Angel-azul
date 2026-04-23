import { CyclePhase } from '../types';

export interface PhaseContent {
  title: string;
  subtitle: string;
  physicalState: string[];
  emotionalState: string[];
  recommendations: string[];
  color: string;
  bgGradient: string;
  ringColor: string;
  emoji: string;
}

export const phaseContent: Record<CyclePhase | 'pms', PhaseContent> = {
  menstrual: {
    title: '月經期',
    subtitle: '需要溫柔呵護的時刻',
    physicalState: ['可能出現腹痛或腰痠', '體力較低，容易疲憊', '可能有頭痛或乳房脹痛'],
    emotionalState: ['情緒偏向內斂，需要安慰', '對外界刺激較為敏感', '渴望安全感與陪伴'],
    recommendations: [
      '準備熱水袋或暖暖包給她',
      '備好她喜歡的熱飲或甜點',
      '主動分擔家務，讓她多休息',
      '避免安排需要大量體力的活動',
      '輕聲詢問她的感受，給予耐心傾聽',
    ],
    color: 'text-rose-600',
    bgGradient: 'from-rose-50 to-pink-50',
    ringColor: '#f43f5e',
    emoji: '🌸',
  },
  follicular: {
    title: '濾泡期',
    subtitle: '精力正在悄悄回升',
    physicalState: ['體力逐漸恢復中', '皮膚狀態改善，容光煥發', '新陳代謝較活躍'],
    emotionalState: ['情緒穩定，充滿活力', '思維清晰，樂於嘗試新事物', '社交慾望提升'],
    recommendations: [
      '可以安排輕鬆的戶外活動',
      '這是討論計劃或做重要決定的好時機',
      '鼓勵她嘗試喜歡的新事物',
      '可以約朋友聚餐或社交活動',
    ],
    color: 'text-emerald-600',
    bgGradient: 'from-emerald-50 to-green-50',
    ringColor: '#10b981',
    emoji: '🌿',
  },
  ovulation: {
    title: '排卵期',
    subtitle: '最充沛活力的巔峰時刻',
    physicalState: ['體力與精力達到頂峰', '體溫略微升高', '分泌物可能增多'],
    emotionalState: ['自信、外向、充滿魅力', '溝通能力最佳', '情緒最為穩定愉悅'],
    recommendations: [
      '安排一次特別的約會或浪漫晚餐',
      '這是進行深度溝通的最佳時機',
      '可以一起嘗試新的運動或活動',
      '多給予讚美，她現在對正向回饋最敏感',
    ],
    color: 'text-amber-600',
    bgGradient: 'from-amber-50 to-yellow-50',
    ringColor: '#f59e0b',
    emoji: '✨',
  },
  luteal: {
    title: '黃體期',
    subtitle: '需要多一點耐心與理解',
    physicalState: ['可能出現腹脹感', '體重可能略微增加', '乳房可能有脹痛'],
    emotionalState: ['情緒起伏較大', '容易感到煩躁或焦慮', '需要更多肯定與安全感'],
    recommendations: [
      '保持耐心，避免爭論敏感話題',
      '主動詢問她今天需要什麼',
      '準備她喜歡的甜食或零食',
      '給予更多的擁抱與肢體安慰',
    ],
    color: 'text-violet-600',
    bgGradient: 'from-violet-50 to-purple-50',
    ringColor: '#8b5cf6',
    emoji: '🌙',
  },
  pms: {
    title: '經前症候群（PMS）',
    subtitle: '高敏感期，請給予更多包容',
    physicalState: ['頭痛、腹脹感加劇', '疲倦感明顯增加', '皮膚可能出現變化'],
    emotionalState: ['情緒波動可能較劇烈', '容易因小事感到委屈', '對小事可能反應較強烈'],
    recommendations: [
      '避免所有可能引發爭執的話題',
      '主動說「我愛你」和「謝謝你」',
      '備好巧克力或她最愛的零食',
      '今天是「她都對的日子」，保持微笑',
      '提醒自己：這是生理反應，不是針對你',
    ],
    color: 'text-purple-700',
    bgGradient: 'from-purple-50 to-indigo-50',
    ringColor: '#7c3aed',
    emoji: '💜',
  },
};

export interface PregnancyPhaseContent {
  title: string;
  subtitle: string;
  physicalState: string[];
  emotionalState: string[];
  recommendations: string[];
  color: string;
  bgGradient: string;
  ringColor: string;
  emoji: string;
}

export const pregnancyContent: Record<1 | 2 | 3, PregnancyPhaseContent> = {
  1: {
    title: '懷孕初期',
    subtitle: '第一孕期（1–12 週）',
    physicalState: ['可能出現害喜（噁心、嘔吐）', '極度疲倦，需要更多休息', '乳房脹痛敏感'],
    emotionalState: ['情緒不穩定，喜怒無常', '對氣味特別敏感', '需要大量安全感與支持'],
    recommendations: [
      '耐心陪伴，對害喜保持理解',
      '準備清淡、她能接受的食物',
      '協助分擔所有體力活動',
      '多說「你很辛苦，謝謝你」',
      '陪同產檢，讓她感到不孤單',
    ],
    color: 'text-orange-600',
    bgGradient: 'from-orange-50 to-amber-50',
    ringColor: '#f97316',
    emoji: '🌱',
  },
  2: {
    title: '懷孕中期',
    subtitle: '第二孕期（13–26 週）',
    physicalState: ['害喜通常改善', '肚子開始明顯隆起', '精力有所恢復'],
    emotionalState: ['情緒相對穩定', '開始有真實感，情感更深厚', '對未來充滿期待'],
    recommendations: [
      '一起感受寶寶的胎動',
      '陪同產檢，展現參與感',
      '共同準備寶寶的物品',
      '安排輕鬆愉快的孕期約會',
    ],
    color: 'text-sky-600',
    bgGradient: 'from-sky-50 to-blue-50',
    ringColor: '#0ea5e9',
    emoji: '🌤️',
  },
  3: {
    title: '懷孕晚期',
    subtitle: '第三孕期（27–40 週）',
    physicalState: ['行動不便，容易腰痠', '睡眠品質下降，頻尿', '可能出現水腫'],
    emotionalState: ['對分娩感到焦慮', '對身體變化感到不安', '需要大量肯定與陪伴'],
    recommendations: [
      '協助所有日常活動，主動出手',
      '多次重申對她的愛與感謝',
      '一起學習育兒知識，讓她感到不孤單',
      '準備好待產包，讓她安心',
    ],
    color: 'text-pink-600',
    bgGradient: 'from-pink-50 to-rose-50',
    ringColor: '#ec4899',
    emoji: '🌺',
  },
};

export const symptomTagLabels: Record<string, string> = {
  cramps: '經痛',
  mood_low: '情緒低落',
  bloating: '腹脹',
  headache: '頭痛',
  fatigue: '疲倦',
  irritable: '易怒',
  tender: '乳房脹痛',
  spotting: '點狀出血',
};
