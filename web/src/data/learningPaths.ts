import type { LearningPath } from '@/types'

export const learningPaths: LearningPath[] = [
  {
    id: 'beginner-intro',
    name: '新手入门：认识你的大脑',
    nameEn: 'Getting Started: Know Your Brain',
    description: '了解大脑的基本结构和运作原理，为后续深入学习打下基础',
    descriptionEn: 'Learn basic brain structure and functioning principles as a foundation',
    icon: '🌱',
    cardIds: [
      'fund-prefrontal',
      'fund-amygdala',
      'fund-hippocampus',
      'fund-neuroplasticity',
      'att-attention-bottleneck',
      'mem-working-memory',
    ],
    estimatedMinutes: 45,
  },
  {
    id: 'high-efficiency',
    name: '高效工作者之路',
    nameEn: 'High-Performance Worker',
    description: '掌握注意力管理、记忆技巧和决策优化，全面提升工作效率',
    descriptionEn: 'Master attention, memory, and decision optimization for peak work performance',
    icon: '🚀',
    cardIds: [
      'att-attention-bottleneck',
      'att-multitasking',
      'att-flow',
      'att-restore',
      'mem-spaced-repetition',
      'mem-elaboration',
      'dec-dual-system',
      'dec-fatigue',
      'dec-biases',
    ],
    estimatedMinutes: 90,
  },
  {
    id: 'creative-elite',
    name: '创意精英养成',
    nameEn: 'Creative Elite Training',
    description: '理解创造力的脑科学基础，掌握激发创意的科学方法',
    descriptionEn: 'Understand the neuroscience of creativity and master creative techniques',
    icon: '🎨',
    cardIds: [
      'cre-divergent',
      'cre-remote-assoc',
      'cre-incubation',
      'cre-cross-domain',
      'fund-dmn',
      'fund-dopamine',
    ],
    estimatedMinutes: 60,
  },
  {
    id: 'stress-master',
    name: '压力管理大师',
    nameEn: 'Stress Management Master',
    description: '科学认识压力，掌握情绪管理和恢复策略，建立心理韧性',
    descriptionEn: 'Scientifically understand stress, master emotion regulation and build resilience',
    icon: '🌊',
    cardIds: [
      'stress-response',
      'stress-chronic',
      'stress-recovery',
      'stress-inoculation',
      'emo-regulation',
      'emo-cognitive-reappraisal',
      'emo-mindfulness',
      'sleep-hygiene',
    ],
    estimatedMinutes: 75,
  },
  {
    id: 'leadership-brain',
    name: '卓越领导力：脑科学视角',
    nameEn: 'Brain-Based Leadership Excellence',
    description: '从脑科学角度理解领导力，提升决策质量和团队管理效能',
    descriptionEn: 'Understand leadership through neuroscience for better decisions and team management',
    icon: '👑',
    cardIds: [
      'dec-dual-system',
      'dec-biases',
      'dec-prospect',
      'emo-ei',
      'collab-social-brain',
      'collab-mirror-neurons',
      'collab-psychological-safety',
      'collab-collective',
    ],
    estimatedMinutes: 80,
  },
  {
    id: 'lifelong-learner',
    name: '终身学习者',
    nameEn: 'Lifelong Learner',
    description: '掌握科学学习方法，让每一次学习都高效且有深度',
    descriptionEn: 'Master scientific learning methods for efficient and deep learning',
    icon: '📚',
    cardIds: [
      'learn-deliberate-practice',
      'learn-testing-effect',
      'learn-interleaving',
      'learn-generation',
      'learn-metacognition',
      'mem-spaced-repetition',
      'mem-elaboration',
      'fund-neuroplasticity',
      'sleep-consolidation',
    ],
    estimatedMinutes: 85,
  },
]

export function getLearningPaths(): LearningPath[] {
  return learningPaths
}

export function getLearningPathById(id: string): LearningPath | undefined {
  return learningPaths.find(p => p.id === id)
}
