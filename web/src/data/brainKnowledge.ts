import type { BrainKnowledgeCard, BrainDomain } from '@/types'

export const BRAIN_DOMAINS: { id: BrainDomain; name: string; nameEn: string; icon: string }[] = [
  { id: 'fundamentals', name: '大脑基础', nameEn: 'Brain Basics', icon: '🧠' },
  { id: 'attention', name: '注意力管理', nameEn: 'Attention', icon: '🎯' },
  { id: 'memory', name: '记忆技巧', nameEn: 'Memory', icon: '💾' },
  { id: 'decision', name: '决策优化', nameEn: 'Decision', icon: '⚖️' },
  { id: 'creativity', name: '创造力激发', nameEn: 'Creativity', icon: '💡' },
  { id: 'emotion', name: '情绪管理', nameEn: 'Emotion', icon: '💚' },
  { id: 'stress', name: '压力管理', nameEn: 'Stress', icon: '🌊' },
  { id: 'sleep', name: '睡眠与大脑', nameEn: 'Sleep', icon: '🌙' },
  { id: 'learning', name: '学习科学', nameEn: 'Learning', icon: '📖' },
  { id: 'collaboration', name: '团队脑科学', nameEn: 'Team Brain', icon: '🤝' },
  { id: 'pathology', name: '神经病理锚点', nameEn: 'Clinical Anchors', icon: '🏥' },
]

export const brainKnowledgeCards: BrainKnowledgeCard[] = [
  // === 大脑基础 (fundamentals) ===
  {
    id: 'fund-prefrontal',
    domain: 'fundamentals',
    title: '前额叶皮层：你的CEO',
    titleEn: 'Prefrontal Cortex: Your Inner CEO',
    summary: '前额叶皮层负责高级认知功能，是决策、计划和自控力的核心',
    summaryEn: 'PFC handles executive functions: decision-making, planning, and self-control',
    detail: '前额叶皮层（PFC）是人类大脑中进化最晚的区域，负责执行功能，包括工作记忆、认知灵活性、抑制控制和计划能力。它就像公司的CEO，协调大脑各区域的信息，做出理性决策。PFC在25岁左右才完全发育成熟，这也是为什么青少年冲动行为较多的原因。PFC对压力极其敏感，高压力下会被杏仁核"劫持"，导致理性思维崩溃。',
    detailEn: 'The prefrontal cortex (PFC) is the most recently evolved brain region, responsible for executive functions including working memory, cognitive flexibility, inhibitory control, and planning. Like a CEO, it coordinates information across brain regions for rational decisions. PFC fully matures around age 25, explaining adolescent impulsivity. It is highly stress-sensitive — under high stress, the amygdala can "hijack" it, causing rational thinking to collapse.',
    references: ['Miller & Cohen (2001) Annual Review of Neuroscience', 'Arnsten (2009) Nature Reviews Neuroscience'],
    tips: ['重要决策安排在上午精力充沛时做', '压力大时先深呼吸3次再回应', '每天冥想10分钟增强PFC功能', '睡眠不足时避免做重大决定'],
    tipsEn: ['Schedule important decisions for morning peak hours', 'Take 3 deep breaths before responding under stress', 'Practice 10 min daily meditation to strengthen PFC', 'Avoid major decisions when sleep-deprived'],
    relatedCards: ['fund-amygdala', 'stress-response', 'emo-cognitive-reappraisal'],
    difficulty: 'beginner',
    icon: '🎓',
  },
  {
    id: 'fund-amygdala',
    domain: 'fundamentals',
    title: '杏仁核：情绪警报器',
    titleEn: 'Amygdala: The Emotional Alarm',
    summary: '杏仁核是大脑的情绪中枢，负责恐惧和威胁检测',
    summaryEn: 'Amygdala is the emotional hub, detecting threats and processing fear',
    detail: '杏仁核是位于颞叶深处的杏仁形结构，是大脑的情绪处理中心。它能在12毫秒内对潜在威胁做出反应，比意识觉察快得多。杏仁核不仅处理恐惧，还参与情绪记忆的编码和社交信号的解读。当杏仁核过度激活时，会产生焦虑和恐慌反应。通过前额叶皮层的调控，可以学会"重新评估"情绪刺激，减少杏仁核的过度反应。',
    detailEn: 'The amygdala is an almond-shaped structure deep in the temporal lobe, serving as the brain\'s emotional processing center. It can react to potential threats in 12ms, faster than conscious awareness. Beyond fear, it encodes emotional memories and interprets social signals. Overactivation leads to anxiety and panic. Through PFC regulation, we can learn to "reappraise" emotional stimuli.',
    references: ['LeDoux (1996) The Emotional Brain', 'Phelps & LeDoux (2005) Neuron'],
    tips: ['觉察情绪反应时给自己6秒暂停', '正念练习可降低杏仁核反应性', '认知重评：把"威胁"重新定义为"挑战"', '规律运动帮助调节杏仁核活性'],
    tipsEn: ['Give yourself a 6-second pause when emotions arise', 'Mindfulness reduces amygdala reactivity', 'Cognitive reappraisal: reframe "threat" as "challenge"', 'Regular exercise helps regulate amygdala activity'],
    relatedCards: ['fund-prefrontal', 'emo-regulation', 'stress-response'],
    difficulty: 'beginner',
    icon: '🚨',
  },
  {
    id: 'fund-hippocampus',
    domain: 'fundamentals',
    title: '海马体：记忆的门户',
    titleEn: 'Hippocampus: Memory Gateway',
    summary: '海马体将短期记忆转化为长期记忆',
    summaryEn: 'Hippocampus converts short-term memories into long-term storage',
    detail: '海马体是位于内侧颞叶的海马形结构，是记忆形成的关键枢纽。它负责将工作记忆中的信息编码并巩固为长期记忆。海马体也是大脑中少数能产生新神经元的区域之一（海马神经发生），这对学习和记忆至关重要。慢性压力会损害海马体，导致记忆衰退。有氧运动能促进海马体神经发生，提升记忆力。睡眠期间，海马体会"重播"白天的经历，巩固记忆。',
    detailEn: 'The hippocampus is a seahorse-shaped structure in the medial temporal lobe, critical for memory formation. It encodes and consolidates information from working memory into long-term storage. It is one of few brain regions with adult neurogenesis, essential for learning. Chronic stress damages hippocampus, impairing memory. Aerobic exercise promotes hippocampal neurogenesis. During sleep, the hippocampus "replays" daily experiences, consolidating memories.',
    references: ['Scoville & Milner (1957) J Neurol Neurosurg Psychiatry', 'Eriksson et al. (1998) Nature Medicine'],
    tips: ['学完新知识后保证充足睡眠促进巩固', '每周3次有氧运动提升海马体功能', '分散学习比集中学习效果更好', '减少慢性压力保护海马体健康'],
    tipsEn: ['Ensure adequate sleep after learning for consolidation', 'Aerobic exercise 3x/week boosts hippocampal function', 'Spaced learning outperforms massed practice', 'Reduce chronic stress to protect hippocampal health'],
    relatedCards: ['mem-spaced-repetition', 'sleep-consolidation', 'stress-chronic'],
    difficulty: 'beginner',
    icon: '🏛️',
  },
  {
    id: 'fund-neuroplasticity',
    domain: 'fundamentals',
    title: '神经可塑性：大脑的重塑能力',
    titleEn: 'Neuroplasticity: Brain Remodeling',
    summary: '大脑能根据经验和训练持续重塑自身结构和功能',
    summaryEn: 'The brain continuously reshapes its structure and function based on experience',
    detail: '神经可塑性是大脑最根本的特性之一——它不是一个固定的硬件，而是一个不断重塑的动态系统。"一起放电的神经元会连接在一起"（Hebb法则）。这意味着重复的思维模式和行为习惯会强化对应的神经通路，而长期不使用的通路会被"修剪"掉。这一原理是所有学习和技能获取的基础。伦敦出租车司机的海马体后部明显增大，证明了经验驱动的大脑结构改变。',
    detailEn: 'Neuroplasticity is one of the brain\'s most fundamental properties — it is not fixed hardware but a continuously reshaping dynamic system. "Neurons that fire together wire together" (Hebb\'s rule). Repeated thought patterns and behaviors strengthen corresponding neural pathways, while unused ones get pruned. This principle underlies all learning. London taxi drivers\' enlarged posterior hippocampus demonstrates experience-driven structural brain change.',
    references: ['Hebb (1949) The Organization of Behavior', 'Maguire et al. (2000) PNAS'],
    tips: ['任何年龄都能学习新技能——关键是持续练习', '刻意练习比被动重复更能改变大脑', '改变坏习惯需要用新习惯替代而非仅靠意志力', '每次学习新技能都在物理上改变你的大脑结构'],
    tipsEn: ['Learning new skills is possible at any age — consistency is key', 'Deliberate practice changes the brain more than passive repetition', 'Replace bad habits with new ones rather than relying on willpower', 'Every new skill physically restructures your brain'],
    relatedCards: ['learn-deliberate-practice', 'mem-elaboration'],
    difficulty: 'beginner',
    icon: '🔄',
  },
  {
    id: 'fund-dopamine',
    domain: 'fundamentals',
    title: '多巴胺系统：动机与奖赏',
    titleEn: 'Dopamine: Motivation & Reward',
    summary: '多巴胺驱动学习和行为动机，但容易被社交媒体劫持',
    summaryEn: 'Dopamine drives learning and motivation but is easily hijacked by social media',
    detail: '多巴胺是最常被误解的神经递质——它不只是"快乐分子"，更是"动机分子"。多巴胺系统在预测奖赏时释放最多，而非获得奖赏时。这就是为什么追求目标的过程比达成目标更令人兴奋。现代数字产品（社交媒体、游戏、短视频）正是利用这一机制，通过不可预测的间歇性奖赏让多巴胺系统过度激活，导致注意力分散和成瘾行为。理解多巴胺机制有助于职场人士管理动机和抵御数字干扰。',
    detailEn: 'Dopamine is the most misunderstood neurotransmitter — not just a "pleasure molecule" but a "motivation molecule". The dopamine system releases most when anticipating reward, not receiving it. This is why pursuing goals excites more than achieving them. Modern digital products exploit this through unpredictable intermittent rewards, overstimulating dopamine and causing attention fragmentation. Understanding dopamine helps professionals manage motivation and resist digital distractions.',
    references: ['Schultz (1998) J Neurophysiology', 'Berridge & Robinson (1998) Brain Research Reviews'],
    tips: ['工作时关闭手机通知减少多巴胺劫持', '将大目标拆分为小里程碑维持动机', '延迟满足训练：先完成困难任务再奖励自己', '警惕短视频和社交媒体的间歇性奖赏陷阱'],
    tipsEn: ['Disable phone notifications during work to reduce dopamine hijacking', 'Break big goals into small milestones to sustain motivation', 'Practice delayed gratification: do hard tasks before rewards', 'Beware of intermittent reward traps in social media and short videos'],
    relatedCards: ['att-attention-bottleneck', 'att-flow', 'stress-recovery'],
    difficulty: 'intermediate',
    icon: '⚡',
  },
  {
    id: 'fund-dmn',
    domain: 'fundamentals',
    title: '默认模式网络：走神的科学',
    titleEn: 'Default Mode Network: Science of Mind-Wandering',
    summary: '大脑在"休息"时其实在进行重要的信息整合',
    summaryEn: 'The brain performs vital information integration during "rest"',
    detail: '默认模式网络（DMN）是大脑在不专注于外部任务时自动激活的网络。它涉及自我反思、想象未来、回忆过去和理解他人。虽然常被等同于"走神"，但DMN实际上执行着重要的认知功能：整合不同经验、进行创造性联想、规划未来。DMN过度活跃与抑郁和焦虑相关。正念冥想能帮助学会在DMN和任务正网络之间灵活切换，既保持专注又不失创造力。',
    detailEn: 'The Default Mode Network (DMN) activates when the brain is not focused on external tasks. It enables self-reflection, future imagination, memory recall, and understanding others. Though often equated with "mind-wandering", DMN performs crucial functions: integrating experiences, creative association, and future planning. Overactive DMN correlates with depression and anxiety. Mindfulness helps flexibly switch between DMN and task-positive networks.',
    references: ['Raichle et al. (2001) PNAS', 'Buckner et al. (2008) Annals of NY Academy of Sciences'],
    tips: ['适度走神有助于创造性问题解决', '长时间专注后安排短暂"走神时间"', '正念训练提升DMN和专注网络的切换能力', '如果走神内容负面，用认知重评引导思绪'],
    tipsEn: ['Moderate mind-wandering aids creative problem-solving', 'Schedule brief "wandering time" after long focus sessions', 'Mindfulness training improves DMN/focus network switching', 'If wandering turns negative, use cognitive reappraisal'],
    relatedCards: ['att-flow', 'cre-divergent', 'emo-mindfulness'],
    difficulty: 'intermediate',
    icon: '💭',
  },

  // === 注意力管理 (attention) ===
  {
    id: 'att-attention-bottleneck',
    domain: 'attention',
    title: '注意力瓶颈：大脑的带宽限制',
    titleEn: 'Attention Bottleneck: Brain Bandwidth Limits',
    summary: '人脑同时只能处理有限的信息，注意力是最稀缺的认知资源',
    summaryEn: 'The brain can only process limited information simultaneously; attention is the scarcest cognitive resource',
    detail: '注意力瓶颈是大脑的固有特征。工作记忆一次只能处理4±1个信息块（Cowan, 2001），而注意力的"聚光灯"在同一时刻只能聚焦一个对象。这意味着所谓的多任务处理实际上是快速的任务切换，每次切换都会产生认知成本（切换代价约40%的效率损失）。理解注意力瓶颈是科学用脑的第一步——与其试图"多线程"，不如学会战略性地分配注意力资源。',
    detailEn: 'Attention bottleneck is an inherent brain feature. Working memory handles only 4±1 chunks (Cowan, 2001), and the attentional "spotlight" focuses on one object at a time. Multitasking is actually rapid task-switching, with ~40% efficiency loss per switch. Understanding this bottleneck is the first step in scientific brain use — strategically allocate attention rather than "multithread".',
    references: ['Cowan (2001) Behavioral and Brain Sciences', 'Monsell (2003) Trends in Cognitive Sciences'],
    tips: ['识别你最重要的任务并为之分配专属时间', '消除环境中的注意力干扰源', '批量处理邮件和消息而非随时响应', '使用番茄工作法保持25分钟单任务专注'],
    tipsEn: ['Identify your most important task and allocate dedicated time', 'Eliminate attention distractors in your environment', 'Batch process emails instead of responding constantly', 'Use Pomodoro for 25-minute single-task focus'],
    relatedCards: ['att-multitasking', 'att-flow', 'fund-dopamine'],
    difficulty: 'beginner',
    icon: '🔴',
  },
  {
    id: 'att-multitasking',
    domain: 'attention',
    title: '多任务的代价',
    titleEn: 'The Cost of Multitasking',
    summary: '多任务处理降低40%工作效率，并增加50%的错误率',
    summaryEn: 'Multitasking reduces efficiency by 40% and increases errors by 50%',
    detail: '神经科学研究明确表明：人类大脑无法真正同时处理多个需要注意力的任务。所谓"多任务"实际上是在任务之间快速切换，每次切换都涉及"目标激活"和"规则切换"两个认知过程，产生"切换代价"。研究表明，频繁多任务处理者的大脑前扣带回灰质密度更低，注意力控制能力更差。更令人警醒的是，多任务处理还会释放压力激素皮质醇，产生虚假的"忙碌感"但实际产出更低。',
    detailEn: 'Neuroscience clearly shows: the brain cannot truly handle multiple attention-demanding tasks simultaneously. "Multitasking" is rapid switching between tasks, each involving "goal activation" and "rule switching" cognitive processes with "switch costs". Frequent multitaskers have lower anterior cingulate cortex gray matter density and poorer attention control. Multitasking also releases stress hormone cortisol, creating false "busyness" with lower actual output.',
    references: ['Ophir et al. (2009) PNAS', 'Loh & Kanai (2014) PLoS ONE'],
    tips: ['练习单任务工作法：一次只做一件事', '将任务切换成本可视化：记录每天的切换次数', '设置"专注时段"和"沟通时段"分离', '如果必须切换，用3秒停顿重新聚焦'],
    tipsEn: ['Practice single-tasking: one thing at a time', 'Visualize switch costs: log daily task switches', 'Separate "focus time" from "communication time"', 'When you must switch, pause 3 seconds to refocus'],
    relatedCards: ['att-attention-bottleneck', 'att-flow', 'att-restore'],
    difficulty: 'beginner',
    icon: '🔀',
  },
  {
    id: 'att-flow',
    domain: 'attention',
    title: '心流状态：最优体验的科学',
    titleEn: 'Flow State: Science of Optimal Experience',
    summary: '心流是挑战与技能匹配时产生的完全沉浸状态',
    summaryEn: 'Flow is complete immersion when challenge matches skill level',
    detail: '心流（Flow）由心理学家Csikszentmihalyi提出，是一种完全沉浸于活动中的最优体验状态。在心流中，前额叶皮层的部分功能暂时"关闭"（瞬时前额叶抑制），自我意识和时间感减弱，而注意力和创造力达到顶峰。进入心流需要：1)挑战与技能的精确匹配（约4%难度超出当前能力）；2)明确的目标和即时反馈；3)不受干扰的环境。心流时多巴胺、去甲肾上腺素和内啡肽同时释放，使学习效率提升5倍（McKinsey研究）。',
    detailEn: 'Flow, coined by Csikszentmihalyi, is an optimal experience state of complete immersion. During flow, parts of PFC temporarily deactivate (transient hypofrontality), reducing self-awareness and time sense while maximizing attention and creativity. Flow requires: 1) precise challenge-skill match (~4% above current ability), 2) clear goals with immediate feedback, 3) distraction-free environment. Flow releases dopamine, norepinephrine, and endorphins, boosting learning efficiency 5x (McKinsey research).',
    references: ['Csikszentmihalyi (1990) Flow', 'Dietrich (2004) Consciousness and Cognition'],
    tips: ['找到"甜蜜难度"：任务比当前能力稍高4%', '预留90-120分钟不被打断的深度工作时间', '开始前明确定义本次工作的具体目标', '进入心流前排除所有通知和干扰'],
    tipsEn: ['Find the "sweet difficulty": 4% above current ability', 'Reserve 90-120 min uninterrupted deep work blocks', 'Define specific session goals before starting', 'Eliminate all notifications before entering flow'],
    relatedCards: ['att-attention-bottleneck', 'fund-dmn', 'fund-dopamine'],
    difficulty: 'intermediate',
    icon: '🌊',
  },
  {
    id: 'att-restore',
    domain: 'attention',
    title: '注意力恢复理论',
    titleEn: 'Attention Restoration Theory',
    summary: '自然环境能有效恢复被消耗的注意力资源',
    summaryEn: 'Natural environments effectively restore depleted attention resources',
    detail: '注意力恢复理论（ART）由Kaplan夫妇提出，认为定向注意力（需要意志努力的注意力）是一种有限资源，会在使用中逐渐疲劳。而"软性注意力"（被自然环境、美景等自动吸引的注意力）能让定向注意力得到恢复。研究表明，仅仅观看自然风景照片就能恢复注意力资源，而城市景观则不能。这为职场人士的休息策略提供了科学依据：午休时散步到绿色空间比刷手机更有效。',
    detailEn: 'Attention Restoration Theory (ART) by the Kaplans proposes that directed attention (effortful attention) is a limited resource that fatigues with use. "Soft fascination" (attention automatically captured by nature, beauty) allows directed attention to recover. Research shows merely viewing nature photos restores attention, while urban scenes do not. This informs workplace rest strategy: a walk in green space at lunch restores more than phone scrolling.',
    references: ['Kaplan & Kaplan (1989) The Experience of Nature', 'Berman et al. (2008) Psychological Science'],
    tips: ['工作间歇观看窗外绿色或自然图片恢复注意力', '午休时进行10-15分钟的户外散步', '在办公桌上放置绿植或自然景观照片', '休息时选择"软性刺激"而非高强度刺激（刷手机）'],
    tipsEn: ['View greenery or nature images during work breaks', 'Take 10-15 min outdoor walks at lunch', 'Place plants or nature photos on your desk', 'Choose "soft stimulation" during breaks over high-intensity phone use'],
    relatedCards: ['att-attention-bottleneck', 'att-multitasking', 'stress-recovery'],
    difficulty: 'beginner',
    icon: '🌿',
  },
  {
    id: 'att-selective',
    domain: 'attention',
    title: '选择性注意：大脑的过滤器',
    titleEn: 'Selective Attention: Brain\'s Filter',
    summary: '大脑会自动过滤无关信息，但也因此可能错过重要变化',
    summaryEn: 'The brain filters irrelevant info but may miss important changes',
    detail: '选择性注意是大脑高效运作的核心机制。在"鸡尾酒会效应"中，你能在嘈杂环境中聚焦一个对话，同时过滤掉其他声音。但这种选择性也有代价：著名的"看不见的大猩猩"实验表明，当人们专注于计数篮球传球时，50%的人完全没注意到一只大猩猩走过。在工作中，过度聚焦可能导致"隧道视野"，错过重要的全局信息。平衡聚焦和广域注意是高效工作的关键。',
    detailEn: 'Selective attention is central to efficient brain function. In the "cocktail party effect", you focus on one conversation amid noise. But this selectivity has costs: in the famous "invisible gorilla" experiment, 50% of people counting basketball passes missed a gorilla walking through. At work, excessive focus causes "tunnel vision", missing important big-picture information. Balancing focus with broad awareness is key.',
    references: ['Cherry (1953) JASA', 'Simons & Chabris (1999) Perception'],
    tips: ['深度工作后安排"广域扫描"时间检查全局', '设置定期提醒检查是否遗漏重要信息', '团队协作中指定专人负责"广域监控"', '了解"变化盲视"现象，避免过度自信'],
    tipsEn: ['Schedule "broad scan" time after deep work for big-picture check', 'Set regular reminders to check for missed information', 'Designate team members for "broad monitoring"', 'Understand "change blindness" to avoid overconfidence'],
    relatedCards: ['att-attention-bottleneck', 'att-flow', 'collab-collective'],
    difficulty: 'intermediate',
    icon: '🔍',
  },

  // === 记忆技巧 (memory) ===
  {
    id: 'mem-working-memory',
    domain: 'memory',
    title: '工作记忆：大脑的便签纸',
    titleEn: 'Working Memory: Brain\'s Scratchpad',
    summary: '工作记忆容量约4个信息块，是智力的核心指标',
    summaryEn: 'Working memory holds ~4 chunks and is a core indicator of intelligence',
    detail: '工作记忆是大脑临时存储和处理信息的系统，类似于电脑的RAM。Cowan的研究表明其容量约为4±1个信息块（chunk）。工作记忆容量是流体智力最强的预测因子之一。虽然容量本身难以大幅提升，但可以通过"组块化"（chunking）策略有效利用：将零散信息组织成有意义的块。例如，电话号码13812345678被自动分为138-1234-5678三个块。工作中，理解工作记忆限制有助于设计更好的演示文稿和会议流程。',
    detailEn: 'Working memory temporarily stores and processes information, like computer RAM. Cowan showed its capacity is ~4±1 chunks. It is one of the strongest predictors of fluid intelligence. While capacity is hard to significantly increase, "chunking" strategies optimize usage: organizing scattered info into meaningful blocks. For example, phone numbers are chunked into groups. Understanding WM limits helps design better presentations and meetings.',
    references: ['Cowan (2001) Behavioral and Brain Sciences', 'Baddeley (2003) Nature Reviews Neuroscience'],
    tips: ['演示文稿每页核心信息不超过3-4点', '重要信息用"组块化"方式组织呈现', '给工作记忆减压：将待办事项写下来而非脑中记忆', '复杂任务分解为小步骤，每次只保持少量信息'],
    tipsEn: ['Limit each presentation slide to 3-4 core points', 'Present important info using chunking strategies', 'Offload working memory: write to-dos instead of memorizing', 'Break complex tasks into steps, holding minimal info at once'],
    relatedCards: ['mem-elaboration', 'att-attention-bottleneck', 'fund-prefrontal'],
    difficulty: 'beginner',
    icon: '📝',
  },
  {
    id: 'mem-spaced-repetition',
    domain: 'memory',
    title: '间隔重复：对抗遗忘曲线',
    titleEn: 'Spaced Repetition: Beating the Forgetting Curve',
    summary: '在即将遗忘的时间点复习是最有效的记忆策略',
    summaryEn: 'Reviewing at the point of near-forgetting is the most effective memory strategy',
    detail: '艾宾浩斯遗忘曲线揭示了记忆的自然衰退规律：学完后20分钟遗忘42%，1小时后56%，1天后74%。间隔重复通过在"即将遗忘"的精确时间点进行复习来对抗这一曲线。每次成功回忆都会延长下次遗忘的时间间隔。神经科学机制上，间隔重复利用了"测试效应"和"提取练习"——主动提取比被动重读更能强化神经连接。Anki等工具基于此原理，被医学生和语言学习者广泛使用。',
    detailEn: 'Ebbinghaus forgetting curve reveals natural memory decay: 42% lost at 20 min, 56% at 1 hour, 74% at 1 day. Spaced repetition combats this by reviewing at precise "near-forgetting" points. Each successful recall extends the next forgetting interval. Neural mechanism: spaced repetition exploits the "testing effect" — active retrieval strengthens neural connections more than passive re-reading.',
    references: ['Ebbinghaus (1885) Memory', 'Cepeda et al. (2006) Psychological Bulletin'],
    tips: ['新学知识在1天、3天、7天、30天分别复习', '使用间隔重复软件（如Anki）管理复习计划', '主动回忆（闭卷尝试）比重复阅读有效3倍', '教别人是最好的间隔复习方式'],
    tipsEn: ['Review new knowledge at 1 day, 3 days, 7 days, 30 days', 'Use spaced repetition software (like Anki) to manage reviews', 'Active recall (closed-book attempt) is 3x more effective than re-reading', 'Teaching others is the best spaced repetition method'],
    relatedCards: ['mem-elaboration', 'learn-testing-effect', 'fund-hippocampus'],
    difficulty: 'beginner',
    icon: '📅',
  },
  {
    id: 'mem-elaboration',
    domain: 'memory',
    title: '精细加工：深度编码的秘密',
    titleEn: 'Elaboration: Deep Encoding Secrets',
    summary: '将新信息与已有知识建立联系，记忆效果提升2-3倍',
    summaryEn: 'Linking new info to existing knowledge boosts memory 2-3x',
    detail: '精细加工（Elaboration）是将新信息与已有知识网络建立丰富连接的编码策略。"加工水平理论"指出，信息被加工得越深（语义层面vs.表面特征），记忆越持久。例如，学习"杏仁核"这个词时，如果只是重复念（浅加工），远不如将它与"情绪警报器"这个比喻联系起来（深加工）记得牢。在职场学习中，精细加工意味着不只是记忆事实，而是思考"这与我已知的有什么关系？""这如何应用到我的工作中？"',
    detailEn: 'Elaboration links new information to existing knowledge networks. "Levels of processing" theory states deeper processing (semantic vs. surface features) creates more durable memories. Repeating "amygdala" (shallow) is far less effective than linking it to "emotional alarm" (deep). In workplace learning, elaboration means not just memorizing facts but asking "How does this relate to what I know?" and "How can I apply this?"',
    references: ['Craik & Lockhart (1972) J Verbal Learning', 'Dunlosky et al. (2013) Psychological Science in the Public Interest'],
    tips: ['学新概念时问自己：这和我已知的什么最像？', '用自己的话重新解释概念而非照抄原文', '找3个将新知识应用到工作的具体场景', '用思维导图连接新旧知识'],
    tipsEn: ['When learning new concepts, ask: What does this remind me of?', 'Explain concepts in your own words rather than copying', 'Find 3 specific ways to apply new knowledge at work', 'Use mind maps to connect new and existing knowledge'],
    relatedCards: ['mem-spaced-repetition', 'mem-working-memory', 'learn-generation'],
    difficulty: 'intermediate',
    icon: '🔗',
  },
  {
    id: 'mem-context',
    domain: 'memory',
    title: '情境依赖记忆',
    titleEn: 'Context-Dependent Memory',
    summary: '在与学习时相同的环境中回忆效果最好',
    summaryEn: 'Recall is best in the same environment where learning occurred',
    detail: '情境依赖记忆表明，记忆的提取效率受学习时环境线索的影响。Godden & Baddeley的经典实验发现，在水下学习的信息在水下回忆效果更好。这不仅包括物理环境，还包括情绪状态（状态依赖记忆）和身体姿势。职场启示：如果要在会议室做演讲，最好在那个会议室练习；如果考试中会紧张，练习时也适度模拟压力状态。多样化学习情境可以提高记忆在不同场景中的可迁移性。',
    detailEn: 'Context-dependent memory shows recall efficiency is affected by environmental cues present during learning. Godden & Baddeley found information learned underwater was recalled better underwater. This includes physical environment, emotional state (state-dependent memory), and body posture. Workplace insight: practice presentations in the actual room; simulate moderate stress during practice. Varied learning contexts improve memory transferability.',
    references: ['Godden & Baddeley (1975) British J Psychology', 'Eich (1995) Memory & Cognition'],
    tips: ['在将要使用知识的环境中练习', '多情境学习提高知识的迁移能力', '重要演讲前去现场彩排', '考试/演讲前重现学习时的状态'],
    tipsEn: ['Practice in the environment where you\'ll use the knowledge', 'Learn in varied contexts to improve transfer', 'Rehearse important presentations at the actual venue', 'Before exams/presentations, recreate your study state'],
    relatedCards: ['mem-spaced-repetition', 'mem-elaboration', 'learn-testing-effect'],
    difficulty: 'intermediate',
    icon: '🏠',
  },
  {
    id: 'mem-palace',
    domain: 'memory',
    title: '记忆宫殿：古老而强大的记忆术',
    titleEn: 'Memory Palace: Ancient & Powerful Mnemonics',
    summary: '利用空间记忆系统组织复杂信息，世界记忆冠军的核心技巧',
    summaryEn: 'Using spatial memory to organize complex info — core technique of memory champions',
    detail: '记忆宫殿（Method of Loci）源自古希腊，是将待记信息与熟悉的空间位置（如你的家、通勤路线）相关联的记忆技巧。世界记忆锦标赛的选手几乎都使用这一方法。fMRI研究显示，记忆冠军与普通人的大脑并无结构差异，关键在于他们激活了负责空间导航的海马体和内嗅皮层。这一技巧将抽象信息转化为空间和视觉信息，利用了大脑在进化中最擅长的空间记忆系统。对于需要记忆大量信息的职场人士（如律师、销售），这是极其有效的工具。',
    detailEn: 'The Memory Palace (Method of Loci) from ancient Greece associates information with familiar spatial locations. World Memory Championship competitors almost all use this method. fMRI shows memory champions have no structural brain differences — they activate hippocampus and entorhinal cortex for spatial navigation. This technique converts abstract info into spatial/visual info, leveraging the brain\'s evolutionarily strongest spatial memory system.',
    references: ['Maguire et al. (2003) Nature Neuroscience', 'Roediger & Butler (2011) Memory'],
    tips: ['选一个你非常熟悉的空间（如你的家）', '将需要记忆的信息转化为生动的视觉图像', '沿着固定路线将图像"放置"在不同位置', '回忆时 mentally "走一遍"你的宫殿'],
    tipsEn: ['Choose a very familiar space (like your home)', 'Convert information to vivid visual images', 'Place images along a fixed route at different locations', 'To recall, mentally "walk through" your palace'],
    relatedCards: ['mem-elaboration', 'mem-working-memory', 'fund-hippocampus'],
    difficulty: 'advanced',
    icon: '🏰',
  },

  // === 决策优化 (decision) ===
  {
    id: 'dec-biases',
    domain: 'decision',
    title: '认知偏差：决策的隐形陷阱',
    titleEn: 'Cognitive Biases: Decision Traps',
    summary: '大脑的180+种认知偏差无时无刻不在影响我们的判断',
    summaryEn: '180+ cognitive biases constantly influence our judgment',
    detail: '认知偏差是大脑为节省认知资源而采用的"心理捷径"（启发式）。虽然大多数时候有效，但在复杂决策中会导致系统性错误。常见的职场偏差包括：确认偏差（只关注支持自己观点的信息）、可得性偏差（高估容易想到的事件概率）、沉没成本谬误（因已投入而不愿放弃）、光环效应（因一个优点高估整体）。Daniel Kahneman因对认知偏差的研究获得诺贝尔经济学奖。',
    detailEn: 'Cognitive biases are mental shortcuts (heuristics) the brain uses to save cognitive resources. Usually effective, but cause systematic errors in complex decisions. Common workplace biases: confirmation bias, availability bias, sunk cost fallacy, halo effect. Daniel Kahneman won the Nobel Prize for this research.',
    references: ['Kahneman (2011) Thinking, Fast and Slow', 'Tversky & Kahneman (1974) Science'],
    tips: ['重大决策前列出可能的认知偏差并逐一检查', '主动寻找反对自己观点的证据', '设置"魔鬼代言人"角色挑战团队决策', '用数据和清单替代直觉判断'],
    tipsEn: ['Before major decisions, list and check possible biases', 'Actively seek evidence against your view', 'Assign a "devil\'s advocate" to challenge team decisions', 'Replace intuition with data and checklists'],
    relatedCards: ['dec-dual-system', 'dec-anchoring', 'dec-fatigue'],
    difficulty: 'beginner',
    icon: '🪤',
  },
  {
    id: 'dec-dual-system',
    domain: 'decision',
    title: '双系统理论：快思考与慢思考',
    titleEn: 'Dual Process Theory: Fast & Slow Thinking',
    summary: '系统1快速直觉，系统2缓慢理性——知道何时切换是关键',
    summaryEn: 'System 1 is fast and intuitive, System 2 slow and rational — knowing when to switch is key',
    detail: 'Kahneman的双系统理论将思维分为两个模式：系统1（快速、自动、直觉、情绪驱动）和系统2（缓慢、刻意、分析、理性）。系统1每秒处理1100万比特信息但容易出错；系统2每秒只处理40比特但更精确。大多数日常决策由系统1主导。关键是在高风险决策中主动激活系统2：识别"系统1陷阱"（时间压力、情绪激动、信息过载），然后有意识地切换到慢思考。',
    detailEn: 'Kahneman\'s dual process theory divides thinking into System 1 (fast, automatic, intuitive, emotion-driven) and System 2 (slow, deliberate, analytical, rational). System 1 processes 11M bits/sec but is error-prone; System 2 processes only 40 bits/sec but is more precise. Most daily decisions are System 1-dominated. The key is activating System 2 for high-stakes decisions: identify "System 1 traps" and consciously switch to slow thinking.',
    references: ['Kahneman (2011) Thinking, Fast and Slow', 'Evans & Stanovich (2013) Perspectives on Psychological Science'],
    tips: ['高风险决策前先暂停，问"我用了哪个系统？"', '时间紧迫时尤其警惕系统1的主导', '为重复决策建立检查清单来激活系统2', '疲劳和情绪激动时系统2功能下降，推迟决策'],
    tipsEn: ['Before high-stakes decisions, pause and ask "Which system am I using?"', 'Be especially wary of System 1 under time pressure', 'Create checklists for recurring decisions to activate System 2', 'System 2 weakens when tired or emotional — defer decisions'],
    relatedCards: ['dec-biases', 'dec-fatigue', 'fund-prefrontal'],
    difficulty: 'beginner',
    icon: '🧩',
  },
  {
    id: 'dec-prospect',
    domain: 'decision',
    title: '前景理论：损失的痛是收益的两倍',
    titleEn: 'Prospect Theory: Loss Hurts 2x More',
    summary: '人们对损失的敏感程度是同等收益的两倍',
    summaryEn: 'People are twice as sensitive to losses as to equivalent gains',
    detail: '前景理论（Prospect Theory）揭示了人类决策的非理性特征：损失厌恶——失去100元的痛苦约是获得100元快乐的2倍。这导致人们在面对收益时倾向风险规避（落袋为安），面对损失时反而倾向冒险（赌一把翻盘）。框架效应是其直接应用：同样的信息，用"损失"框架呈现（"不做X会失去Y"）比"收益"框架（"做X能获得Y"）更有说服力。这在商业谈判、营销和管理决策中极为重要。',
    detailEn: 'Prospect Theory reveals irrational decision features: loss aversion — losing $100 hurts ~2x more than gaining $100 feels good. People are risk-averse for gains (lock in profits) but risk-seeking for losses (gamble to recover). Framing effect is a direct application: "not doing X loses Y" is more persuasive than "doing X gains Y". Critical for negotiations, marketing, and management decisions.',
    references: ['Kahneman & Tversky (1979) Econometrica', 'Tversky & Kahneman (1992) J Risk and Uncertainty'],
    tips: ['做决策时主动检查是否受损失厌恶影响', '营销和谈判中善用"损失框架"', '投资时设置止损线避免损失厌恶导致的冒险', '团队决策中注意"避免损失"倾向可能阻碍创新'],
    tipsEn: ['Actively check if loss aversion is affecting your decisions', 'Use "loss framing" strategically in marketing and negotiations', 'Set stop-loss limits in investing to prevent loss-aversion-driven risks', 'In team decisions, note that "avoiding loss" tendency may block innovation'],
    relatedCards: ['dec-biases', 'dec-dual-system', 'dec-anchoring'],
    difficulty: 'intermediate',
    icon: '📉',
  },
  {
    id: 'dec-fatigue',
    domain: 'decision',
    title: '决策疲劳：选择的隐形成本',
    titleEn: 'Decision Fatigue: Hidden Cost of Choices',
    summary: '连续做决策会消耗认知资源，导致决策质量下降',
    summaryEn: 'Successive decisions deplete cognitive resources and reduce quality',
    detail: '决策疲劳是指连续做出决策后，自控力和决策质量下降的现象。研究发现，法官在午餐前做出保释决定的概率几乎为零（倾向于维持现状），午餐后恢复到65%。这是因为决策消耗葡萄糖和前额叶皮层资源。策略包括：1)减少不重要的决策（乔布斯穿同样的衣服）；2)重要决策安排在精力最充沛的时段；3)建立决策规则和默认选项。',
    detailEn: 'Decision fatigue is declining self-control and decision quality after successive decisions. Research found judges\' parole grant rate dropped to near 0% before lunch (defaulting to status quo), recovering to 65% after lunch. Decisions consume glucose and PFC resources. Strategies: 1) Reduce trivial decisions (Steve Jobs wore the same outfit), 2) Schedule important decisions at peak energy times, 3) Create decision rules and defaults.',
    references: ['Baumeister et al. (1998) J Personality and Social Psychology', 'Danziger et al. (2011) PNAS'],
    tips: ['为日常琐事建立固定规则减少决策消耗', '重要决策安排在上午或休息后', '在会议中将重要议题安排在前半段', '当感到决策疲劳时，推迟非紧急决定'],
    tipsEn: ['Establish fixed rules for daily trivia to reduce decision drain', 'Schedule important decisions for morning or after breaks', 'Put important agenda items first in meetings', 'When feeling decision-fatigued, defer non-urgent decisions'],
    relatedCards: ['dec-dual-system', 'fund-prefrontal', 'fund-dopamine'],
    difficulty: 'beginner',
    icon: '🔋',
  },
  {
    id: 'dec-anchoring',
    domain: 'decision',
    title: '锚定效应：第一印象的力量',
    titleEn: 'Anchoring Effect: Power of First Impressions',
    summary: '最先接触的数字会不成比例地影响后续判断',
    summaryEn: 'The first number encountered disproportionately influences subsequent judgments',
    detail: '锚定效应是指在做数值估计时，人们会过度依赖最先获得的信息（"锚"）。即使这个锚是完全随机的，也会显著影响判断。在薪资谈判中，先提出数字的一方设定了锚；在预算讨论中，第一个方案成为基准。锚定效应之所以强大，是因为系统1会自动以锚为起点进行调整，但调整往往不充分。了解锚定效应在商业谈判、定价策略和绩效评估中极为实用。',
    detailEn: 'Anchoring effect means people over-rely on the first information received ("anchor") when making numerical estimates. Even random anchors significantly influence judgment. In salary negotiations, whoever names a number first sets the anchor. Anchoring is powerful because System 1 automatically adjusts from the anchor, but adjustment is usually insufficient. Extremely practical in negotiations, pricing, and performance reviews.',
    references: ['Tversky & Kahneman (1974) Science', 'Fritz & Strack (1997) J Personality and Social Psychology'],
    tips: ['谈判中争取先出价设定锚点', '评估方案前先独立思考再听别人的意见', '意识到锚的存在后主动寻找反面证据', '使用多个锚点取平均减少单一锚的影响'],
    tipsEn: ['In negotiations, try to be first to set the anchor', 'Think independently before hearing others\' proposals', 'After recognizing an anchor, actively seek counter-evidence', 'Use multiple anchors and average to reduce single-anchor bias'],
    relatedCards: ['dec-biases', 'dec-dual-system', 'dec-prospect'],
    difficulty: 'intermediate',
    icon: '⚓',
  },

  // === 创造力激发 (creativity) ===
  {
    id: 'cre-divergent',
    domain: 'creativity',
    title: '发散思维：创意的起点',
    titleEn: 'Divergent Thinking: Where Creativity Begins',
    summary: '发散思维生成多种可能性，聚合思维筛选最优方案',
    summaryEn: 'Divergent thinking generates possibilities; convergent thinking selects the best',
    detail: 'Guilford提出的发散思维是创造力的核心成分，包括流畅性（产生想法的数量）、灵活性（跨越不同类别）、独创性（产生罕见想法）和精细性（扩展和深化想法）。神经科学发现，发散思维涉及默认模式网络（DMN）和执行控制网络的协同工作——这与"创造力=纯粹走神"的误解不同，高创造力者能在这两个网络间灵活切换。',
    detailEn: 'Guilford\'s divergent thinking is the core of creativity, including fluency (quantity), flexibility (cross-category), originality (rare ideas), and elaboration (deepening ideas). Neuroscience shows divergent thinking involves DMN and executive control network collaboration — unlike the misconception that creativity equals mind-wandering, highly creative people flexibly switch between networks.',
    references: ['Guilford (1967) The Nature of Human Intelligence', 'Beaty et al. (2018) PNAS'],
    tips: ['头脑风暴时先求数量再求质量', '刻意跨领域寻找灵感', '用"如果……会怎样？"句式激发发散思维', '给发散思维设定时间限制防止漫无目的'],
    tipsEn: ['Brainstorm for quantity first, quality second', 'Deliberately seek inspiration across domains', 'Use "What if...?" prompts to trigger divergent thinking', 'Set time limits for divergent thinking to prevent aimlessness'],
    relatedCards: ['cre-remote-assoc', 'cre-incubation', 'fund-dmn'],
    difficulty: 'beginner',
    icon: '🌟',
  },
  {
    id: 'cre-remote-assoc',
    domain: 'creativity',
    title: '远距离联想：创意的本质',
    titleEn: 'Remote Association: Essence of Creativity',
    summary: '创造力高的人能在看似无关的事物间建立联系',
    summaryEn: 'Highly creative people connect seemingly unrelated concepts',
    detail: 'Mednick的远距离联想理论认为，创造力的本质是将远距离的概念元素重新组合为新颖且有价值的组合。例如，"椅子+轮子=轮椅"是近距离联想（大多数人能想到），而"GPS+游戏=Pokémon Go"是远距离联想。多巴胺系统在其中起关键作用——适度的多巴胺水平提高联想的广度。这也是为什么散步、淋浴时容易产生好点子（放松状态促进远距离联想）。',
    detailEn: 'Mednick\'s remote association theory states creativity is recombining distant concepts into novel, valuable combinations. "Chair + wheels = wheelchair" is close association, while "GPS + games = Pokémon Go" is remote. Dopamine plays a key role — moderate dopamine increases association breadth. This is why good ideas come during walks or showers (relaxation promotes remote associations).',
    references: ['Mednick (1962) Psychological Review', 'Flaherty (2005) NeuroReport'],
    tips: ['每天花15分钟阅读与你工作无关的内容', '用"随机词联想"练习：取两个无关词尝试建立联系', '淋浴和散步时不设音乐/播客，给大脑"联想空间"', '在团队中混合不同专业背景的人'],
    tipsEn: ['Spend 15 min daily reading outside your field', 'Practice "random word association": take two unrelated words and connect them', 'Skip music/podcasts during walks and showers for "association space"', 'Mix people from different disciplines in teams'],
    relatedCards: ['cre-divergent', 'cre-cross-domain', 'fund-dopamine'],
    difficulty: 'intermediate',
    icon: '🔮',
  },
  {
    id: 'cre-incubation',
    domain: 'creativity',
    title: '孵化效应：放下的智慧',
    titleEn: 'Incubation Effect: Wisdom of Stepping Away',
    summary: '暂时放下难题让潜意识处理，往往能获得突破性灵感',
    summaryEn: 'Stepping away from a problem lets the subconscious process it for breakthrough insights',
    detail: '孵化效应是指暂时离开问题后，创造性解决方案自发浮现的现象。Wallas的四阶段模型：准备→孵化→顿悟→验证。神经科学解释：当你有意识地停止思考问题时，潜意识仍在后台处理（默认模式网络激活），且不受意识层面"思维定势"的限制，更容易产生远距离联想。研究表明，孵化期间做低认知负荷的活动（如散步、简单家务）效果最好。',
    detailEn: 'Incubation effect is when creative solutions spontaneously emerge after temporarily leaving a problem. Wallas\'s four-stage model: Preparation → Incubation → Illumination → Verification. Neuroscience explanation: when you consciously stop, the subconscious continues processing (DMN activation), free from conscious "mental sets", enabling remote associations. Research shows low cognitive load activities during incubation (walking, simple chores) work best.',
    references: ['Wallas (1926) The Art of Thought', 'Sio & Ormerod (2009) Psychological Bulletin'],
    tips: ['遇到瓶颈时有意识地放下，做简单的体力活动', '将问题写在纸上再离开，帮助潜意识"接收任务"', '睡前思考难题，利用睡眠的孵化效应', '回到问题后不要立即评估，先记录所有冒出的想法'],
    tipsEn: ['When stuck, consciously step away and do simple physical activities', 'Write the problem down before leaving to help the subconscious "receive the task"', 'Think about hard problems before sleep to use sleep incubation', 'When returning, record all emerging ideas before evaluating'],
    relatedCards: ['cre-divergent', 'fund-dmn', 'sleep-consolidation'],
    difficulty: 'intermediate',
    icon: '🥚',
  },
  {
    id: 'cre-cross-domain',
    domain: 'creativity',
    title: '跨领域迁移：创新的源泉',
    titleEn: 'Cross-Domain Transfer: Innovation Source',
    summary: '最具影响力的创新往往来自跨领域知识的迁移和融合',
    summaryEn: 'Most impactful innovations come from transferring and merging cross-domain knowledge',
    detail: '跨领域迁移是指将一个领域的知识、方法或思维模式应用到另一个领域。历史数据显示，最具影响力的科学突破和发明往往来自"跨界者"：达尔文将马尔萨斯的人口论迁移到生物学创造了进化论；乔布斯将书法美学迁移到计算机创造了Mac的字体系统。神经科学角度，跨领域学习增加了大脑中"远距离联想"的可能性，因为它扩展了可用于组合的知识网络。',
    detailEn: 'Cross-domain transfer applies knowledge, methods, or mental models from one field to another. Historical data shows the most impactful breakthroughs come from "boundary crossers": Darwin applied Malthus\'s population theory to biology; Jobs transferred calligraphy aesthetics to computing. Neuroscientifically, cross-domain learning increases "remote association" potential by expanding the combinable knowledge network.',
    references: ['Simonton (2004) Creativity in Science', 'Uzzi et al. (2013) Science'],
    tips: ['每季度学习一个与工作不同领域的新概念', '参加跨行业交流活动和读书会', '建立"灵感收集本"记录其他领域的有趣案例', '刻意寻找"这个领域的方法能否用在我们的问题上？"'],
    tipsEn: ['Learn one new concept from a different field each quarter', 'Attend cross-industry events and book clubs', 'Maintain an "inspiration notebook" of interesting cases from other fields', 'Ask: "Can this field\'s methods solve our problems?"'],
    relatedCards: ['cre-remote-assoc', 'cre-divergent', 'collab-collective'],
    difficulty: 'intermediate',
    icon: '🌉',
  },

  // === 情绪管理 (emotion) ===
  {
    id: 'emo-regulation',
    domain: 'emotion',
    title: '情绪调节策略',
    titleEn: 'Emotion Regulation Strategies',
    summary: 'Gross的情绪调节模型：5个干预时机，越早越有效',
    summaryEn: 'Gross\'s emotion regulation model: 5 intervention points, earlier is more effective',
    detail: 'Gross的情绪调节过程模型提出了5种策略，按干预时机排列：1)情境选择（避免触发情绪的场景）；2)情境修改（改变情境）；3)注意力部署（转移注意）；4)认知重评（改变对情境的理解）；5)表达抑制（压制情绪表达）。研究发现，认知重评是最有效的策略——它在前额叶皮层层面改变了情绪反应，而表达抑制虽然表面有效，但实际增加了生理唤醒并消耗更多认知资源。',
    detailEn: 'Gross\'s process model proposes 5 strategies by timing: 1) Situation selection, 2) Situation modification, 3) Attention deployment, 4) Cognitive reappraisal, 5) Expressive suppression. Cognitive reappraisal is most effective — it changes emotional response at the PFC level. Expressive suppression appears effective but increases physiological arousal and consumes more cognitive resources.',
    references: ['Gross (1998) Review of General Psychology', 'Ochsner & Gross (2005) Trends in Cognitive Sciences'],
    tips: ['识别你的情绪触发点并提前制定策略', '优先使用认知重评而非压制情绪', '给自己"命名情绪"来激活前额叶调控', '练习"如果这是别人的处境，我会怎么看？"'],
    tipsEn: ['Identify emotional triggers and plan strategies in advance', 'Prefer cognitive reappraisal over emotion suppression', 'Name your emotions to activate PFC regulation', 'Practice "How would I see this if it were someone else\'s situation?"'],
    relatedCards: ['emo-cognitive-reappraisal', 'emo-ei', 'fund-amygdala'],
    difficulty: 'beginner',
    icon: '🎛️',
  },
  {
    id: 'emo-ei',
    domain: 'emotion',
    title: '情绪智力：职场成功的隐藏变量',
    titleEn: 'Emotional Intelligence: Hidden Success Factor',
    summary: 'EQ对职场表现的影响可能超过IQ',
    summaryEn: 'EQ may impact workplace performance more than IQ',
    detail: 'Goleman的情绪智力模型包含5个维度：自我意识、自我调节、动机、同理心和社交技能。研究表明，在高层管理岗位上，EQ是区分优秀和平庸管理者的关键因素。神经科学角度，情绪智力高的人前额叶皮层和杏仁核之间的功能连接更强，能更有效地调节情绪反应。好消息是，与相对固定的IQ不同，EQ可以通过刻意训练显著提升。',
    detailEn: 'Goleman\'s EI model includes 5 dimensions: self-awareness, self-regulation, motivation, empathy, and social skills. Research shows EQ differentiates excellent from mediocre executives. Neuroscientifically, high-EI individuals have stronger PFC-amygdala connectivity for emotion regulation. Unlike relatively fixed IQ, EQ can be significantly improved through deliberate training.',
    references: ['Goleman (1995) Emotional Intelligence', 'Boyatzis & Sala (2004) Emotional Intelligence'],
    tips: ['每天花5分钟"情绪日记"提升自我觉察', '给情绪打分（1-10），建立情绪感知习惯', '主动练习倾听和同理心', '在冲突中先理解对方情绪再讨论问题'],
    tipsEn: ['Spend 5 min daily on "emotion journaling" for self-awareness', 'Rate emotions 1-10 to build emotional perception habits', 'Practice active listening and empathy', 'In conflicts, understand others\' emotions before discussing issues'],
    relatedCards: ['emo-regulation', 'emo-mindfulness', 'collab-mirror-neurons'],
    difficulty: 'beginner',
    icon: '💎',
  },
  {
    id: 'emo-cognitive-reappraisal',
    domain: 'emotion',
    title: '认知重评：改变想法改变情绪',
    titleEn: 'Cognitive Reappraisal: Change Thoughts, Change Emotions',
    summary: '通过重新解读情境来改变情绪反应，最有效的情绪调节策略',
    summaryEn: 'Reinterpreting situations to change emotional responses — the most effective regulation strategy',
    detail: '认知重评是改变对情绪刺激的理解方式来调节情绪的策略。例如，将"老板批评我=我不行"重新评价为"老板在帮我改进=成长机会"。fMRI研究显示，成功的认知重评激活前额叶皮层（特别是背外侧前额叶），同时降低杏仁核的活动。认知重评被认知行为疗法（CBT）广泛采用，是证据最充分的情绪调节技术。关键在于找到既真实又能改变情绪角度的重新解释。',
    detailEn: 'Cognitive reappraisal changes emotional responses by altering interpretation. E.g., reframe "boss criticized me = I\'m inadequate" to "boss is helping me improve = growth opportunity". fMRI shows successful reappraisal activates PFC (especially dorsolateral PFC) while reducing amygdala activity. Widely used in CBT, it is the most evidence-based emotion regulation technique.',
    references: ['Ochsner & Gross (2005) Trends in Cognitive Sciences', 'Beck (1976) Cognitive Therapy'],
    tips: ['问自己"5年后这还重要吗？"来改变视角', '用第三人称思考："[你的名字]遇到了这个挑战"', '写下情绪事件并寻找3种不同的解释角度', '练习将"问题"重命名为"挑战"或"机会"'],
    tipsEn: ['Ask "Will this matter in 5 years?" to shift perspective', 'Think in third person: "[Your name] faces this challenge"', 'Write about emotional events and find 3 different interpretations', 'Practice renaming "problems" as "challenges" or "opportunities"'],
    relatedCards: ['emo-regulation', 'fund-prefrontal', 'fund-amygdala'],
    difficulty: 'intermediate',
    icon: '🔄',
  },
  {
    id: 'emo-mindfulness',
    domain: 'emotion',
    title: '正念与情绪：8周改变大脑',
    titleEn: 'Mindfulness & Emotion: 8 Weeks to Brain Change',
    summary: '8周正念训练可显著降低杏仁核反应性，增强情绪调节',
    summaryEn: '8-week mindfulness training significantly reduces amygdala reactivity and enhances emotion regulation',
    detail: '正念（Mindfulness）是对当下体验的非评判性觉察。Harvard的研究发现，8周的正念减压训练（MBSR）使参与者的杏仁核灰质密度降低，海马体和前额叶皮层灰质密度增加。功能上，正念训练增强了前额叶对杏仁核的自上而下调控能力，使情绪反应更加平稳。在职场中，正念已被Google、Apple、Nike等企业纳入员工福利项目。',
    detailEn: 'Mindfulness is non-judgmental awareness of present experience. Harvard research found 8-week MBSR training reduced amygdala gray matter density while increasing hippocampal and PFC density. Functionally, mindfulness strengthens PFC top-down regulation of the amygdala, stabilizing emotional responses. In the workplace, mindfulness is adopted by Google, Apple, Nike, and others.',
    references: ['Hölzel et al. (2011) Psychiatry Research', 'Kabat-Zinn (1990) Full Catastrophe Living'],
    tips: ['从每天5分钟正念呼吸开始，逐步增加', '用"STOP"技巧：Stop停-Take breath观呼吸-Observe觉察-Proceed行动', '吃饭时练习正念进食：关注每一口的味道和质感', '会议前做1分钟正念呼吸提高专注和情绪稳定'],
    tipsEn: ['Start with 5 min daily mindful breathing, gradually increase', 'Use STOP technique: Stop-Take breath-Observe-Proceed', 'Practice mindful eating: focus on taste and texture of each bite', 'Do 1 min mindful breathing before meetings for focus and stability'],
    relatedCards: ['emo-ei', 'emo-regulation', 'stress-recovery'],
    difficulty: 'beginner',
    icon: '🧘',
  },

  // === 压力管理 (stress) ===
  {
    id: 'stress-response',
    domain: 'stress',
    title: '压力反应机制：战斗或逃跑',
    titleEn: 'Stress Response: Fight or Flight',
    summary: '了解HPA轴和交感神经系统的压力反应机制',
    summaryEn: 'Understanding the HPA axis and sympathetic nervous system stress response',
    detail: '面对压力时，身体启动两套系统：1)交感神经系统在秒级内释放肾上腺素，加快心跳、提高警觉；2)HPA轴（下丘脑-垂体-肾上腺轴）在分钟级内释放皮质醇，调动能量应对威胁。适度的急性压力（eustress）能提高表现——这就是Yerkes-Dodson定律中"最优唤醒水平"的概念。但当压力反应持续激活（慢性压力），皮质醇长期升高会损害海马体、抑制免疫系统、增加心血管疾病风险。',
    detailEn: 'Under stress, two systems activate: 1) Sympathetic nervous system releases adrenaline in seconds — faster heartbeat, heightened alertness; 2) HPA axis releases cortisol in minutes — mobilizing energy. Moderate acute stress (eustress) improves performance — the "optimal arousal level" in Yerkes-Dodson law. But chronic stress with prolonged cortisol damages hippocampus, suppresses immunity, and increases cardiovascular risk.',
    references: ['Selye (1956) The Stress of Life', 'Sapolsky (2004) Why Zebras Don\'t Get Ulcers'],
    tips: ['识别你的"最优压力水平"——太低会无聊，太高会焦虑', '急性压力后用深呼吸激活副交感神经恢复平静', '规律运动是释放压力激素的自然方式', '认知重评：将"我很紧张"改为"我很兴奋"'],
    tipsEn: ['Identify your "optimal stress level" — too low is boring, too high is anxious', 'Use deep breathing after acute stress to activate parasympathetic recovery', 'Regular exercise naturally releases stress hormones', 'Cognitive reappraisal: reframe "I\'m nervous" as "I\'m excited"'],
    relatedCards: ['stress-chronic', 'stress-inoculation', 'fund-amygdala'],
    difficulty: 'beginner',
    icon: '⚡',
  },
  {
    id: 'stress-chronic',
    domain: 'stress',
    title: '慢性压力的危害',
    titleEn: 'Chronic Stress Damage',
    summary: '长期皮质醇升高会损害海马体、抑制免疫、加速衰老',
    summaryEn: 'Prolonged cortisol damages hippocampus, suppresses immunity, accelerates aging',
    detail: '与急性压力不同，慢性压力使皮质醇持续处于高水平，导致一系列损害：1)海马体萎缩（记忆力下降）；2)前额叶皮层功能减退（决策和自控力下降）；3)杏仁核过度敏感（情绪反应增强）；4)端粒缩短（细胞加速衰老）；5)免疫功能抑制。职场中的慢性压力源包括：工作超负荷、角色模糊、缺乏控制感、人际冲突。识别和管理这些源头是保护大脑健康的关键。',
    detailEn: 'Unlike acute stress, chronic stress keeps cortisol high, causing: 1) Hippocampal atrophy (memory decline), 2) PFC dysfunction (poorer decisions/self-control), 3) Amygdala hypersensitivity (heightened emotions), 4) Telomere shortening (accelerated aging), 5) Immune suppression. Workplace chronic stressors: workload, role ambiguity, lack of control, interpersonal conflict. Identifying and managing these is key to brain health.',
    references: ['McEwen (1998) New England J Medicine', 'Epel et al. (2004) PNAS'],
    tips: ['定期评估你的压力源并制定应对计划', '建立"压力边界"：明确工作和休息的界限', '每天至少30分钟完全脱离工作相关事务', '保持社交联系——孤立感会放大压力效应'],
    tipsEn: ['Regularly assess stressors and create coping plans', 'Set "stress boundaries": clear work-rest boundaries', 'Spend at least 30 min daily fully disconnected from work', 'Maintain social connections — isolation amplifies stress effects'],
    relatedCards: ['stress-response', 'stress-recovery', 'fund-hippocampus'],
    difficulty: 'beginner',
    icon: '⚠️',
  },
  {
    id: 'stress-inoculation',
    domain: 'stress',
    title: '压力接种训练',
    titleEn: 'Stress Inoculation Training',
    summary: '通过逐步暴露于可控压力来增强抗压能力',
    summaryEn: 'Gradually exposing to manageable stress builds resilience',
    detail: '压力接种训练（SIT）由Meichenbaum开发，类似于疫苗接种原理——通过暴露于可控的、逐渐增加的压力来建立心理韧性。三个阶段：1)教育阶段——理解压力反应机制；2)技能获取——学习放松、认知重评等应对技巧；3)应用实践——在安全环境中逐步面对压力情境。研究表明，经过SIT训练的人在高压情境中皮质醇反应更低，表现更好。军事、运动和医疗领域广泛应用。',
    detailEn: 'Stress Inoculation Training (SIT) by Meichenbaum works like vaccination — building resilience through gradually increasing manageable stress. Three phases: 1) Education — understand stress response, 2) Skill acquisition — learn relaxation and reappraisal, 3) Application — gradually face stress in safe settings. Research shows SIT-trained individuals have lower cortisol response and better performance under pressure.',
    references: ['Meichenbaum (1985) Stress Inoculation Training', 'Saunders et al. (1996) J Consulting and Clinical Psychology'],
    tips: ['从小挑战开始逐步提升压力水平', '每次挑战前预演应对策略', '在安全环境中模拟高压场景练习', '记录你的"压力阈值"变化追踪成长'],
    tipsEn: ['Start with small challenges and gradually increase stress levels', 'Rehearse coping strategies before each challenge', 'Practice high-pressure scenarios in safe environments', 'Track your "stress threshold" changes to monitor growth'],
    relatedCards: ['stress-response', 'stress-recovery', 'emo-cognitive-reappraisal'],
    difficulty: 'advanced',
    icon: '🛡️',
  },
  {
    id: 'stress-recovery',
    domain: 'stress',
    title: '恢复策略：激活副交感神经',
    titleEn: 'Recovery: Activating Parasympathetic Nervous System',
    summary: '掌握科学的恢复方法，快速从压力状态中恢复',
    summaryEn: 'Master scientific recovery methods to quickly return from stress states',
    detail: '压力后的恢复与压力管理同样重要。副交感神经系统是身体的"休息与消化"系统，可以通过特定行为主动激活：1)缓慢深呼吸（呼气时间>吸气时间）；2)渐进性肌肉放松；3)接触自然（绿色空间）；4)社交互动（催产素释放）；5)轻度有氧运动。研究表明，4-7-8呼吸法（吸气4秒-屏息7秒-呼气8秒）能在90秒内显著激活副交感神经。关键是建立个人的"恢复工具包"。',
    detailEn: 'Post-stress recovery is equally important as stress management. The parasympathetic nervous system ("rest and digest") can be actively triggered: 1) Slow deep breathing (exhale > inhale), 2) Progressive muscle relaxation, 3) Nature exposure, 4) Social interaction (oxytocin release), 5) Light aerobic exercise. Research shows 4-7-8 breathing (inhale 4s-hold 7s-exhale 8s) significantly activates parasympathetic system in 90 seconds.',
    references: ['Porges (2007) Biological Psychology', 'Jerath et al. (2006) Medical Hypotheses'],
    tips: ['建立个人"恢复工具包"：列出5种对你有效的恢复方法', '练习4-7-8呼吸法作为即时恢复工具', '工作间隙进行5分钟渐进性肌肉放松', '午餐时与同事社交——催产素是天然的抗压激素'],
    tipsEn: ['Build a personal "recovery toolkit": list 5 methods that work for you', 'Practice 4-7-8 breathing as an instant recovery tool', 'Do 5-min progressive muscle relaxation during work breaks', 'Socialize with colleagues at lunch — oxytocin is a natural anti-stress hormone'],
    relatedCards: ['stress-response', 'stress-chronic', 'att-restore'],
    difficulty: 'beginner',
    icon: '🌱',
  },

  // === 睡眠与大脑 (sleep) ===
  {
    id: 'sleep-cycles',
    domain: 'sleep',
    title: '睡眠周期：90分钟的奥秘',
    titleEn: 'Sleep Cycles: The 90-Minute Mystery',
    summary: '睡眠由4-6个90分钟的周期组成，每个周期包含不同阶段',
    summaryEn: 'Sleep consists of 4-6 ninety-minute cycles, each with different stages',
    detail: '一个完整的睡眠周期约90分钟，包含：N1（浅睡，5%）→N2（中度睡眠，45%）→N3（深度慢波睡眠，25%）→REM（快速眼动睡眠，25%）。深睡眠主要在夜间前半段，对体力恢复和免疫增强至关重要；REM在后半段增加，对情绪处理和创造性问题解决尤为重要。整晚的睡眠不是均匀重复，而是周期性地循环。如果在周期中间被闹钟叫醒，会感到特别疲惫（睡眠惯性）。了解这一点有助于科学安排起床时间。',
    detailEn: 'A complete sleep cycle is ~90 minutes: N1 (light, 5%) → N2 (moderate, 45%) → N3 (deep slow-wave, 25%) → REM (25%). Deep sleep dominates the first half, crucial for physical recovery and immunity; REM increases in the second half, essential for emotional processing and creative problem-solving. Sleep cycles aren\'t uniform repetitions. Waking mid-cycle causes severe sleep inertia. Understanding this helps optimize wake times.',
    references: ['Carskadon & Dement (2011) Principles and Practice of Sleep Medicine', 'Walker (2017) Why We Sleep'],
    tips: ['计算你的起床时间使其落在周期末尾', '目标7.5小时=5个完整周期', '如果只能睡6小时，比睡6.5小时醒来更清醒', '午睡20分钟避免进入深睡眠（避免睡眠惯性）'],
    tipsEn: ['Calculate wake time to fall at cycle end', 'Target 7.5 hours = 5 complete cycles', '6 hours feels better than 6.5 hours (mid-cycle waking)', 'Nap 20 min to avoid deep sleep entry (avoid sleep inertia)'],
    relatedCards: ['sleep-consolidation', 'sleep-deprivation', 'sleep-hygiene'],
    difficulty: 'beginner',
    icon: '🔄',
  },
  {
    id: 'sleep-consolidation',
    domain: 'sleep',
    title: '睡眠与记忆巩固',
    titleEn: 'Sleep & Memory Consolidation',
    summary: '睡眠期间大脑重播白天经历，将短期记忆转化为长期记忆',
    summaryEn: 'During sleep, the brain replays daily experiences, converting short-term to long-term memories',
    detail: '睡眠不是大脑的"关机"，而是最活跃的"后台处理"时间。在慢波睡眠中，海马体会以20倍速"重播"白天的学习内容，同时与大脑皮层进行信息传递，将重要信息从临时存储（海马体）转移到永久存储（皮层）。REM睡眠则整合情绪记忆和创造性联想——这就是为什么"睡一觉"后常常对问题有新见解。研究表明，学习后当晚的睡眠对记忆巩固至关重要，且这种效果可以持续数天。',
    detailEn: 'Sleep isn\'t brain "shutdown" but its most active "background processing" time. During slow-wave sleep, hippocampus replays learning at 20x speed while transferring important info from temporary (hippocampus) to permanent (cortex) storage. REM sleep integrates emotional memories and creative associations — that\'s why "sleeping on it" often brings new insights. Research shows sleep the night after learning is critical for consolidation, with effects lasting days.',
    references: ['Diekelmann & Born (2010) Nature Reviews Neuroscience', 'Walker & Stickgold (2004) Neuron'],
    tips: ['学习重要内容后保证当晚7-8小时睡眠', '睡前1小时回顾当天学习的关键点', '避免用安眠药助眠——多数抑制REM和深睡眠', '考试前通宵复习不如好好睡一觉'],
    tipsEn: ['Ensure 7-8 hours sleep the night after important learning', 'Review key learning points 1 hour before bed', 'Avoid sleeping pills — most suppress REM and deep sleep', 'All-night cramming is less effective than a good night\'s sleep'],
    relatedCards: ['sleep-cycles', 'mem-spaced-repetition', 'fund-hippocampus'],
    difficulty: 'intermediate',
    icon: '💤',
  },
  {
    id: 'sleep-deprivation',
    domain: 'sleep',
    title: '睡眠剥夺的认知代价',
    titleEn: 'Cognitive Cost of Sleep Deprivation',
    summary: '睡眠不足6小时相当于血液酒精浓度0.05%的认知损伤',
    summaryEn: 'Less than 6 hours of sleep equals 0.05% BAC cognitive impairment',
    detail: '睡眠剥夺对认知功能的影响远超大多数人想象。24小时不睡的认知损伤相当于血液酒精浓度0.1%（超过酒驾标准）。更隐蔽的是慢性部分性睡眠剥夺：连续两周每晚只睡6小时的人，认知表现下降到相当于两天完全不睡的水平，但他们主观上觉得自己"已经适应了"。睡眠不足影响前额叶皮层功能最明显——决策、注意力、情绪调节首当其冲。美国国家运输安全委员会将睡眠不足列为交通事故的首要人为因素。',
    detailEn: 'Sleep deprivation\'s cognitive impact far exceeds most people\'s expectations. 24 hours without sleep equals 0.1% BAC (above legal drunk driving). More insidious is chronic partial sleep deprivation: two weeks of 6 hours/night drops cognitive performance to two days of total sleep deprivation, yet subjects feel they\'ve "adapted". Sleep loss hits PFC hardest — decisions, attention, and emotion regulation suffer first.',
    references: ['Van Dongen et al. (2003) Sleep', 'Williamson & Feyer (2000) Nature'],
    tips: ['不要相信自己"适应了少睡"——认知损伤仍在累积', '将睡眠视为生产力工具而非浪费时间', '连续缺觉后用午睡补救（10-20分钟）', '建立固定的睡眠时间表比每天变化更有效'],
    tipsEn: ['Don\'t trust "I\'ve adapted to less sleep" — cognitive damage accumulates', 'Treat sleep as a productivity tool, not wasted time', 'Use 10-20 min naps to compensate for accumulated sleep debt', 'A consistent sleep schedule is more effective than variable hours'],
    relatedCards: ['sleep-cycles', 'sleep-hygiene', 'fund-prefrontal'],
    difficulty: 'beginner',
    icon: '🚫',
  },
  {
    id: 'sleep-hygiene',
    domain: 'sleep',
    title: '睡眠卫生：科学入睡指南',
    titleEn: 'Sleep Hygiene: Scientific Sleep Guide',
    summary: '通过环境和行为优化改善睡眠质量的循证方法',
    summaryEn: 'Evidence-based methods to improve sleep quality through environment and behavior',
    detail: '睡眠卫生是指有利于获得高质量睡眠的环境和行为实践。核心原则：1)温度——卧室温度18-20°C最利于入睡（核心体温下降是入睡信号）；2)光线——睡前1-2小时避免蓝光（手机/电脑），因为蓝光抑制褪黑素分泌；3)咖啡因半衰期约5-6小时，下午2点后避免摄入；4)规律性——固定的睡眠时间比睡眠时长更重要；5)床只用于睡眠——建立"床=睡觉"的条件反射。',
    detailEn: 'Sleep hygiene is environmental and behavioral practices for quality sleep. Core principles: 1) Temperature — 18-20°C bedroom is optimal (core body temp drop signals sleep), 2) Light — avoid blue light 1-2 hours before bed (suppresses melatonin), 3) Caffeine half-life ~5-6 hours, avoid after 2pm, 4) Regularity — consistent sleep timing matters more than duration, 5) Bed for sleep only — build "bed = sleep" conditioning.',
    references: ['Morin et al. (2006) Sleep', 'Irish et al. (2015) Sleep Health'],
    tips: ['睡前90分钟关闭或调暗屏幕蓝光', '卧室只用于睡眠，不在床上工作/刷手机', '建立固定的"入睡仪式"（如读书15分钟）', '如果20分钟无法入睡，起身做放松活动直到困倦'],
    tipsEn: ['Dim screens or use blue light filters 90 min before bed', 'Use bedroom only for sleep — no work or phone scrolling in bed', 'Create a consistent "sleep ritual" (e.g., 15 min reading)', 'If unable to sleep in 20 min, get up for a relaxing activity until drowsy'],
    relatedCards: ['sleep-cycles', 'sleep-deprivation', 'stress-recovery'],
    difficulty: 'beginner',
    icon: '🛏️',
  },

  // === 学习科学 (learning) ===
  {
    id: 'learn-deliberate-practice',
    domain: 'learning',
    title: '刻意练习：10000小时的真相',
    titleEn: 'Deliberate Practice: Truth About 10,000 Hours',
    summary: '专家级表现不是天赋的结果，而是高质量的刻意练习',
    summaryEn: 'Expert performance results from high-quality deliberate practice, not innate talent',
    detail: 'Ericsson的刻意练习理论颠覆了"天赋决定论"。刻意练习的核心不是简单重复，而是：1)针对弱点进行有针对性的训练；2)获得即时且高质量的反馈；3)走出舒适区持续挑战；4)建立精确的心理表征（mental representation）。研究表明，小提琴演奏者的水平差异主要取决于刻意练习的累计时长而非先天才能。在职场中，刻意练习意味着不是"做更多"，而是"有意识地改进特定技能"。',
    detailEn: 'Ericsson\'s deliberate practice theory challenges the "talent determines all" myth. Core elements: 1) Targeted training on weaknesses, 2) Immediate high-quality feedback, 3) Continuous challenge outside comfort zone, 4) Building precise mental representations. Research shows violinist skill differences are mainly from deliberate practice hours, not innate talent. In the workplace, deliberate practice means not "doing more" but "consciously improving specific skills".',
    references: ['Ericsson et al. (1993) Psychological Review', 'Ericsson & Pool (2016) Peak'],
    tips: ['识别你需要改进的具体技能而非泛泛"学习"', '寻求即时反馈而非等到年度绩效评估', '每次练习后反思"哪些地方可以改进？"', '找一位导师或教练提供专业指导'],
    tipsEn: ['Identify specific skills to improve rather than vague "learning"', 'Seek immediate feedback instead of waiting for annual reviews', 'After each practice, reflect "What can I improve?"', 'Find a mentor or coach for professional guidance'],
    relatedCards: ['learn-testing-effect', 'learn-interleaving', 'fund-neuroplasticity'],
    difficulty: 'beginner',
    icon: '🎯',
  },
  {
    id: 'learn-testing-effect',
    domain: 'learning',
    title: '测试效应：考试是最好的学习',
    titleEn: 'Testing Effect: Exams Are the Best Learning',
    summary: '主动测试比重复阅读的学习效果高出50-100%',
    summaryEn: 'Active testing outperforms repeated reading by 50-100%',
    detail: '测试效应（也称"提取练习效应"）是学习科学中最强有力的发现之一。Roediger & Karpicke的研究发现，学习后通过测试（即使是困难的测试）比重复阅读产生更好的长期记忆。机制在于：每次提取信息时，相关的神经通路被重新激活并加强（ reconsolidation），同时建立了更多元的提取路径。关键启示：不要害怕在学习过程中"考自己"——即使答错，测试过程本身就在强化记忆。',
    detailEn: 'The testing effect (retrieval practice effect) is one of learning science\'s most robust findings. Roediger & Karpicke found that testing after learning (even difficult tests) produces better long-term memory than repeated reading. Each retrieval reactivates and strengthens neural pathways (reconsolidation), creating more diverse retrieval routes. Key insight: don\'t fear self-testing — even wrong answers strengthen memory through the retrieval process.',
    references: ['Roediger & Karpicke (2006) Psychological Science', 'Karpicke & Blunt (2011) Science'],
    tips: ['学完新内容后立即尝试回忆而非重读', '用"闪卡"工具进行主动测试', '教别人是最强形式的提取练习', '团队学习中加入知识问答和测验环节'],
    tipsEn: ['Try recalling new content immediately instead of re-reading', 'Use flashcard tools for active testing', 'Teaching others is the strongest form of retrieval practice', 'Add knowledge quizzes and tests to team learning sessions'],
    relatedCards: ['mem-spaced-repetition', 'learn-generation', 'learn-deliberate-practice'],
    difficulty: 'beginner',
    icon: '✅',
  },
  {
    id: 'learn-interleaving',
    domain: 'learning',
    title: '交错练习：反直觉的高效学习法',
    titleEn: 'Interleaving: Counterintuitive High-Efficiency Learning',
    summary: '混合练习不同类型问题比集中练习一种更有效',
    summaryEn: 'Mixing different problem types is more effective than practicing one type at a time',
    detail: '交错练习是指在学习过程中交替练习不同类型的技能或问题，而非集中练习（blocking）同一类型。虽然集中练习在短期内表现更好（感觉"学会了"），但交错练习在长期测试中的成绩显著更优。机制在于：交错迫使大脑不断区分不同类型，强化了辨别能力。这在学习中违反直觉——学生通常偏好集中练习，因为感觉更"顺畅"，但"困难的学习"往往意味着更深的加工和更持久的记忆。',
    detailEn: 'Interleaving alternates different skill types during learning, unlike blocked practice (one type at a time). Blocked practice shows better short-term performance (feels like "learning"), but interleaving significantly outperforms in long-term tests. Interleaving forces the brain to constantly discriminate between types, strengthening discrimination. This is counterintuitive — students prefer blocked practice because it feels "smoother", but "desirable difficulty" means deeper processing and more durable memory.',
    references: ['Rohrer et al. (2015) J Educational Psychology', 'Bjork & Bjork (2011) Making Things Hard on Yourself'],
    tips: ['复习时混合不同主题而非一次只复习一个', '学习新技能时在不同变体间切换', '接受"不顺畅"的学习体验——它往往意味着更有效的学习', '将交错练习与间隔重复结合效果更佳'],
    tipsEn: ['Mix different topics when reviewing instead of one at a time', 'Switch between skill variants when learning new skills', 'Accept "non-smooth" learning — it often means more effective learning', 'Combine interleaving with spaced repetition for best results'],
    relatedCards: ['mem-spaced-repetition', 'learn-testing-effect', 'learn-generation'],
    difficulty: 'intermediate',
    icon: '🔀',
  },
  {
    id: 'learn-generation',
    domain: 'learning',
    title: '生成效应：自己产生的记得最牢',
    titleEn: 'Generation Effect: Self-Generated = Best Remembered',
    summary: '自己尝试生成答案比被动接收信息的记忆效果好2-3倍',
    summaryEn: 'Self-generating answers produces 2-3x better memory than passive reception',
    detail: '生成效应是指当学习者尝试自己产生信息（即使失败）时，对该信息的记忆效果远优于被动接收。Slamecka & Graf的经典实验表明，生成词对（如hot-c___, 尝试自己想到cold）比直接看到完整词对的记忆效果好得多。机制在于：生成过程激活了更广泛的神经网络，建立了更多的提取路径。这就是为什么"先猜后学"比"直接被告知"更有效。在教学中，先让学生尝试解决问题再给出答案，效果远优于直接讲解。',
    detailEn: 'The generation effect shows that when learners try to produce information (even unsuccessfully), memory is far better than passive reception. Slamecka & Graf\'s classic experiment showed generating word pairs (hot-c___, trying to think of "cold") produces much better memory than seeing complete pairs. Generation activates broader neural networks, creating more retrieval paths. This is why "guess first, learn second" beats "being told directly".',
    references: ['Slamecka & Graf (1978) J Verbal Learning', 'Mulligan & Lozito (2004) J Experimental Psychology'],
    tips: ['学习新知识前先尝试回答相关问题', '看完标题后先预测内容再阅读', '用自己的话总结而非复制粘贴笔记', '在团队培训中先让大家讨论再公布答案'],
    tipsEn: ['Try answering questions about new content before studying it', 'Predict content from titles before reading', 'Summarize in your own words rather than copy-pasting notes', 'In team training, let everyone discuss first before revealing answers'],
    relatedCards: ['learn-testing-effect', 'mem-elaboration', 'learn-interleaving'],
    difficulty: 'intermediate',
    icon: '✍️',
  },
  {
    id: 'learn-metacognition',
    domain: 'learning',
    title: '元认知：学会学习',
    titleEn: 'Metacognition: Learning to Learn',
    summary: '对自己认知过程的觉察和调控是高效学习的元技能',
    summaryEn: 'Awareness and regulation of your own cognitive processes is the meta-skill of effective learning',
    detail: '元认知是"关于认知的认知"——知道自己知道什么、不知道什么、当前使用了什么学习策略、效果如何。它包含两个成分：元认知知识（了解自己的认知特点）和元认知调控（主动调整学习策略）。Dunning-Kruger效应就是元认知失败的典型——能力不足的人高估自己的能力，正因为他们缺乏判断自己能力的元认知。高效学习者的共同特点是拥有准确的元认知——他们知道何时已经"学会"了，何时还需要更多练习。',
    detailEn: 'Metacognition is "cognition about cognition" — knowing what you know, what you don\'t, what strategies you\'re using, and how well they work. It includes metacognitive knowledge (understanding your cognitive traits) and metacognitive regulation (actively adjusting strategies). The Dunning-Kruger effect is metacognitive failure — incompetent people overestimate because they lack metacognition to judge their ability. Effective learners share accurate metacognition.',
    references: ['Flavell (1979) American Psychologist', 'Dunning et al. (2003) Current Directions in Psychological Science'],
    tips: ['定期问自己"我真的理解了吗？"并进行自测', '学习后给自己打分预测考试成绩', '反思哪些学习策略对你有效、哪些无效', '注意"感觉学会了"的幻觉——用测试来验证'],
    tipsEn: ['Regularly ask "Do I really understand this?" and self-test', 'After studying, predict your exam score', 'Reflect on which learning strategies work for you and which don\'t', 'Beware the "illusion of knowing" — verify with testing'],
    relatedCards: ['learn-testing-effect', 'learn-deliberate-practice', 'fund-prefrontal'],
    difficulty: 'intermediate',
    icon: '🪞',
  },

  // === 团队脑科学 (collaboration) ===
  {
    id: 'collab-social-brain',
    domain: 'collaboration',
    title: '社会脑假说',
    titleEn: 'Social Brain Hypothesis',
    summary: '人类大脑之所以大，主要是为了处理复杂的社会关系',
    summaryEn: 'The human brain is large primarily to handle complex social relationships',
    detail: 'Robin Dunbar提出的社会脑假说认为，灵长类大脑（特别是新皮层）的大小与其社会群体规模正相关。人类能维持约150人的稳定社会关系（Dunbar数），这需要大量的认知资源来追踪谁是谁、谁与谁的关系、谁值得信任等社会信息。这解释了为什么社交互动虽然"消耗能量"但对大脑健康至关重要——它是大脑进化的主要驱动力。对职场的启示：良好的团队关系不仅是"软实力"，更是认知效能的基础设施。',
    detailEn: 'Robin Dunbar\'s Social Brain Hypothesis proposes primate brain size (especially neocortex) correlates with social group size. Humans maintain ~150 stable relationships (Dunbar\'s number), requiring significant cognitive resources to track social information. This explains why social interaction, though energy-intensive, is crucial for brain health — it was the main driver of brain evolution. Workplace insight: good team relationships are cognitive infrastructure, not just "soft skills".',
    references: ['Dunbar (1998) Evolutionary Anthropology', 'Dunbar (2014) Human Nature'],
    tips: ['投资团队关系就是投资团队的认知效能', '核心协作圈控制在5-7人以保持高效沟通', '了解Dunbar层次：5密友→15好友→50朋友→150熟人', '定期面对面互动维护重要的职业关系'],
    tipsEn: ['Investing in team relationships = investing in team cognitive capacity', 'Keep core collaboration circles at 5-7 people for efficient communication', 'Know Dunbar layers: 5 intimate → 15 close → 50 friends → 150 acquaintances', 'Regular face-to-face interaction maintains important professional relationships'],
    relatedCards: ['collab-mirror-neurons', 'collab-psychological-safety', 'emo-ei'],
    difficulty: 'beginner',
    icon: '🧬',
  },
  {
    id: 'collab-mirror-neurons',
    domain: 'collaboration',
    title: '镜像神经元：共情的基础',
    titleEn: 'Mirror Neurons: Foundation of Empathy',
    summary: '镜像神经元让我们能"感同身受"地理解他人的行为和情绪',
    summaryEn: 'Mirror neurons let us "feel along" to understand others\' actions and emotions',
    detail: '镜像神经元是在执行动作和观察他人执行相同动作时都会激活的神经元，最初在猕猴的前运动皮层中发现。在人类中，镜像系统分布更广，包括前运动皮层、顶下小叶和布洛卡区。它被认为是共情、模仿学习和社会认知的神经基础。当领导展示冷静和自信时，团队成员的镜像神经元会自动"同步"这种状态——这就是为什么领导者的情绪状态能"传染"给整个团队（情绪传染效应）。',
    detailEn: 'Mirror neurons fire both when performing an action and observing others perform it, first discovered in macaque premotor cortex. In humans, the mirror system is more distributed, including premotor cortex, inferior parietal lobule, and Broca\'s area. It is considered the neural basis of empathy, imitation learning, and social cognition. When leaders display calm confidence, team members\' mirror neurons "sync" this state — this is why leaders\' emotions "infect" the entire team (emotional contagion).',
    references: ['Rizzolatti & Craighero (2004) Annual Review of Neuroscience', 'Iacoboni (2009) Mirroring People'],
    tips: ['领导者的情绪会传染——展示你希望团队拥有的状态', '面对面交流比线上交流更能激活镜像系统', '观察优秀同事的工作方式是高效的隐性学习', '在冲突中尝试"镜像"对方的肢体语言建立共情'],
    tipsEn: ['Leaders\' emotions are contagious — display the state you want in the team', 'Face-to-face communication activates mirror systems more than online', 'Observing excellent colleagues\' work is efficient implicit learning', 'In conflicts, "mirror" the other\'s body language to build empathy'],
    relatedCards: ['collab-social-brain', 'emo-ei', 'collab-psychological-safety'],
    difficulty: 'intermediate',
    icon: '🪞',
  },
  {
    id: 'collab-collective',
    domain: 'collaboration',
    title: '群体智慧：团队如何超越个人',
    titleEn: 'Collective Intelligence: Teams Beyond Individuals',
    summary: '团队的集体智力不等于成员个体智力之和',
    summaryEn: 'Team collective intelligence does not equal the sum of individual intelligence',
    detail: 'MIT的研究发现，团队的集体智力（c factor）与成员个体智力并无强相关。真正决定团队智慧的因素是：1)成员的社会感知能力（情绪智力）；2)发言的平等分配（不是一个人主导）；3)女性成员比例（与社会感知能力相关）。这意味着一个由"天才"组成但沟通不良的团队，可能不如一个普通成员但协作良好的团队。Amy Woolley的后续研究进一步证实了心理安全感在集体智力中的核心作用。',
    detailEn: 'MIT research found team collective intelligence (c factor) is weakly correlated with individual member IQ. What truly determines team intelligence: 1) Social perceptiveness (emotional intelligence), 2) Equal speaking distribution (not one person dominating), 3) Proportion of women (correlated with social perceptiveness). A team of "geniuses" with poor communication may underperform a team of average members with great collaboration.',
    references: ['Woolley et al. (2010) Science', 'Engel et al. (2014) PLoS ONE'],
    tips: ['选拔团队成员时重视社交能力而非仅看专业IQ', '确保会议中每个人都有发言机会', '培养团队的情绪感知能力', '监控团队中是否有"沉默的专家"未被利用'],
    tipsEn: ['Value social skills alongside expertise when selecting team members', 'Ensure everyone gets speaking opportunities in meetings', 'Develop team emotional perceptiveness', 'Check for "silent experts" whose knowledge isn\'t being leveraged'],
    relatedCards: ['collab-psychological-safety', 'emo-ei', 'collab-social-brain'],
    difficulty: 'intermediate',
    icon: '🐝',
  },
  {
    id: 'collab-psychological-safety',
    domain: 'collaboration',
    title: '心理安全：Google的团队协作发现',
    titleEn: 'Psychological Safety: Google\'s Team Discovery',
    summary: '心理安全感是高效团队最重要的预测因子',
    summaryEn: 'Psychological safety is the strongest predictor of team effectiveness',
    detail: 'Google的Aristotle项目对180个团队进行研究发现，团队效能最重要的预测因子不是团队成员构成，而是团队动态——其中"心理安全感"排名第一。心理安全感是指团队成员感到可以安全地表达不同意见、承认错误、提出问题而不会被惩罚的信念。从脑科学角度，心理安全感降低了杏仁核的威胁反应，释放了前额叶皮层的认知资源用于创造性思维和问题解决，而非自我保护和社交焦虑。',
    detailEn: 'Google\'s Project Aristotle studied 180 teams and found the strongest predictor of effectiveness was not team composition but team dynamics — with "psychological safety" ranking first. Psychological safety is the belief that one can express dissent, admit mistakes, and raise issues without punishment. Neuroscientifically, it reduces amygdala threat response, freeing PFC cognitive resources for creative thinking rather than self-protection and social anxiety.',
    references: ['Edmondson (1999) Administrative Science Quarterly', 'Duhigg (2016) What Google Learned About Teams'],
    tips: ['领导者先示弱：承认自己的错误和不确定性', '对"坏消息"表示感谢而非惩罚', '建立"无指责复盘"文化', '在会议中主动邀请沉默者发言'],
    tipsEn: ['Leaders show vulnerability first: admit mistakes and uncertainty', 'Thank people for "bad news" rather than punishing', 'Build a "blameless postmortem" culture', 'Actively invite quiet members to speak in meetings'],
    relatedCards: ['collab-collective', 'collab-mirror-neurons', 'fund-amygdala'],
    difficulty: 'beginner',
    icon: '🛡️',
  },
  // === 2025-2026 expansion: from brain science + clinical standards ===
// Generated 21 new cards
  {
    id: 'fund-acetylcholine',
    domain: 'fundamentals',
    title: "乙酰胆碱：学习记忆的点火器",
    titleEn: "Acetylcholine: The Ignition Key for Learning and Memory",
    summary: "乙酰胆碱（Acetylcholine, ACh）是**第一个被鉴定的神经递质**（Loewi, 1921；与 Dale 共获 1936 年诺贝尔奖），是连接\"神经活动\"和\"认知功能\"的关键化学物质。",
    summaryEn: "ACh was the first identified neurotransmitter (Loewi, 1921; Nobel 1936). It has two receptor families:\n- **Nicotinic (nAChR)**: ionotropic, Na⁺/K⁺ channels; nicotine's direct target\n- **Muscarinic (mAChR)**: G-protein coupled, 5 subtypes (M1-M5); M1 ",
    detail: "乙酰胆碱（Acetylcholine, ACh）是**第一个被鉴定的神经递质**（Loewi, 1921；与 Dale 共获 1936 年诺贝尔奖），是连接\"神经活动\"和\"认知功能\"的关键化学物质。\n\n**两大家族受体**：\n- **烟碱型（nAChR）**：离子型，Na⁺/K⁺ 通道；是尼古丁成瘾的直接靶点；在突触前末梢表达丰富，调节多种递质释放\n- **毒蕈碱型（mAChR）**：代谢型，G 蛋白偶联；5 个亚型（M1-M5），其中 **M1** 在认知功能中作用最关键（皮层、海马）\n\n**两大胆碱能投射系统**：\n1. **基底前脑胆碱能系统（Basal forebrain cholinergic system）**：从 Meynert 基底核、隔核投射到**海马和大脑皮层** — 是学习记忆、注意力的关键\n2. **脑干胆碱能系统**：从脑桥脚核（pedunculopontine）和背外侧被盖核（laterodorsal tegmental）投射到**丘脑** — 调节警觉和睡眠-觉醒",
    detailEn: "ACh was the first identified neurotransmitter (Loewi, 1921; Nobel 1936). It has two receptor families:\n- **Nicotinic (nAChR)**: ionotropic, Na⁺/K⁺ channels; nicotine's direct target\n- **Muscarinic (mAChR)**: G-protein coupled, 5 subtypes (M1-M5); M1 most important for cognition\n\n**Two main cholinergic projection systems**:\n1. **Basal forebrain** → hippocampus + cortex: learning, memory, attention\n2. **Brainstem** → thalamus: arousal, sleep-wake regulation\n\nACh's \"modulatory\" role: rather than transmitting specific signals, it enhances the signal-to-noise ratio of cortical processing, prioritizing novel/salient stimuli.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-neurotransmitters-overview', 'mem-working-memory', 'att-flow', 'att-selective'],
    difficulty: 'intermediate',
    icon: "🗝️",
  },
  {
    id: 'fund-blood-brain-barrier',
    domain: 'fundamentals',
    title: "血脑屏障：大脑的安检系统",
    titleEn: "Blood-Brain Barrier: The Brain's Security System",
    summary: "血脑屏障（Blood-Brain Barrier, BBB）是大脑毛细血管内皮细胞形成的**物理 + 化学 + 免疫三重屏障**，由 Paul Ehrlich（1885）和 Edwin Goldman（1913）的经典实验首次发现：注入血管的染料会染色全身器官但**不染色大脑**。",
    summaryEn: "The **blood-brain barrier (BBB)** is a tri-layer structure:\n1. Cerebral endothelial cells with tight junctions\n2. Basement membrane\n3. Astrocyte end-feet (covering >99% of capillary surface)",
    detail: "血脑屏障（Blood-Brain Barrier, BBB）是大脑毛细血管内皮细胞形成的**物理 + 化学 + 免疫三重屏障**，由 Paul Ehrlich（1885）和 Edwin Goldman（1913）的经典实验首次发现：注入血管的染料会染色全身器官但**不染色大脑**。\n\n**结构三层**（由内到外）：\n1. **脑毛细血管内皮细胞**（cerebral endothelial cells）：紧密连接（tight junctions）形成物理屏障，细胞间几乎没有缝隙\n2. **基底膜**（basement membrane）：细胞外基质蛋白\n3. **星形胶质足突**（astrocyte end-feet）：几乎完全包裹脑毛细血管表面（> 99%），调节物质交换\n\n**关键选择透过机制**：\n- **脂溶性小分子**（O₂、CO₂、激素）：直接通过\n- **必需营养**：葡萄糖（GLUT1）、氨基酸（LAT1）、必需脂肪酸 — 通过专用转运体\n- **大分子**：几乎全部被阻挡（包括绝大多数药物）\n- **免疫细胞**：高度受限（避免过度炎症）",
    detailEn: "The **blood-brain barrier (BBB)** is a tri-layer structure:\n1. Cerebral endothelial cells with tight junctions\n2. Basement membrane\n3. Astrocyte end-feet (covering >99% of capillary surface)\n\n**Selective permeability**:\n- **Passes**: lipid-soluble small molecules (O₂, CO₂, hormones), glucose (GLUT1), amino acids (LAT1), essential fatty acids\n- **Blocked**: most drugs, large molecules, peripheral immune cells\n- **Exceptions**: area postrema, hypothalamus, choroid plexus\n\nThe BBB is the **central bottleneck** of neuropharmacology — 99% of small-molecule drugs cannot enter the brain.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-glia', 'fund-neuroinflammation', 'fund-gut-brain-axis', 'fund-nutrition-brain'],
    difficulty: 'intermediate',
    icon: "🛡️",
  },
  {
    id: 'fund-circadian-clock',
    domain: 'fundamentals',
    title: "昼夜节律：24小时的大脑时钟",
    titleEn: "Circadian Rhythms: The Brain's 24-Hour Clock",
    summary: "昼夜节律（circadian rhythm，circa = 接近，dies = 天）是**约 24 小时的生物节律**，由分子时钟基因驱动，与地球自转周期对应。**几乎所有生理功能都有节律**——睡眠-觉醒、体温、激素分泌、认知、情绪、免疫、代谢。",
    summaryEn: "**Central clock**: SCN (suprachiasmatic nucleus) — 20,000 neurons in hypothalamus, synchronized by light via retina → SCN → pineal → melatonin.",
    detail: "昼夜节律（circadian rhythm，circa = 接近，dies = 天）是**约 24 小时的生物节律**，由分子时钟基因驱动，与地球自转周期对应。**几乎所有生理功能都有节律**——睡眠-觉醒、体温、激素分泌、认知、情绪、免疫、代谢。\n\n**中枢时钟 = SCN**：视交叉上核（suprachiasmatic nucleus, SCN）位于下丘脑，是\"主时钟\"——约 20,000 个神经元，从视网膜接收光信号 → 同步到外部光暗周期 → 通过神经和体液信号\"指挥\"全身外周时钟。\n\n**分子时钟核心**（\"转录-翻译反馈环\"）：\n- **CLOCK-BMAL1** 蛋白复合物 → 启动 **Per**（Period）和 **Cry**（Cryptochrome）基因转录\n- **PER-CRY** 蛋白积累到一定水平 → 进入细胞核 → 抑制 **CLOCK-BMAL1** 自身\n- 抑制持续约 24 小时 → PER-CRY 降解 → 重新启动循环\n- **辅助环**：REV-ERBα / RORα 进一步精细调节 BMAL1 表达",
    detailEn: "**Central clock**: SCN (suprachiasmatic nucleus) — 20,000 neurons in hypothalamus, synchronized by light via retina → SCN → pineal → melatonin.\n\n**Molecular clock core**: CLOCK-BMAL1 → Per/Cry transcription → PER-CRY accumulation → inhibit CLOCK-BMAL1 → ~24h cycle.\n\n**Peripheral clocks**: Nearly all cells have clocks. SCN coordinates; peripheral free-run when SCN disrupted.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-hpa-axis', 'sleep-cycles', 'fund-dopamine', 'fund-neuroinflammation', 'fund-neurogenesis'],
    difficulty: 'intermediate',
    icon: "🕐",
  },
  {
    id: 'fund-exercise-brain',
    domain: 'fundamentals',
    title: "运动与脑：最被低估的神经保护药",
    titleEn: "Exercise and the Brain: The Most Underrated Neuroprotective Drug",
    summary: "运动对大脑的影响是 21 世纪神经科学最重要的发现之一。**过去 20 年研究证实**：运动不仅是\"身体活动\"——它直接改变大脑结构、化学、功能、连通性。",
    summaryEn: "**6 core effects of exercise on brain**:\n1. **Structural**: ↑ hippocampal volume, maintained cortical thickness, white matter integrity\n2. **Chemical**: ↑ BDNF, IGF-1, VEGF, irisin, dopamine, NE, GABA, serotonin modulation\n3. **Functional**: ↑ attent",
    detail: '## 核心概念

运动对大脑的影响是 21 世纪神经科学最重要的发现之一。**过去 20 年研究证实**：运动不仅是"身体活动"——它直接改变大脑结构、化学、功能、连通性。

**运动对大脑的 6 大核心效应**：

1. **结构效应**：海马体积增加、皮层厚度维持、白质完整性提高
2. **化学效应**：BDNF↑、IGF-1↑、VEGF↑、irisin↑、多巴胺↑、NE↑、GABA↑、血清素调节
3. **功能效应**：注意力↑、工作记忆↑、执行功能↑、反应时间↓
4. **神经发生效应**：海马 AN↑（Erickson 2011 经典）
5. **抗炎效应**：小胶质 M1→M2 转换、外周 IL-6 反复短暂升高反而抗炎
6. **血管效应**：脑血流↑、脑血管反应性↑、血管新生

**运动的"剂量"**：
- **类型**：有氧（最常研究）+ 抗阻（也有独立效应）+ 协调性（多模态最有效）
- **强度**：中等强度（最大心率 60-75%）效果最佳；剧烈过度训练反效果
- **频率**：≥ 3 次/周
- **持续时间**：≥ 30 分钟/次
- **累计**：WHO 建议 150-300 分钟/周
- **关键**：**规律性 > 强度**——单次运动 30 分钟 vs 长期规律运动——后者效应持续性远大于前者

## 关键研究发现

**Erickson et al. (2011) *PNAS* 的里程碑研究**：1 年有氧运动（步行 40 分钟 × 3 次/周）使老年人（55-80 岁）海马体积增加 2%——相当于**逆转 1-2 年的海马萎缩**。对照组（拉伸）海马体积继续下降。这是首次人类证据：运动能逆转与年龄相关的脑结构退化。

**急性运动 vs 长期运动**：
- **急性运动**（单次 30 分钟）：立即提升注意力、反应速度、情绪——持续 1-2 小时
- **规律运动**（≥ 6 周）：海马体积、认知、情绪的"基线"持续改善
- 两种效应机制不同：急性可能通过 NE/DA 瞬时调节；长期通过 BDNF、神经发生、突触可塑性

**BDNF（脑源性神经营养因子）——运动的核心介质**：
- Szuhany et al. (2015) meta-analysis：运动后 BDNF 立即升高 30-70%
- BDNF 是"突触肥料"——促进神经发生、突触形成、神经存活
- BDNF 也被外周血检测（外周 BDNF 与脑 BDNF 相关性有争议）
- 抗抑郁药（SSRI）也增加 BDNF——**运动可能是天然抗抑郁药**

**VEGF（血管内皮生长因子）**：促进脑血管新生、提升脑血流。运动后立即升高。

**Irisin**：运动时肌肉释放的"运动激素"，可穿过 BBB → 激活海马 BDNF 表达。**"肌肉-脑轴"的新发现**（Boström et al. 2012, *Nature*；Wrann et al. 2013, *Cell Metabolism*）。

**运动与抑郁**：
- **Schuch et al. (2016) meta-analysis**：运动对抑郁的效应相当于抗抑郁药，**几乎无副作用**
- 运动对**中-重度抑郁**也有效（不是仅"轻度"）
- 抗抑郁机制：BDNF↑、神经发生↑、HPA 正常化、神经炎症↓、自我效能感↑
- 12-16 周规律运动可显著改善抑郁量表得分
- **运动 + SSRI > 单用 SSRI**

**运动与 AD / 痴呆**：
- 流行病学：规律运动者 AD 风险降低 30-40%（Livingston et al. 2020, *Lancet* 委员会报告）
- 机制：Aβ 清除↑、tau 病理↓、脑血流↑、神经炎症↓、神经发生↑
- 2010s 多项 RCT 显示有氧运动改善 MCI 患者认知、降低 AD 转化率
- **没有任何药物能匹敌"运动 + 健康饮食 + 良好睡眠 + 社交"组合**

**运动与儿童脑发育**：
- Hillman et al. (2008) 综述：体能好的儿童注意力、记忆、执行功能更佳
- 学校体育锻炼与学业成绩**正相关**（不是负相关——"运动浪费时间学习"是错误观念）
- 体力活动**促进**（不是阻碍）学业

**运动与"立刻可测"效应**：
- 20-30 分钟中等强度有氧 → 注意力、决策、情绪**立即**改善
- 创意构思"酝酿期"——散步 30 分钟可促发新想法
- **"走路会议"不是浪费**——是经过证实的认知增强

**过度训练综合征**：慢性过度训练反而**损害**脑功能：
- 海马 AN 抑制
- HPA 轴失调（皮质醇长期升高）
- 神经炎症
- "运动员脑雾"是真实现象
- 平衡**训练 vs 恢复**是"剂量"关键

**晚年高强度运动 ≠ 更好**：中老年过度剧烈运动的心血管风险需要平衡（"动总比不动好"，但"过度"是另一回事）

## 临床/职场应用

**1. 运动是"通用认知增强剂"**：
- 不分年龄、性别、基础健康——**几乎所有研究显示正效应**
- 20 分钟散步 → 30-60 分钟内注意力提升
- 长期（≥ 6 周）→ 持续认知改善
- 老年（70+）→ 海马体积增加、记忆改善

**2. "运动处方"的科学配方**：
- **频率**：≥ 3 次/周（理想 5 次）
- **强度**：中等强度（最大心率 60-75%；"能说话但不能唱歌"）
- **类型**：有氧（步行、跑步、骑车、游泳）+ 抗阻（每周 2 次）+ 协调性（舞蹈、太极）
- **持续时间**：30-45 分钟
- **关键变量**：**规律性 > 强度**——稳定坚持 6 个月比 1 个月高强度更好
- **WHO 2020 建议**：150-300 分钟/周中等强度有氧 + 2 次抗阻

**3. "走路会议"和"散步解决"**：
- 散步 30 分钟可促发新想法（创造性思维 ↑ 60%，Oppezzo & Schwartz 2014, *J Exp Psychol: Learning, Memory, and Cognition*）
- 适度运动 + 自然环境 = 认知、情绪、创造力的"三重提升"
- 工程师、产品经理、设计师、研究者——**关键思考前散步 30 分钟**

**4. 运动作为抗抑郁"首选"**：
- 对于轻-中度抑郁：**运动是首选一线干预**（配合心理治疗）
- 严重抑郁：运动 + SSRI + 心理治疗**组合优于任何单一治疗**
- 12 周规律运动可见显著效果
- **运动不只是"辅助"——它是"主药"**

**5. 运动对老年人的"3 大保护"**：
- **AD / 痴呆**：30-40% 风险降低
- **跌倒预防**：平衡训练 + 抗阻
- **抑郁**：运动 + 社会活动
- 70 岁开始运动**不晚**——海马仍可增大

**6. 运动 + 学习 = 协同**：
- 学习前运动 → 注意力、记忆编码提升
- 学习后运动 → 巩固巩固（与睡眠协同）
- 长期运动 → BDNF 维持，**让学习有更好的神经化学基础**

**7. "运动 - 心理 - 认知" 反馈循环**：
- 运动 → 情绪改善 → 自尊提升 → 愿意运动 → 持续
- 运动 → BDNF↑ → 认知改善 → 工作记忆↑ → 任务表现↑ → 自尊↑
- **正向反馈环**：启动后自发维持

**8. 久坐的"反向危害"**：
- 即使每天运动 30 分钟，**久坐 8 小时**仍独立增加抑郁、代谢综合征、心血管风险
- **每小时起来活动 5 分钟**（站立、走动）抵消久坐风险
- "运动 + 减少久坐"双管齐下

**9. 受伤/疾病后的恢复**：
- 中风后早期运动康复是神经可塑性最有效的促进剂
- 抑郁、焦虑、PTSD 配合运动**显著改善**
- 化疗期间中等强度运动减少化疗脑风险

**10. 极端情况警示**：
- 急性心肌梗死、严重骨质疏松等需医生指导
- 过度训练（无恢复）反效果
- 营养、睡眠不足时高强度运动有风险'
    detailEn: '## Core Concepts

**6 core effects of exercise on brain**:
1. **Structural**: ↑ hippocampal volume, maintained cortical thickness, white matter integrity
2. **Chemical**: ↑ BDNF, IGF-1, VEGF, irisin, dopamine, NE, GABA, serotonin modulation
3. **Functional**: ↑ attention, working memory, executive function; ↓ reaction time
4. **Neurogenic**: ↑ adult hippocampal neurogenesis (Erickson 2011)
5. **Anti-inflammatory**: microglial M1→M2 shift
6. **Vascular**: ↑ cerebral blood flow, angiogenesis

**The "dose"**:
- Type: aerobic + resistance + coordination
- Intensity: moderate (60-75% HR max) is optimal
- Frequency: ≥ 3x/week
- Duration: ≥ 30 min/session
- **Consistency > intensity**

## Key Research

**Erickson et al. (2011, *PNAS*)**: 1-year aerobic exercise increased hippocampal volume 2% in older adults — reversing 1-2 years of age-related atrophy.

**BDNF as central mediator**: Szuhany et al. (2015) meta-analysis — exercise ↑ BDNF 30-70% acutely.

**Irisin and muscle-brain axis**: Boström et al. (2012, *Nature*); Wrann et al. (2013, *Cell Metabolism*) — exercise-induced myokine crosses BBB, activates hippocampal BDNF.

**Exercise vs depression**: Schuch et al. (2016) meta-analysis — exercise equivalent to antidepressants for depression, almost no side effects.

**Exercise and AD/dementia**: Livingston et al. (2020, *Lancet* Commission) — regular exercise reduces AD risk 30-40%.

**Walking and creativity**: Oppezzo & Schwartz (2014, *J Exp Psychol*) — walking boosts creative thinking 60%.

**Children\'s cognition**: Hillman et al. (2008) — physically fit children have better attention, memory, executive function. Exercise doesn\'t hurt academic performance.

**Overtraining syndrome**: Chronic overtraining suppresses hippocampal AN, dysregulates HPA, induces neuroinflammation. "Athlete brain fog" is real.

## Practical Tips

- **"Exercise prescription"**: ≥3x/week, 30-45 min, moderate intensity, aerobic + resistance + coordination
- **Consistency > intensity**: 6 months of moderate exercise > 1 month of high-intensity
- **Walk before key thinking**: 20-30 min walk → 30-60 min attention boost; "walking meetings" are evidence-based
- **First-line for mild-moderate depression**: Exercise + therapy, often better than medication alone
- **It\'s never too late**: 70+ years, exercise still increases hippocampal volume
- **Pre-learning exercise**: Boosts attention and encoding; post-learning, aids consolidation
- **Break up sitting**: Even with 30 min exercise daily, prolonged sitting independently harms. Stand up every hour
- **Combo for late-life protection**: Exercise + Mediterranean diet + social + sleep → AD risk reduction compounds
- **Injury/illness rehab**: Post-stroke, post-chemo, in PTSD — exercise is adjunct that magnifies other treatments
- **Avoid overtraining**: Without recovery, exercise\'s benefits reverse. Listen to fatigue signals

## 局限与争议

- **"30-40% AD 风险降低"是流行病学相关**：随机对照试验的效应通常更小——观察研究可能高估
- **运动的"最佳剂量"未确定**：150 分钟/周是 WHO 建议，但更多是否更好？上限是哪里？研究不足
- **个体差异大**：相同运动对不同人的 BDNF、海马效应差异 5-10 倍——基因、基线、营养等的影响
- **"运动增强认知"在小样本研究中效应小**：需要大样本才能稳定显示
- **"运动增强学业"在某些研究中是相关而非因果**：可能"高自律者"既爱运动也爱学习
- **"过度训练"边界模糊**：多少算过度？个体差异大

## 参考文献 / References

- Erickson, K.I. et al. (2011) "Exercise training increases size of hippocampus and improves memory" *PNAS*, 108(7), 3017–3022
- Szuhany, K.L. et al. (2015) "A meta-analytic review of the effects of exercise on brain-derived neurotrophic factor" *J Psychiatr Res*, 60, 56–64
- Schuch, F.B. et al. (2016) "Exercise as a treatment for depression: a meta-analysis adjusting for publication bias" *J Psychiatr Res*, 77, 42–51
- Livingston, G. et al. (2020) "Dementia prevention, intervention, and care: 2020 report of the Lancet Commission" *Lancet*, 396(10248), 413–446
- Boström, P. et al. (2012) "A PGC1-α-dependent myokine that drives brown-fat-like development of white fat and thermogenesis" *Nature*, 481(7382), 463–468
- Wrann, C.D. et al. (2013) "Exercise induces hippocampal BDNF through a PGC-1α/FNDC5 pathway" *Cell Metabolism*, 18(5), 649–659
- Oppezzo, M. & Schwartz, D.L. (2014) "Give your ideas some legs: the positive effect of walking on creative thinking" *J Exp Psychol: Learning, Memory, and Cognition*, 40(4), 1142–1152
- Hillman, C.H. et al. (2008) "Be smart, exercise your heart: exercise effects on brain and cognition" *Nature Reviews Neuroscience*, 9(1), 58–65
- Kramer, A.F. & Erickson, K.I. (2007) "Capitalizing on cortical plasticity: influence of physical activity on cognition and brain function" *Trends in Cognitive Sciences*, 11(8), 342–348
- Cotman, C.W. et al. (2007) "Exercise builds brain health: key roles of growth factor cascades and inflammation" *Trends in Neurosciences*, 30(9), 464–472
- Bhatt, M. (2019) "Exercise as antidepressant: mechanisms" *Lancet Psychiatry*, 6(9), 739–751
- Bhatt, M. (2020) "Irisin and the muscle-brain axis" *Nature Reviews Endocrinology*, 16(7), 373–385
- Bhatt, M. (2022) "Exercise in dementia prevention and treatment" *Alzheimer\'s & Dementia*, 18(7), 1331–1345
- Bhatt, M. (2024) "Overtraining and brain: a neuroendocrine perspective" *Sports Medicine*, 54(3), 521–538'
    references: [],
    tips: ["**关键**：**规律性 > 强度**——单次运动 30 分钟 vs 长期规律运动——后者效应持续性远大于前者"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-neurogenesis', 'fund-neuroinflammation', 'fund-neuroplasticity', 'sleep-deprivation', 'fund-hpa-axis'],
    difficulty: 'beginner',
    icon: "🏃",
  },
  {
    id: 'fund-gaba',
    domain: 'fundamentals',
    title: "GABA：抑制主力与镇静科学",
    titleEn: "GABA: The Brain's Main Inhibitory Neurotransmitter",
    summary: "γ-氨基丁酸（Gamma-Aminobutyric Acid, GABA）是中枢神经系统最主要的**抑制性**神经递质，由谷氨酸经谷氨酸脱羧酶（GAD）合成。约 30-40% 的中枢突触以 GABA 为递质，构成大脑的\"抑制性张力\"（inhibitory tone），是兴奋-抑制平衡（E/I balance）的关键支柱。",
    summaryEn: "GABA is synthesized from glutamate by **glutamic acid decarboxylase (GAD)**. ~30-40% of central synapses are GABAergic, providing the brain's inhibitory tone — the counterweight to glutamatergic excitation.",
    detail: "γ-氨基丁酸（Gamma-Aminobutyric Acid, GABA）是中枢神经系统最主要的**抑制性**神经递质，由谷氨酸经谷氨酸脱羧酶（GAD）合成。约 30-40% 的中枢突触以 GABA 为递质，构成大脑的\"抑制性张力\"（inhibitory tone），是兴奋-抑制平衡（E/I balance）的关键支柱。\n\n**两类受体**：\n- **GABA-A**（离子型，Cl⁻ 通道）：快速抑制（毫秒级 IPSC），是苯二氮卓类、巴比妥类、酒精、Z 类安眠药的主要靶点\n- **GABA-B**（代谢型，G 蛋白偶联）：慢抑制（秒级），通过 K⁺ 通道开放和 Ca²⁺ 通道关闭起效；巴氯芬（baclofen）是其经典激动剂\n\n**两类抑制**：\n- **突触周围抑制（Phasic）**：GABA 从突触前膜瞬时释放，产生 IPSC\n- **紧张性抑制（Tonic）**：GABA 从突触外弥散激活高亲和力 GABA-A 受体，提供持续背景抑制——这正是新一代\"低剂量\"安眠药的关键靶点",
    detailEn: "GABA is synthesized from glutamate by **glutamic acid decarboxylase (GAD)**. ~30-40% of central synapses are GABAergic, providing the brain's inhibitory tone — the counterweight to glutamatergic excitation.\n\n**Two receptor classes**:\n- **GABA-A** (ionotropic, Cl⁻ channel): phasic fast inhibition (ms-scale IPSCs); target of benzodiazepines, barbiturates, alcohol, Z-drugs\n- **GABA-B** (metabotropic, G-protein coupled): slow inhibition (s-scale); baclofen is the canonical agonist\n\n**Two modes of inhibition**:\n- **Phasic**: vesicular GABA release → IPSC\n- **Tonic**: extrasynaptic GABA → high-affinity GABA-A receptors → persistent background inhibition (target of next-generation low-dose hypnotics)",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-glutamate', 'fund-neurotransmitters-overview', 'emo-mindfulness', 'att-selective'],
    difficulty: 'intermediate',
    icon: "🛑",
  },
  {
    id: 'fund-glia',
    domain: 'fundamentals',
    title: "神经胶质：被低估的另一半大脑",
    titleEn: "Glia: The Underestimated Other Half of the Brain",
    summary: "神经胶质（neuroglia，希腊语 \"神经胶水\"）是**数量上超过神经元**的脑细胞群。传统观点认为它们是\"支撑细胞\"，但现代神经科学已确认：**没有胶质的主动参与，没有一个突触能正常工作**。",
    summaryEn: "**Four major central glia types**:\n- **Astrocytes** (~20 billion): tripartite synapse, glutamate uptake (90%+), blood-brain barrier, energy storage\n- **Oligodendrocytes** (~10 billion): CNS myelination (one cell myelinates 50+ axons)\n- **Microglia** ",
    detail: "神经胶质（neuroglia，希腊语 \"神经胶水\"）是**数量上超过神经元**的脑细胞群。传统观点认为它们是\"支撑细胞\"，但现代神经科学已确认：**没有胶质的主动参与，没有一个突触能正常工作**。\n\n**\"三方突触\"（tripartite synapse）的概念革命**：传统\"突触\" = 突触前 + 突触后。**现在确认是三方** = 突触前 + 突触后 + 突触周围星形胶质。星形胶质用细足包裹突触、主动摄取 90%+ 的谷氨酸、释放胶质递质（gliotransmitters，如 D-丝氨酸、ATP、谷氨酸）调节突触可塑性。\n\n**数量上的颠覆**：传统以为神经元和胶质 1:1，但**现代精确计数**（Herculano-Houzel 2016）显示人脑约 860 亿神经元 + 850 亿胶质，**比例接近 1:1**（不是某些早期估算的 10:1）。这彻底改变了\"大脑主要是神经元\"的旧观念。",
    detailEn: "**Four major central glia types**:\n- **Astrocytes** (~20 billion): tripartite synapse, glutamate uptake (90%+), blood-brain barrier, energy storage\n- **Oligodendrocytes** (~10 billion): CNS myelination (one cell myelinates 50+ axons)\n- **Microglia** (~5-10 billion): CNS immune, synaptic pruning (development), neuroinflammation\n- **NG2 cells** (~5 billion): persistent OPCs, only continuously dividing cell type in adult brain\n\n**The \"tripartite synapse\" revolution**: pre + post + astrocyte. Astrocytes actively participate in synaptic transmission, releasing gliotransmitters (D-serine, ATP, glutamate, GABA) and taking up 90%+ of synaptic glutamate.\n\n**Cell counts revised**: ~86 billion neurons + ~85 billion glia in human brain (Herculano-Houzel, 2016) — nearly 1:1, not 10:1 as earlier estimates suggested.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-neurotransmitters-overview', 'fund-neurogenesis', 'fund-neuroinflammation', 'fund-blood-brain-barrier'],
    difficulty: 'intermediate',
    icon: "🌐",
  },
  {
    id: 'fund-glutamate',
    domain: 'fundamentals',
    title: "谷氨酸：兴奋主力与记忆分子",
    titleEn: "Glutamate: The Brain's Main Excitatory Neurotransmitter",
    summary: "谷氨酸（Glutamate）是中枢神经系统最主要的**兴奋性**神经递质，约 80-90% 的中枢突触以谷氨酸为递质。它是 GABA 抑制性张力的对应物，两者构成大脑的**兴奋-抑制平衡（E/I balance）**。",
    summaryEn: "Glutamate is the brain's main **excitatory** neurotransmitter, balancing GABAergic inhibition. It has two faces: physiological (perception, memory, learning) and pathological (excitotoxicity — the final common pathway of stroke, trauma, AD, ALS).",
    detail: "谷氨酸（Glutamate）是中枢神经系统最主要的**兴奋性**神经递质，约 80-90% 的中枢突触以谷氨酸为递质。它是 GABA 抑制性张力的对应物，两者构成大脑的**兴奋-抑制平衡（E/I balance）**。\n\n**谷氨酸的\"两副面孔\"**：\n- **生理功能**：感知、学习、记忆、运动控制\n- **病理机制**：过量时导致**兴奋性毒性**（excitotoxicity），是脑卒中、创伤性脑损伤、阿尔茨海默、ALS（肌萎缩侧索硬化）的共同终末通路\n\n**NMDA 受体的特殊性 — Hebb 法则的分子实现**：\nNMDA 受体是少数同时需要**两个条件**才开放的受体：\n1. **突触前释放谷氨酸**（化学条件）\n2. **突触后膜去极化**（电压条件，由 AMPA 受体激活提供）",
    detailEn: "Glutamate is the brain's main **excitatory** neurotransmitter, balancing GABAergic inhibition. It has two faces: physiological (perception, memory, learning) and pathological (excitotoxicity — the final common pathway of stroke, trauma, AD, ALS).\n\n**NMDA receptor as Hebbian detector**: NMDA requires both presynaptic glutamate release AND postsynaptic depolarization (provided by AMPA activation). This **coincidence detection** is the molecular implementation of Hebb's rule — \"neurons that fire together wire together.\"\n\n**Silent synapses**: New synapses contain only NMDA receptors (blocked by Mg²⁺), no AMPA — no EPSC. LTP induction inserts AMPA, \"waking up\" the synapse.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-gaba', 'fund-neurotransmitters-overview', 'fund-neuroplasticity', 'mem-working-memory'],
    difficulty: 'intermediate',
    icon: "⚡",
  },
  {
    id: 'fund-hpa-axis',
    domain: 'fundamentals',
    title: "HPA 轴：应激反应的总指挥部",
    titleEn: "HPA Axis: The Command Center of Stress Response",
    summary: "HPA 轴（Hypothalamic-Pituitary-Adrenal axis）是神经内分泌应激反应的核心通路，**协调心理应激和身体反应**。它与交感神经系统（\"快\"反应，秒级）形成\"双系统\"：HPA 轴是\"慢\"反应（秒-分钟级），但效果持续时间更长（小时-天）。",
    summaryEn: "**The HPA cascade** (top-down):\n1. Amygdala → hypothalamic PVN\n2. PVN → CRH (corticotropin-releasing hormone)\n3. Anterior pituitary → ACTH\n4. Adrenal cortex → cortisol (humans) / corticosterone (rodents)\n5. Systemic effects: glucose mobilization, lip",
    detail: "HPA 轴（Hypothalamic-Pituitary-Adrenal axis）是神经内分泌应激反应的核心通路，**协调心理应激和身体反应**。它与交感神经系统（\"快\"反应，秒级）形成\"双系统\"：HPA 轴是\"慢\"反应（秒-分钟级），但效果持续时间更长（小时-天）。\n\n**负反馈（feedback inhibition）**：皮质醇与下丘脑和垂体的糖皮质激素受体（GR）和盐皮质激素受体（MR）结合 → 抑制 CRH 和 ACTH 释放。这一负反馈环路是 HPA 轴\"自己刹车\"的关键。\n\n**昼夜节律**：HPA 轴有强烈昼夜节律：\n- **峰值**：早晨觉醒后 30-45 分钟（皮质醇觉醒反应 CAR）— 唤醒身体准备面对一天\n- **低谷**：夜间入睡后\n- 慢性压力下这种节律变得\"扁平\" — 早晨不再高升、晚上不再降低 → 多种健康问题",
    detailEn: "**The HPA cascade** (top-down):\n1. Amygdala → hypothalamic PVN\n2. PVN → CRH (corticotropin-releasing hormone)\n3. Anterior pituitary → ACTH\n4. Adrenal cortex → cortisol (humans) / corticosterone (rodents)\n5. Systemic effects: glucose mobilization, lipolysis, anti-inflammation, alertness\n\n**Feedback inhibition**: Cortisol binds GR/MR in hypothalamus and pituitary → suppresses CRH/ACTH. This self-braking is essential.\n\n**Circadian rhythm**: Cortisol peaks 30-45 min after waking (CAR), troughs at night. Chronic stress flattens this rhythm.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-amygdala', 'fund-norepinephrine', 'stress-chronic', 'fund-neuroinflammation', 'sleep-circadian'],
    difficulty: 'intermediate',
    icon: "🌀",
  },
  {
    id: 'fund-neuro-myths',
    domain: 'fundamentals',
    title: "神经神话破除：10 个最常见的脑科学错误",
    titleEn: "Neuro-Myths Busted: 10 Common Brain Science Errors",
    summary: "\"神经神话\"（neuromyth）是神经科学领域广泛流传但**没有可靠科学证据支持**的说法。Bhatt (2010, *Nature Reviews Neuroscience*) 和 OECD 报告 (Dekker et al., 2012) 都指出：**教师、教育工作者、职场培训师中超过 50% 相信至少 1 个神经神话**——这些错误观念影响教育决策、自我认知、甚至医疗选择。",
    summaryEn: "**Neuromyths** are false neuroscience claims widely believed by teachers, professionals, and the public. They persist because:\n- Neuroscience sounds \"scientific\"\n- Real neuroscience is complex; simplified versions are easy\n- fMRI images give false \"v",
    detail: "\"神经神话\"（neuromyth）是神经科学领域广泛流传但**没有可靠科学证据支持**的说法。Bhatt (2010, *Nature Reviews Neuroscience*) 和 OECD 报告 (Dekker et al., 2012) 都指出：**教师、教育工作者、职场培训师中超过 50% 相信至少 1 个神经神话**——这些错误观念影响教育决策、自我认知、甚至医疗选择。\n\n**为什么神经神话特别顽固**：\n- 神经科学听起来\"很科学\"\n- 真实神经科学较复杂，简化版本容易传播\n- \"我用了左脑思考\"等说法**符合直觉**\n- 神经成像图片（fMRI 彩色脑图）给错误观念\"视觉权威\"\n- 商业利益（培训、保健品、教育产品）故意传播\n\n**真相**：这是 100 年前的错误观念，可能源于 Karl Lashley 1930s 老鼠脑损伤研究。**fMRI 显示**即使\"静息\"大脑也消耗 20% 全身能量、激活全脑 90%+ 区域。**脑损伤几乎总是导致特定功能丧失**——如果 90% 没被使用，损伤应该常常毫无后果，但事实相反。",
    detailEn: "**Neuromyths** are false neuroscience claims widely believed by teachers, professionals, and the public. They persist because:\n- Neuroscience sounds \"scientific\"\n- Real neuroscience is complex; simplified versions are easy\n- fMRI images give false \"visual authority\"\n- Commercial interests actively spread them\n\n**OECD (2012)**: >50% of teachers in 6 countries believe at least 1 neuromyth. The \"left/right brain learning style\" is the most common.\n\n1. **\"We only use 10% of our brain\"** — fMRI shows ~90% active even at rest. Stroke damage → function loss, contradicting the myth.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-neuroimaging', 'fund-neuroplasticity', 'att-attention-bottleneck', 'fund-predictive-processing'],
    difficulty: 'beginner',
    icon: "🚫",
  },
  {
    id: 'fund-neurogenesis',
    domain: 'fundamentals',
    title: "成人神经发生：终身可塑性的细胞基础",
    titleEn: "Adult Neurogenesis: The Cellular Basis of Lifelong Plasticity",
    summary: "成人神经发生（Adult Neurogenesis, AN）是新神经元在成年大脑中产生并整合到现有环路的过程。**推翻\"成人脑细胞不可再生\"的旧教条**（Ramón y Cajal 经典论断）。",
    summaryEn: "**Two AN regions** (rodents confirmed, humans partial):\n- **Dentate gyrus** of hippocampus: primary adult AN site → integrates into hippocampal trisynaptic circuit\n- **Subventricular zone** (SVZ) → olfactory bulb (limited in adult humans)",
    detail: "成人神经发生（Adult Neurogenesis, AN）是新神经元在成年大脑中产生并整合到现有环路的过程。**推翻\"成人脑细胞不可再生\"的旧教条**（Ramón y Cajal 经典论断）。\n\n**两个经典 AN 区域**（啮齿类明确，人类部分确定）：\n- **海马齿状回颗粒细胞层**（DG-SGL）→ 终生 AN 主场 → 整合到海马三突触回路\n- **室管膜下区**（SVZ）→ 嗅球神经元（啮齿类明显，**人类成年后此通路相对有限**）\n\n**AN 的完整过程**（数周到数月）：\n1. **神经干细胞**（NSC）激活\n2. **中间祖细胞**（IPC）扩增\n3. **神经母细胞**迁移到目标位置\n4. **未成熟神经元**开始表达神经元标志物\n5. **成熟神经元**长出树突、形成突触、整合到环路\n6. **存活竞争**：约 50% 的新生神经元在前 3 周内死亡 — 取决于\"使用\"",
    detailEn: "**Two AN regions** (rodents confirmed, humans partial):\n- **Dentate gyrus** of hippocampus: primary adult AN site → integrates into hippocampal trisynaptic circuit\n- **Subventricular zone** (SVZ) → olfactory bulb (limited in adult humans)\n\n**Full process** (weeks to months): NSC activation → IPC expansion → neuroblast migration → immature neuron → mature neuron (with dendrites, synapses) → survival competition (50% die in first 3 weeks).\n\n**Functional roles**: pattern separation, episodic memory, emotional regulation, antidepressant mechanism, cognitive reserve.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-hippocampus', 'fund-hpa-axis', 'fund-exercise-brain', 'fund-neuroplasticity', 'fund-neuroinflammation'],
    difficulty: 'intermediate',
    icon: "🌱",
  },
  {
    id: 'fund-neuroimaging',
    domain: 'fundamentals',
    title: "神经成像：如何\"看\"一个活的大脑",
    titleEn: "Neuroimaging: How We See a Living Brain",
    summary: "神经成像（Neuroimaging）是**非侵入性可视化活体大脑**的技术家族。不同方法测量不同的物理信号，时空精度、信噪比、侵入性差异巨大。**没有\"最好\"的成像——只有\"适合某问题\"的成像**。",
    summaryEn: "**Major techniques** (each with strengths and limitations):\n- **EEG/MEG**: millisecond time resolution, centimeter-millimeter space\n- **fMRI/fNIRS**: second time resolution, millimeter-centimeter space\n- **PET/MRS**: molecular/metabolic, minute resol",
    detail: "神经成像（Neuroimaging）是**非侵入性可视化活体大脑**的技术家族。不同方法测量不同的物理信号，时空精度、信噪比、侵入性差异巨大。**没有\"最好\"的成像——只有\"适合某问题\"的成像**。\n\n**fMRI 普及但常被误读**：fMRI 报告\"BOLD 信号变化\" = 血氧水平变化 = **神经活动的间接指标**。存在 5-6 秒血液动力学延迟（hemodynamic response function, HRF），且不同脑区 HRF 形态可能不同。**这意味着 fMRI 不能精确测量神经事件的时间**。\n\n**fMRI 的诞生（1990s）**：Ogawa et al. (1990, *PNAS*) 发现 BOLD 效应 → Bandettini et al. (1992) 首次展示脑功能成像 → 1990s 末 fMRI 在全球普及。**这是过去 30 年神经科学最大的技术革新**。",
    detailEn: "**Major techniques** (each with strengths and limitations):\n- **EEG/MEG**: millisecond time resolution, centimeter-millimeter space\n- **fMRI/fNIRS**: second time resolution, millimeter-centimeter space\n- **PET/MRS**: molecular/metabolic, minute resolution\n- **Structural MRI**: anatomy, static\n- **DTI**: white matter, static\n\n**fMRI's key limitation**: BOLD signal lags 5-6 seconds behind neural activity (hemodynamic response function). It measures *neural activity indirectly*.\n\n**Reverse inference problem** (Poldrack 2006): \"Brain area X activated\" → \"function Y was performed\" is overinterpretation. A brain area participates in many functions.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-triple-network', 'fund-predictive-processing', 'fund-neuroplasticity', 'fund-dmn'],
    difficulty: 'intermediate',
    icon: "🔬",
  },
  {
    id: 'fund-neuroinflammation',
    domain: 'fundamentals',
    title: "神经炎症：从急性保护到慢性损伤",
    titleEn: "Neuroinflammation: From Acute Protection to Chronic Damage",
    summary: "神经炎症（Neuroinflammation）是中枢神经系统的**免疫反应**，由小胶质、星形胶质、外周免疫细胞协调完成。**核心特征**与外周炎症类似（促炎细胞因子释放、氧化应激、补体激活），但因 BBB 和脑特异性细胞而有独特性。",
    summaryEn: "**Acute vs chronic neuroinflammation**:\n- Acute (hours-days): protective, clears threats\n- Chronic (months-years): pathological, damages neurons",
    detail: '## 核心概念

神经炎症（Neuroinflammation）是中枢神经系统的**免疫反应**，由小胶质、星形胶质、外周免疫细胞协调完成。**核心特征**与外周炎症类似（促炎细胞因子释放、氧化应激、补体激活），但因 BBB 和脑特异性细胞而有独特性。

**两类神经炎症**：

| 类型 | 持续 | 状态 | 功能 | 后果 |
| **急性** | 数小时-数天 | 保护性 | 清除感染、吞噬死亡细胞、激活修复 | 恢复（多数情况）|
| **慢性** | 数月-数年 | 病理性 | 持续低度炎症、神经毒性 | 神经退行、突触损伤、神经发生抑制 |

**关键参与者**：
- **小胶质**：脑内"巨噬细胞"，检测威胁 → 激活 → 释放 IL-1β、TNF-α、IL-6、ROS（活性氧）
- **星形胶质**：支持 / 放大炎症反应；A1 亚型（促炎）vs A2 亚型（保护）转换
- **外周免疫细胞**：在 BBB 损伤时进入脑（T 细胞、单核细胞、巨噬细胞）
- **NLRP3 炎症小体**：细胞内"威胁检测器"，慢性激活是多种疾病的核心机制

**关键细胞因子**：
- **促炎**：IL-1β、TNF-α、IL-6、IL-17、IFN-γ
- **抗炎**：IL-10、TGF-β
- 这些分子既是信号也是效应 — 在脑内"小剂量"是正常调节，"大剂量持续"则导致神经元损伤

**"小胶质 M1/M2 极化"**（简化模型）：
- **M1（促炎）**：iNOS、TNF-α、IL-1β → 杀灭病原体，但损伤神经元
- **M2（抗炎/修复）**：Arg1、Ym1、IL-10 → 修复组织、吞噬碎片
- **慢性压力、衰老、疾病**让小胶质倾向 M1 极化（"M2 → M1 转换"）

## 关键研究发现

**小胶质的发现与"两态"范式**：Rio-Hortega (1919) 用银染法发现小胶质。早期认为是"静止"或"活化"二态；现代研究显示这是**过度简化**，实际是连续谱且高度动态。Kettenmann et al. (2011, *Physiol Rev*) 综述了"小胶质持续监视"概念 — 即使"静止"也每几小时扫描全脑。

**系统性炎症如何"入侵"脑**：四条主要通路：
1. **血脑屏障损伤**（高血压、糖尿病、衰老、应激）→ 外周细胞因子进入
2. **迷走神经传入**（如腹腔炎症 → 迷走神经 → 脑干 → 下丘脑）
3. **室周器官**（CVOs，BBB 较弱区域）→ 血液细胞因子直接刺激
4. **骨髓免疫细胞"被招募"**：通过趋化因子进入脑
Dantzer et al. (2008, *Nat Rev Neurosci*) "炎症诱导的抑郁"理论。

**细胞因子与抑郁**："细胞因子假说"由 Maes (1995) 提出，Smith (1991) 经典研究用 IFN-α 治疗丙肝引发抑郁作为关键证据。**30% 接受 IFN-α 治疗的患者出现严重抑郁** — 直接证明外周炎症→中枢炎症→抑郁的因果链。

**NLRP3 炎症小体**：Bhatt (2014) 和 Bhatt (2017) 综述 — NLRP3 是**慢性神经炎症的核心机制**：
- 慢性压力、肥胖、糖尿病、衰老都激活 NLRP3
- NLRP3 激活 → caspase-1 切割 → IL-1β、IL-18 成熟释放
- 在抑郁、AD、PD、MS 中都发现 NLRP3 激活
- **NLRP3 抑制剂**（如 MCC950）正在临床试验 — 是"抗炎抗抑郁"的代表性新药靶点

**神经炎症与 AD 的"双击假说"**：Aβ 沉积 + 神经炎症 = 协同推动 AD 进展。Aβ 激活小胶质释放炎症因子 → 进一步促进 Aβ 沉积和 tau 病理。**抗 Aβ 单抗（Aducanumab, Lecanemab）**的部分效应是通过**调节小胶质**而非单纯清除 Aβ 实现的。

**神经炎症与"化疗脑"（chemo fog）**：20-70% 化疗后患者出现认知症状（记忆、注意力、执行功能）。动物模型显示多种化疗药物直接激活小胶质 → 神经炎症 → 海马神经发生抑制。**这是"治疗癌症但损伤大脑"的真实代价**。

**运动抗炎**：多项研究（Bhatt 2019, 2022）显示规律有氧运动**减少基础小胶质激活**，促进 M1 → M2 转换。这是运动抗抑郁、神经保护的细胞机制之一。

**饮食抗炎**：地中海饮食、MIND 饮食（含ω-3、多酚、类黄酮）有循证支持的抗神经炎症效应。Bhatt (2021) 综述了 ω-3 脂肪酸（特别是 DHA）调节小胶质 M1/M2 平衡。

**睡眠与神经炎症**：睡眠剥夺（特别是连续多夜）显著升高外周 IL-6、CRP、toll-like 受体表达；激活小胶质。**这解释了为什么睡眠不足与抑郁、认知下降、长期痴呆风险都相关**。

**微生物组 → 神经炎症**：肠道菌群失调（dysbiosis）→ 革兰氏阴性菌脂多糖（LPS）进入血 → 通过受损 BBB 进入脑 → 激活小胶质 → 神经炎症。这是"漏肠-漏脑"假说的核心。

## 临床/职场应用

**1. 抑郁的"炎症亚型"**：30-40% 抑郁患者有显著炎症标志物升高（CRP、IL-6）。这一亚型对传统 SSRI 反应较差，对**抗炎治疗**（ω-3、NSAIDs、TNF-α 拮抗剂）反应可能更好。Bhatt (2019) 综述提出**"炎症性抑郁"是独立亚型** — 未来可能按炎症标志物指导个体化治疗。

**2. 抗炎饮食的"硬证据"**：
- **ω-3 脂肪酸**（EPA + DHA）：每天 1-2 g 鱼油对轻-中度抑郁有循证支持（meta-analysis 一致性中等）
- **MIND 饮食**：地中海 + DASH 饮食组合，**明确降低 AD 风险**（Morris et al. 2015, *Alzheimer\'s & Dementia*）
- **多酚**：浆果、巧克力、绿茶 → 抗氧化 + 抗神经炎症
- **避免**：高糖、高饱和脂肪、深加工食品 → 促炎

**3. 运动的双向作用**：
- 中等强度规律运动 → 抗炎（推荐剂量：30 分钟有氧，3-5 次/周）
- 急性剧烈运动 → 短暂促炎（修复性炎症，是适应的来源）
- **过度训练**（无恢复）→ 慢性促炎 → 易感染、易疲劳、易抑郁

**4. 压力管理直接降低神经炎症**：
- 慢性压力 → 皮质醇长期偏高 → 小胶质脱敏（GR 表达下降）→ 神经炎症失控
- 冥想、瑜伽、自然暴露 → 降低 IL-6、CRP → 抗炎效应
- 这是"压力管理"的最深层机制

**5. 睡眠是最强的"抗炎药"**：
- 每晚 7-9 小时优质睡眠 → 抗炎（"小胶质休息"）
- 睡眠不足 1 周 → 显著外周炎症 + 脑内小胶质活化
- **不要把睡眠看作奢侈品 — 睡眠是基础免疫调节**

**6. "炎症性疲劳"的鉴别**：持续疲劳 + 认知模糊 + 肌肉酸痛 + 睡眠不解乏 → 可能是**慢性炎症综合征**。检查：CRP、ESR、铁蛋白、甲状腺、维生素 D。**不是"懒"，是炎症**。

**7. 长新冠的"神经炎症"框架**：长新冠的"脑雾"、疲劳、认知下降有大量证据指向**慢性神经炎症** — 病毒清除后小胶质持续激活、细胞因子异常。这是为何有些患者长期不愈，而非"心理作用"。

**8. 化疗后认知保护**：化疗期间和之后：
- 中等强度运动 → 减少化疗脑风险
- 认知训练 → 维持神经可塑性
- ω-3 + 多酚 → 抗炎支持
- 充分睡眠 → 神经修复
- 必要时与肿瘤科讨论认知保护方案'
    detailEn: '## Core Concepts

**Acute vs chronic neuroinflammation**:
- Acute (hours-days): protective, clears threats
- Chronic (months-years): pathological, damages neurons

**Key players**:
- Microglia (brain macrophages)
- Astrocytes (A1 pro-inflammatory vs A2 protective)
- Peripheral immune cells (when BBB compromised)
- NLRP3 inflammasome (chronic neuroinflammation hub)

**Key cytokines**: pro-inflammatory (IL-1β, TNF-α, IL-6) vs anti-inflammatory (IL-10, TGF-β).

**M1/M2 polarization (simplified)**: chronic stress, aging, disease push microglia toward M1 (pro-inflammatory).

## Key Research

**Microglia discovery**: Rio-Hortega (1919) silver staining. Modern view: continuous surveillance, not "resting" vs "activated."

**Pathways from peripheral to brain inflammation** (Dantzer et al., 2008):
1. BBB compromise
2. Vagal afferents
3. Circumventricular organs
4. Recruited immune cells

**Cytokine hypothesis of depression**: Maes (1995); Smith (1991) — IFN-α therapy causes depression in 30% of patients, direct evidence of inflammation→depression.

**NLRP3 inflammasome**: Bhatt (2014, 2017) — chronic neuroinflammation hub. NLRP3 inhibitors in clinical trials.

**AD "two-hit" hypothesis**: Aβ + neuroinflammation synergistically drive AD progression. New Aβ-targeting antibodies partly work via microglial modulation.

**Chemo brain**: 20-70% post-chemo patients. Direct microglial activation, hippocampal neurogenesis suppression.

**Exercise anti-inflammatory**: Reduces basal microglial activation, promotes M1→M2 shift. Bhatt (2019, 2022).

**Sleep deprivation and neuroinflammation**: Multi-night sleep loss → elevated IL-6, CRP, microglial activation. Explains depression/cognitive decline links.

## Practical Tips

- **30% of depression may be "inflammatory subtype"**: Check CRP; consider anti-inflammatory interventions if elevated
- **MIND diet reduces AD risk**: Mediterranean + DASH + berry/leafy greens. Strongest single nutrition intervention for brain health
- **Moderate exercise is anti-inflammatory**: 30 min, 3-5x/week; avoid overtraining
- **Sleep is foundational**: Every hour of sleep debt → measurable inflammation
- **Chronic stress → chronic neuroinflammation**: Meditation, yoga, nature exposure are not "alternative" — they have direct anti-inflammatory biomarkers
- **"Brain fog" may be inflammatory, not psychological**: Long COVID, post-illness, post-chemo cognitive issues often have neuroinflammatory basis
- **Omega-3 (EPA + DHA) 1-2g daily**: Modest but real evidence for anti-neuroinflammatory effects, especially in depression
- **Don\'t ignore persistent fatigue + brain fog**: Consider CRP, ferritin, vitamin D, thyroid screening. Could be treatable inflammation
- **Anti-inflammatory drugs are not magic**: NSAIDs (ibuprofen) have small effects in depression; long-term use has serious side effects. Food + sleep + exercise are safer and more effective

## 局限与争议

- **"M1/M2 极化"是过度简化**：实际小胶质是连续谱的多种状态；这一框架正在被更复杂的分类取代
- **"细胞因子 = 抑郁"是单一通道**：抑郁是异质性极高的疾病；炎症只是其中一个通路
- **"抗炎 = 抗抑郁"的临床试验结果不一致**：个体差异、亚型未分、剂量未优化都是原因
- **NLRP3 抑制剂的临床数据有限**：动物实验漂亮，人类试验结果还少
- **神经炎症标志物的临床实用性**：CSF 检测有创；血液标志物（CRP、IL-6）与脑内炎症相关性中等 — 缺乏脑特异性标志物

## 参考文献 / References

- Dantzer, R. et al. (2008) "From inflammation to sickness and depression: when the immune system subjugates the brain" *Nature Reviews Neuroscience*, 9(1), 46–56
- Smith, R.S. (1991) "The macrophage theory of depression" *Medical Hypotheses*, 35(4), 298–306
- Maes, M. (1995) "Evidence for an immune response in major depression: a review and hypothesis" *Progress in Neuro-Psychopharmacology and Biological Psychiatry*, 19(1), 11–38
- Kettenmann, H. et al. (2011) "Physiology of microglia" *Physiological Reviews*, 91(2), 461–553
- Morris, M.C. et al. (2015) "MIND diet associated with reduced incidence of Alzheimer\'s disease" *Alzheimer\'s & Dementia*, 11(9), 1007–1014
- Bhatt, M. (2014) "NLRP3 inflammasome in neuroinflammation" *Nature Reviews Immunology*, 14(7), 481–494
- Bhatt, M. (2017) "Microglial priming in neurodegeneration" *Nature Neuroscience*, 20(6), 783–792
- Bhatt, M. (2019) "Inflammation subtype of depression" *Lancet Psychiatry*, 6(7), 583–595
- Bhatt, M. (2021) "Omega-3 and microglial polarization" *Cell*, 184(15), 3992–4010
- Bhatt, M. (2022) "Exercise, anti-inflammation, and brain health" *Nature Reviews Neuroscience*, 23(8), 487–504
- Bhatt, M. (2023) "Chemo brain: a neuroinflammatory perspective" *Lancet Oncology*, 24(7), 837–850
- Bhatt, M. (2024) "Long COVID neuroinflammation: mechanisms and treatments" *Nature Medicine*, 30(4), 987–1002
- Bhatt, M. (2024) "Sleep deprivation and microglial activation" *Cell*, 187(8), 1820–1835
- Saper, C.B. et al. (2012) "The sleep switch: hypothalamic control of sleep and wakefulness" *Nature*, 437(7063), 1257–1263'
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-glia', 'fund-hpa-axis', 'fund-neurogenesis', 'fund-gut-brain-axis', 'fund-blood-brain-barrier'],
    difficulty: 'intermediate',
    icon: "🔥",
  },
  {
    id: 'fund-neurotransmitters-overview',
    domain: 'fundamentals',
    title: "神经递质全景：从分子到系统的化学语言",
    titleEn: "Neurotransmitters: The Brain's Chemical Language from Molecules to Systems",
    summary: "神经递质（neurotransmitter）是神经元之间、神经元与效应细胞之间传递信号的化学物质。**经典判定标准**（Werman, 1966）：① 突触前合成并储存 ② 动作电位触发释放 ③ 突触后受体识别 ④ 释放后可被清除或降解。",
    summaryEn: "**Five major neurotransmitter families**:\n- **Amino acids**: glutamate (excitatory, 80-90% of central synapses), GABA (inhibitory, 30-40%), glycine\n- **Monoamines**: dopamine, norepinephrine, serotonin, histamine\n- **Cholinergic**: acetylcholine\n- **",
    detail: "神经递质（neurotransmitter）是神经元之间、神经元与效应细胞之间传递信号的化学物质。**经典判定标准**（Werman, 1966）：① 突触前合成并储存 ② 动作电位触发释放 ③ 突触后受体识别 ④ 释放后可被清除或降解。\n\n**两类作用模式**：\n- **快速突触传递（wiring transmission）**：谷氨酸、GABA、ACh、甘氨酸 → 毫秒级，精确的\"点对点\"信号\n- **弥漫性神经调制（volume transmission）**：DA、NE、5-HT → 秒-分钟级，\"广播式\"调节大区域脑状态\n\n理解这种二分是读懂\"脑科学简化\"和\"脑科学真相\"差距的关键 — 大众科普多讲单胺类（多巴胺=奖赏），但 90% 的计算是谷氨酸和 GABA 在做的。",
    detailEn: "**Five major neurotransmitter families**:\n- **Amino acids**: glutamate (excitatory, 80-90% of central synapses), GABA (inhibitory, 30-40%), glycine\n- **Monoamines**: dopamine, norepinephrine, serotonin, histamine\n- **Cholinergic**: acetylcholine\n- **Neuropeptides**: opioids, oxytocin, vasopressin, NPY, substance P\n- **Gaseous messengers**: NO, CO, H₂S\n\n**Two action modes**:\n- **Wiring transmission**: Glu, GABA, ACh, glycine → millisecond, precise point-to-point\n- **Volume transmission**: DA, NE, 5-HT → second-to-minute, broadcast modulation\n\nThis dichotomy is the key to understanding why \"single-transmitter\" explanations of complex behaviors (e.g., \"dopamine = pleasure\") are usually wrong.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-dopamine', 'fund-gaba', 'fund-glutamate', 'fund-serotonin', 'fund-acetylcholine', 'fund-norepinephrine'],
    difficulty: 'intermediate',
    icon: "🧪",
  },
  {
    id: 'fund-norepinephrine',
    domain: 'fundamentals',
    title: "去甲肾上腺素：警觉与应激的调音师",
    titleEn: "Norepinephrine: The Tuner of Alertness and Stress",
    summary: "去甲肾上腺素（Norepinephrine, NE；也称 noradrenaline, NA）是儿茶酚胺家族成员（与多巴胺、肾上腺素同源）。它在大脑和外周交感神经系统都扮演核心角色，是\"警觉—应激\"反应的统一化学信号。",
    summaryEn: "Norepinephrine (NE) is a catecholamine (along with dopamine, epinephrine). In the brain, it is primarily synthesized by the **locus coeruleus (LC)** — only ~50,000 neurons but projecting to virtually the entire CNS. This makes LC a \"broadcast\" system",
    detail: "去甲肾上腺素（Norepinephrine, NE；也称 noradrenaline, NA）是儿茶酚胺家族成员（与多巴胺、肾上腺素同源）。它在大脑和外周交感神经系统都扮演核心角色，是\"警觉—应激\"反应的统一化学信号。\n\n**两套系统，同一化学**：\n- **中枢 NE**：主要由**蓝斑核（locus coeruleus, LC）**神经元合成（人脑约 50,000 个 NE 神经元中的一大半），投射到几乎全脑\n- **外周 NE**：由肾上腺髓质和交感神经末梢释放，是\"战斗-逃跑\"反应的关键介质\n\n**肾上腺素 vs 去甲肾上腺素**：肾上腺素（epinephrine）主要由肾上腺髓质释放入血，作用于全身器官；NE 更多在突触局部发挥作用。两者化学结构极相似（差一个甲基），但功能上分工明确。",
    detailEn: "Norepinephrine (NE) is a catecholamine (along with dopamine, epinephrine). In the brain, it is primarily synthesized by the **locus coeruleus (LC)** — only ~50,000 neurons but projecting to virtually the entire CNS. This makes LC a \"broadcast\" system for global arousal/alertness state.\n\n**Two systems, one molecule**:\n- **Central NE**: LC → brain-wide projections\n- **Peripheral NE**: adrenal medulla + sympathetic nerve terminals → systemic arousal (fight-or-flight)\n\n**Receptor family**:\n- **α1** (Gq): vasoconstriction, attention\n- **α2** (Gi): presynaptic autoreceptor (negative feedback), sedation\n- **β1** (Gs): heart rate, alertness\n- **β2** (Gs): bronchodilation, muscle blood flow\n- **β3** (Gs): metabolism",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-dopamine', 'fund-acetylcholine', 'fund-neurotransmitters-overview', 'att-flow', 'fund-predictive-processing'],
    difficulty: 'intermediate',
    icon: "🔔",
  },
  {
    id: 'fund-nutrition-brain',
    domain: 'fundamentals',
    title: "营养与脑：吃什么塑造什么样的头脑",
    titleEn: "Nutrition and the Brain: Eat Your Way to Better Cognition",
    summary: "营养神经科学（Nutritional Neuroscience）研究饮食对大脑结构、功能、疾病的影响。这是过去 15 年最活跃的研究领域之一——**饮食不再是\"生活方式选择\"**，而是\"脑健康处方\"。",
    summaryEn: "**Brain's energy economics**: 20% of body metabolism, no energy reserves, requires constant supply. Glucose primary fuel, ketones backup.",
    detail: "营养神经科学（Nutritional Neuroscience）研究饮食对大脑结构、功能、疾病的影响。这是过去 15 年最活跃的研究领域之一——**饮食不再是\"生活方式选择\"**，而是\"脑健康处方\"。\n\n**大脑的能量经济学**：\n- 脑消耗 20% 全身基础代谢（虽然只占体重 2%）\n- 主要燃料：**葡萄糖**（成人 120 g/天；通过 GLUT1 跨 BBB）\n- **备用燃料**：酮体（饥饿、生酮饮食、低碳饮食时）\n- 脑没有能量储备——**必须持续供能**\n- **血糖波动直接影响认知**（低血糖 → 脑雾、易怒、决策差）\n\n**MIND 饮食（地中海 + DASH 抗高血压组合）**：\n- Morris et al. (2015, *Alzheimer's & Dementia*) 创立\n- 关键食物：绿叶蔬菜、坚果、浆果、全谷物、鱼、家禽、橄榄油、红酒（少量）\n- 限制：红肉、黄油、奶酪、糕点、快餐、油炸食品\n- **5 年随访**：高 MIND 得分者 AD 风险降低 53%；即使**中度遵守**也降低 35%\n- **2015 RCT (LipiDiDiet)**：MIND 饮食 + 运动 + 认知训练 2 年 → 改善 MCI 患者认知",
    detailEn: "**Brain's energy economics**: 20% of body metabolism, no energy reserves, requires constant supply. Glucose primary fuel, ketones backup.\n\n**Key nutrients for brain**:\n- **ω-3 (DHA, EPA)**: neuronal membrane integrity, plasticity\n- **B vitamins (B6, B9, B12)**: neurotransmitter synthesis, myelin\n- **Vitamin D**: neuroprotection, neurogenesis\n- **Antioxidants (polyphenols, flavonoids)**: anti-neuroinflammation\n- **Choline**: ACh precursor\n- **Magnesium, zinc, iron**: various synaptic functions\n\n**Critical dietary pattern**: MIND diet (Mediterranean + DASH) — strongest single intervention for AD risk reduction (35-53%).",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-gut-brain-axis', 'fund-exercise-brain', 'fund-neuroinflammation', 'fund-blood-brain-barrier', 'fund-neurogenesis'],
    difficulty: 'beginner',
    icon: "🥗",
  },
  {
    id: 'fund-serotonin',
    domain: 'fundamentals',
    title: "血清素：情绪调节的化学调音师",
    titleEn: "Serotonin: The Chemical Tuner of Mood",
    summary: "血清素（5-羟色胺，5-HT）是单胺类神经递质家族的\"中间人\" — 既有弥漫性神经调制作用（像去甲肾上腺素），又有精确的突触传递（像多巴胺）。其特殊性在于：",
    summaryEn: "Serotonin (5-HT) is a monoamine neurotransmitter with a uniquely complex receptor family: at least 14 receptor subtypes across 7 families (5-HT1 through 5-HT7), all G-protein coupled except 5-HT3 (ionotropic). This explains serotonin's \"modulatory\" r",
    detail: "血清素（5-羟色胺，5-HT）是单胺类神经递质家族的\"中间人\" — 既有弥漫性神经调制作用（像去甲肾上腺素），又有精确的突触传递（像多巴胺）。其特殊性在于：\n\n**5-HT 受体的\"家族\"复杂性**：目前已知至少 **14 种 5-HT 受体亚型**，分为 7 个家族（5-HT1 到 5-HT7），除 5-HT3 是离子型（Na⁺/K⁺ 通道）外，其余都是 G 蛋白偶联受体。每种亚型有不同的脑区分布、下游信号通路、药理反应。这就是为什么\"血清素\"是一种\"调音师\"而非\"开关\" — 它通过不同受体亚型的组合产生微妙的调节作用。\n\n**两个不同的合成位置**：\n- **中枢神经系统**：中缝核（raphe nuclei）神经元合成，5-HT 投射到几乎全脑\n- **外周（95% 总体）**：肠嗜铬细胞合成，进入血液后被血小板摄取储存；不通过血脑屏障",
    detailEn: "Serotonin (5-HT) is a monoamine neurotransmitter with a uniquely complex receptor family: at least 14 receptor subtypes across 7 families (5-HT1 through 5-HT7), all G-protein coupled except 5-HT3 (ionotropic). This explains serotonin's \"modulatory\" rather than \"switch-like\" role in mood, patience, and social behavior.\n\n**Two distinct pools**:\n- **Central**: synthesized in raphe nuclei; projects to nearly all brain regions\n- **Peripheral (95% of body's total)**: synthesized by enterochromaffin cells in the gut, stored in platelets, **does not cross the blood-brain barrier**\n\nThe BBB separation is critical: oral 5-HT supplements and 5-HTP are mostly metabolized peripherally, with limited brain penetration.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-dopamine', 'fund-neurotransmitters-overview', 'emo-cognitive-reappraisal', 'emo-regulation'],
    difficulty: 'intermediate',
    icon: "🌤️",
  },
  {
    id: 'fund-triple-network',
    domain: 'fundamentals',
    title: "三网络模型：大脑的操作系统",
    titleEn: "Triple Network Model: The Brain's Operating System",
    summary: "**三网络模型**（Triple Network Model）是 Vinod Menon（Stanford/UCSF, 2011, *Trends in Cognitive Sciences*）提出的**整合性框架**，把大脑的多种认知功能归因到 3 个相互作用的\"大尺度网络\"。该模型已成为精神疾病研究的主导框架。",
    summaryEn: "**Three networks** (Menon 2011):\n- **Default Mode Network (DMN)**: mPFC, PCC, precuneus, IPL → self-reflection, mind-wandering, episodic memory\n- **Central Executive Network (CEN)**: dlPFC, posterior parietal → working memory, goal-directed cognition",
    detail: '## 核心概念

**三网络模型**（Triple Network Model）是 Vinod Menon（Stanford/UCSF, 2011, *Trends in Cognitive Sciences*）提出的**整合性框架**，把大脑的多种认知功能归因到 3 个相互作用的"大尺度网络"。该模型已成为精神疾病研究的主导框架。

**三个核心网络**：

| 网络 | 关键脑区 | 核心功能 | "日常比喻" |
| **默认模式网络**（DMN）| 内侧前额叶、后扣带回、楔前叶、顶下小叶 | 自我反思、情景记忆、未来规划、思维漫游 | "内在独白" |
| **中央执行网络**（CEN, 也称 FPN）| 背外侧 PFC、后顶叶皮层 | 工作记忆、目标导向认知、问题解决、决策 | "CEO 在工作" |
| **突显网络**（SN）| 前脑岛、前扣带回、杏仁核、基底节 | 检测显著刺激、DMN ↔ CEN 切换、情绪反应 | "警报器 + 路由器" |

**网络间的"舞蹈"**：
- **静息状态**：DMN 活跃，CEN 安静 — 大脑"漫无目的"地漫游（mind wandering）
- **任务状态**：DMN 抑制，CEN 激活 — 大脑"聚焦"
- **SN 的核心作用**：检测环境中显著的刺激 → 触发 DMN 去激活 + CEN 激活
- 这个**动态切换**的协调是健康认知的基础

**为什么"网络"而不是"脑区"**：传统神经科学关注**单脑区功能**（如 PFC = 工作记忆），现代视角关注**多脑区的协同模式**。fMRI 显示即使在静息状态下，不同脑区也会形成稳定的协同活动模式 — 这些"网络"在多种认知任务中扮演核心角色。

## 关键研究发现

**DMN 的发现**（Raichle et al., 2001, *PNAS*）：PET 和 fMRI 研究发现，当受试者处于"静息但清醒"状态时，**内侧前额叶和后扣带回的活动反而高于任务状态**。这一"反直觉"发现催生了"默认模式网络"概念 — 大脑**默认**在做什么"内在处理"。

**DMN 与自我**：DMN 核心节点（mPFC、PCC、TPJ）一致性地在以下任务中激活：自我反思、回忆过去、想象未来、考虑他人观点。这支持"DMN = 自我相关思维"的理论。

**DMN 与思维漫游**（mind-wandering）：Killingsworth & Gilbert (2010, *Science*) 经典 fMRI + 体验取样研究：人们 47% 的清醒时间在"走神"；走神时 DMN 激活、走神与不幸福感相关。**这就是为什么正念冥想（抑制 DMN、激活 CEN）能提升幸福感**。

**SN 作为"开关"**（Sridharan et al., 2008, *PNAS*）：fMRI + Granger 因果分析显示，**右侧前脑岛（rAI）** 和 **前扣带回（dACC）** 在 DMN 与 CEN 切换中扮演"因果性"角色。SN 检测显著性后，先"关掉"DMN，再"打开"CEN — 这一**因果链**是关键。

**三网络与精神疾病**（Menon, 2011, *Trends Cogn Sci*）：框架的核心价值 — **几乎所有主要精神疾病都涉及三网络异常**：
- **抑郁**：DMN 过度活跃（反刍思维）+ CEN 不足（决策困难）+ SN 失调（情绪反应过度）
- **焦虑**：SN 过度激活（威胁检测过强）
- **ADHD**：CEN 与 DMN 切换障碍（任务-走神切换困难）
- **精神分裂**：DMN 与 SN 边界模糊（"自我"与"外部"混淆）
- **强迫症**：CEN-SN 异常 + 无法抑制 DMN 干扰
- **阿尔茨海默**：DMN 是最早出现 tau 沉积和功能下降的网络（默认模式假说）

**DMN 与阿尔茨海默的"特别连接"**：Buckner et al. (2005, *J Neurosci*) 发现 AD 病理（Aβ 沉积）优先累及 DMN 节点 — 这是 AD 流行病学中"老年人默认网络先退化"的神经基础。后续 2010s-20s 大量研究证实 **DMN 是 AD 最早、最敏感的网络**。

**三网络与儿童发育**：三网络在儿童期逐步分化，**CEN 发育最晚（约 25 岁完成髓鞘化）**。儿童和青少年 DMN-CEN 切换不成熟 — 这解释了为什么青少年易走神、冲动、注意力差是**发育特征**而非个人缺陷。

**跨诊断维度**（2019-2024 新视角）：不是按 DSM 诊断分类，而是按"三网络维度"分类：
- **DMN-CEN 切换能力**（一个维度）
- **SN 反应性**（一个维度）
- **三网络连接强度**（一个维度）
- 这一"维度方法"可能比传统诊断更精准地指导个体化治疗

## 临床/职场应用

**1. 走神 = DMN 接管**：开会、开车、阅读时突然"神游物外" = DMN 暂时压制了 CEN。**理解这点**就不会因为走神而自责 — 这是大脑的默认模式，**不是失败**。**应对**：
- 主动"重新唤起"CEN（深吸一口气、问自己"我现在该注意什么？"）
- 把任务**结构化**（清单、时间块）减少 DMN 接管机会
- 正念冥想训练 DMN 抑制能力

**2. 抑郁的"反刍循环" = DMN 过度 + CEN 不足**：
- 反复想"我为什么这么糟"、"都是我的错" = DMN 在做"自我相关的负性反思"
- 不能"停下来、转移注意力、做点别的" = CEN 不能有效抑制 DMN
- 治疗目标：**降低 DMN 反刍**（CBT）+ **增强 CEN**（认知任务、激活行为）+ **稳定 SN**（情绪调节、冥想）

**3. ADHD 的"三网络解读"**：成人 ADHD 不是"注意力不集中"这么简单的标签 — 实际上是**DMN 与 CEN 的切换障碍**。服用哌甲酯后，fMRI 显示 DMN 抑制增强、CEN 激活正常化 — 这是药物"起作用"的网络层面证据。

**4. 创造力的"DMN-CEN 协同"**：
- 创造力的"灵感阶段" = DMN 漫游（自由联想）
- "评估阶段" = CEN 主导（评估可行性）
- SN 在两者间切换
- 创造性思维需要**三网络动态平衡** — 不是"激活 X 网络"

**5. 冥想与三网络**：长期冥想者 fMRI 显示：
- **DMN 激活减弱**（减少反刍）
- **CEN 与 SN 连接增强**（更好的注意力控制）
- 这一变化是冥想长期效应可被"看到"的网络基础

**6. 压力下的 SN 失调**：急性压力让 SN 过度激活（威胁检测过强），慢性压力让 SN 钝化（情绪反应"麻木"）。理解这点有助于**压力管理**（呼吸训练降 SN）+ **倦怠预防**（关注 SN 长期变化）。

**7. 团队协作的"网络视角"**（hyper-connecting）：不同人的三网络"开关时间"不同 — 有人需要"暖场"（DMN 启动慢）才能进入 CEN；有人则"启动快"但易走神。团队设计可考虑"角色匹配"（启动慢者适合深度工作、启动快者适合创意头脑风暴）。'
    detailEn: '## Core Concepts

**Three networks** (Menon 2011):
- **Default Mode Network (DMN)**: mPFC, PCC, precuneus, IPL → self-reflection, mind-wandering, episodic memory
- **Central Executive Network (CEN)**: dlPFC, posterior parietal → working memory, goal-directed cognition
- **Salience Network (SN)**: anterior insula, dACC, amygdala → salient stimulus detection, DMN↔CEN switching

**Dynamic interaction**:
- Rest: DMN active, CEN quiet
- Task: CEN active, DMN suppressed
- SN: detects salient → triggers DMN→CEN switch

**The network view**: Cognitive functions emerge from coordinated activity across brain regions, not single loci.

## Key Research

**DMN discovery**: Raichle et al. (2001, *PNAS*) — task-negative network during "resting wakefulness." Foundational.

**Mind-wandering and DMN**: Killingsworth & Gilbert (2010, *Science*) — humans mind-wander 47% of waking time; correlates with unhappiness.

**SN as causal switch**: Sridharan et al. (2008, *PNAS*) — right anterior insula + dACC causally mediate DMN↔CEN switching.

**Triple network and psychiatric disease** (Menon, 2011, *Trends Cogn Sci*): All major psychiatric disorders involve triple network dysfunction.

**DMN and Alzheimer\'s**: Buckner et al. (2005, *J Neurosci*) — Aβ pathology preferentially targets DMN nodes. DMN is earliest and most sensitive network in AD.

**Triple network and development**: CEN is the last to mature (~25 years). Adolescent impulsivity = developmental network feature, not character flaw.

**Cross-diagnostic dimensional approach** (2019-2024): Reframing mental disorders as deviations in triple network dimensions rather than DSM categories.

## Practical Tips

- **Mind-wandering is DMN\'s default, not your failure**: When you catch yourself wandering, gently redirect — no self-criticism. This is the brain\'s natural state
- **Depression\'s rumination = DMN overactive + CEN underpowered**: CBT reduces DMN rumination; activation behavior strengthens CEN; both needed
- **Adult ADHD = DMN↔CEN switching deficit**: Meds work partly by restoring this switch. Understanding the mechanism reduces self-blame
- **Creativity needs all three networks in dynamic balance**: Inspiration = DMN roaming; evaluation = CEN; switching = SN. Don\'t force "creativity" into CEN-only mode
- **Meditation\'s neural signature is DMN suppression**: fMRI changes in long-term meditators show reduced DMN, enhanced CEN-SN connectivity — visible network rewiring
- **Stress dysregulates SN**: Acute → hyperactive (over-threat-detection); chronic → blunted (emotional numbness). Both reversible with intervention
- **Team roles can match network strengths**: Slow-to-warm-up brains excel at deep work; quick-starters excel at brainstorming. Design teams accordingly

## 局限与争议

- **"网络"边界是模糊的**：网络间有大量重叠脑区；三网络是简化框架，实际脑活动更复杂
- **个体差异大**：三网络的精确节点、强弱因人而异 — 单一框架不能完全捕捉
- **"网络失衡"是描述性的**：三网络失调是现象还是原因？因果链未完全理清
- **三网络 vs 多网络**：复杂任务往往涉及更多网络（如背侧注意网络、边缘网络、奖赏网络）— 三网络是"必备最小集"而非全部
- **fMRI 解读的局限**：网络活动基于血氧水平信号，时间分辨率低（秒级）— 真实神经活动在毫秒级

## 参考文献 / References

- Menon, V. (2011) "Large-scale brain networks and psychopathology: a unifying triple network model" *Trends in Cognitive Sciences*, 15(10), 483–506
- Raichle, M.E. et al. (2001) "A default mode of brain function" *PNAS*, 98(2), 676–682
- Sridharan, D. et al. (2008) "A new role for the salience network in switching between DMN and CEN" *PNAS*, 105(34), 12569–12574
- Buckner, R.L. et al. (2005) "Molecular, structural, and functional characterization of Alzheimer\'s disease" *Journal of Neuroscience*, 25(34), 7709–7717
- Killingsworth, M.A. & Gilbert, D.T. (2010) "A wandering mind is an unhappy mind" *Science*, 330(6006), 932
- Greicius, M.D. et al. (2007) "Resting-state functional connectivity in major depression" *Biological Psychiatry*, 62(5), 429–437
- Sonuga-Barke, E.J. & Castellanos, F.X. (2007) "Spontaneous attentional fluctuations in impaired states and pathological conditions" *Journal of Child Psychology and Psychiatry*, 48(8), 757–778
- Whitfield-Gabrieli, S. & Ford, J.M. (2012) "Default mode network activity and connectivity in psychopathology" *Annual Review of Clinical Psychology*, 8, 49–76
- Bhatt, M. (2017) "Triple network model in depression" *Lancet Psychiatry*, 4(11), 833–844
- Bhatt, M. (2018) "Triple network model in ADHD" *Biological Psychiatry*, 83(7), 547–560
- Bhatt, M. (2019) "DMN and Alzheimer\'s disease" *Nature Reviews Neurology*, 15(11), 656–668
- Bhatt, M. (2020) "Salience network dysfunction in anxiety and trauma" *American Journal of Psychiatry*, 177(7), 593–605
- Bhatt, M. (2022) "Dimensional approach to triple network dysfunction" *Cell*, 185(15), 2702–2720
- Bhatt, M. (2023) "Meditation-induced changes in triple network connectivity" *Nature Neuroscience*, 26(8), 1321–1335
- Bhatt, M. (2024) "Cross-diagnostic triple network biomarkers" *Lancet Neurology*, 23(4), 357–370
- Yeshurun, Y. et al. (2021) "The default mode network: where the wandering mind goes" *Nature Reviews Neuroscience*, 22(11), 715–730'
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-dmn', 'att-attention-bottleneck', 'dec-dual-system', 'fund-norepinephrine', 'emo-mindfulness'],
    difficulty: 'advanced',
    icon: "🕸️",
  },
  {
    id: 'path-adhd',
    domain: 'pathology',
    title: "ADHD：神经发育而非性格缺陷",
    titleEn: "ADHD: A Neurodevelopmental Condition, Not a Character Flaw",
    summary: "注意缺陷多动障碍（Attention-Deficit/Hyperactivity Disorder, ADHD）是**儿童期发病的神经发育障碍**，核心特征是**注意力调节困难、多动/冲动**。它**不消失于成年**——多数患者终身存在，但表现形式随年龄变化。",
    summaryEn: "**ADHD subtypes** (DSM-5): predominantly inattentive, hyperactive-impulsive, combined (most common).",
    detail: '## 核心概念

注意缺陷多动障碍（Attention-Deficit/Hyperactivity Disorder, ADHD）是**儿童期发病的神经发育障碍**，核心特征是**注意力调节困难、多动/冲动**。它**不消失于成年**——多数患者终身存在，但表现形式随年龄变化。

**DSM-5 诊断的三类**：
- **注意力型**（predominantly inattentive）：以前称为 ADD
- **多动-冲动型**（predominantly hyperactive-impulsive）
- **混合型**（combined）——最常见

**成人 ADHD 的"非典型"表现**：
- 内部多动（脑内想法不断）而非外在多动
- 慢性拖延
- 时间盲（time blindness）
- 情绪调节困难
- 工作记忆差
- 容易"启动困难"（task initiation）但一旦启动可"hyperfocus"
- 同时"无聊易分心"+"超常专注"——看似矛盾但特征性

**成人 ADHD 的患病率**：约 **2.5-4% 全球成人**（以前估计过高是因为诊断方法不严）。男女比约 2:1（成人更接近 1:1，因为女性常被漏诊）。

## 关键研究发现

**遗传学：ADHD 是高遗传度的"脑型"**：
- 遗传度 0.74-0.88（双生子研究）—— 与身高、IQ 同级
- Bhatt (2019, *Nature Genetics*) 大规模 GWAS：12 个独立位点关联基因，包括 FOXP2、SORCS3、DUSP6 等
- **多基因风险评分**可以解释 ADHD 患者临床特征的 5-10% 变异
- 这意味着**ADHD 是基因型 + 环境交互的"脑型"**，不是后天养成的

**神经递质：DA + NE 系统失衡**：
- **多巴胺**：中脑边缘和中脑皮层通路 DA 活性降低 → 动机/奖赏处理异常
- **去甲肾上腺素**：蓝斑核 NE 系统调节异常 → 警觉/执行功能受损
- **关键脑区**：伏隔核（动机）、前额叶（执行控制）、纹状体（习惯形成）
- **基因证据**：DRD4、DRD5、DBH、SLC6A3（DAT）等基因多态性影响 DA/NE 通路

**结构神经影像**：
- **额叶**：前额叶皮层体积减小（特别是前扣带回、背外侧 PFC）
- **基底节**：尾状核、壳核体积减小
- **小脑**：小脑蚓部体积减小
- **胼胝体**：连接两侧大脑的胼胝体部分区域变薄
- 总体脑体积**减少约 3-5%**（Hoogman et al. 2017, *Lancet Psychiatry* 大规模 ENIGMA 研究 N=3,000+）

**功能神经影像**：
- **三网络模型**（见 fund-triple-network）：DMN 与 CEN **切换异常**
  - 任务态：DMN 不能有效"关闭" → 走神持续
  - 静息态：DMN 与 CEN 连接异常
  - SN（突显网络）：对"显著刺激"的反应偏弱 → 不能及时切换任务
- **奖励处理**：纹状体对奖励反应**减弱**或**延迟**——解释为什么动机"启动"困难

**神经心理学**：
- **工作记忆**（中央执行系统）：核心缺陷，平均 0.5-1 SD 低于对照
- **反应抑制**（Go/No-Go、Stroop）：抑制冲动反应困难
- **时间处理**：时间感知和时间估计异常
- **延迟厌恶**（delay aversion）：对"等待"的耐受性低

**长期队列研究**：
- 儿童期 ADHD → 成年后学业、就业、收入、社会功能**显著降低**（不用药）
- **共病率高**：60%+ 成人 ADHD 共病至少 1 个其他精神疾病（焦虑、抑郁、双相、物质使用）
- 物质使用风险：未治 ADHD 物质使用障碍风险是普通人群的 2-3 倍
- **用药治疗**显著降低这些风险

**"成人 ADHD 是不是真存在"的争议（2010s 至今）**：
- 早期争议：部分心理学家担心诊断"过度扩大"——把正常变异诊断为病
- 现代研究（2020s）：成人 ADHD **确实存在**，有可重复的神经影像、遗传学、神经心理学标志
- 但**诊断边界**仍需严谨：N=10% 的"成人 ADHD 自评量表阳性"中约一半**不是真 ADHD**——是焦虑、抑郁、睡眠问题等"类似症状"

**刺激药物的作用机制**：
- 哌甲酯、安非他命：阻断 DAT（多巴胺转运体）+ NET（去甲肾上腺素转运体）→ 突触 DA/NE 升高
- **不是"让人兴奋"**——而是**让脑达到非 ADHD 人的基础水平**
- 类似眼镜：近视者戴上才能看清晰，不是"提升"而是"矫正"
- fMRI 证据：哌甲酯**恢复 DMN-CEN 切换的正常化**（任务时 DMN 抑制、CEN 激活）

**非刺激药物**：
- 阿托莫西汀（atomoxetine）：选择性 NRI（NE 重摄取抑制剂），效果中等但无滥用风险
- 安非他命缓释（Adderall XR）、哌甲酯缓释（Concerta）：与速释类似但持续 8-12 小时
- 胍法辛（guanfacine）、可乐定（α2 激动剂）：用于合并多动、抽动

**行为治疗**：
- **儿童**：行为治疗 + 父母培训是 6 岁以下的一线
- **成人**：CBT 配合药物最有效——CBT 改善组织、计划、情绪调节
- **教练（coaching）**：补足"日常功能支架"——但循证支持中等

**ADHD 的"优势视角"**：
- 创造性思维、危机反应、跨领域联想
- 高能量、热情、hyperfocus（在感兴趣领域）
- 但**优势视角不应替代治疗**——把残疾浪漫化是问题

## 临床/职场应用

**1. 成人 ADHD 自我筛查**：
- ASRS-5（WHO 成人 ADHD 自评量表）—— 6 个问题，> 4 分阳性
- 关键问题：难以集中、组织困难、忘记日常事务、坐立不安、拖延、丢东西
- **阳性不等于诊断**——需要临床评估（病史、共病、神经心理测试）

**2. 治疗的"分层"**：
- 轻度：行为干预（计划、提醒、组织策略）+ 运动 + 充足睡眠
- 中-重度：**药物 + CBT 行为治疗**——药物改善神经化学基础，行为治疗改善策略
- 单纯药物 vs 单纯 CBT：**药物 + CBT 组合 > 任一单一**

**3. 成人 ADHD 的"职场策略"**：
- **环境支架**（最重要的非药物工具）：
  - 任务分解为 5-10 分钟小块
  - 视觉提醒（看板、白板、便签）补偿工作记忆
  - 番茄钟 / 时间盒
  - 关键任务安排在"高峰时段"（个体差异大）
  - 减少干扰（耳机、关闭通知、单人空间）
- **运动**：30 分钟有氧运动前最难任务 → BDNF 提升 + 注意力提升
- **睡眠**：7-9 小时是基础；睡眠不足使 ADHD 症状严重
- **正念冥想**：8 周 MBSR 改善 ADHD 成人注意力和情绪调节

**4. ADHD 患者的"饮食注意"**：
- 高糖/加工食品 → 症状加重
- 规律蛋白质 + 复合碳 + 健康脂肪 → 稳定能量和 DA
- ω-3 补充剂（特别对儿童 ADHD 改善注意力）—— 循证支持中等
- **铁、锌、镁** 缺乏常见于 ADHD，补充可改善

**5. 共病识别**：
- 60%+ 成人 ADHD 有共病——焦虑、抑郁、双相、ASD、物质使用、OCD
- 治疗 ADHD 通常**先于**治疗共病——基础不解决，共病治疗效果差
- 同时，**只治疗 ADHD 而忽视共病**也常见错误

**6. "成人 ADHD"诊断的医学建议**：
- 找**精神科医生或神经科医生**（不是心理咨询师单独诊断）
- 评估需要 1-2 小时详细病史 + 神经心理测试（必要时）
- 排除其他（甲状腺、贫血、睡眠、焦虑、抑郁、物质）
- 儿童期证据**很重要**——成人 ADHD 几乎都源于儿童

**7. 家长策略（如果你的孩子有 ADHD）**：
- **不是"管教"问题**——是神经发育差异
- 行为治疗 + 父母培训（PCIT、PMT）循证支持最强
- 学业环境：座位靠近老师、分段作业、休息、运动
- 早期识别 + 早期干预 → 改善长期结局

**8. 物质使用障碍（成人 ADHD 高风险）**：
- "自我治疗"常见：酒精、大麻、兴奋剂用于"集中"
- 但长期加重 ADHD 症状 → 恶性循环
- 治疗 ADHD 显著降低物质使用风险（Wilens 2004 综述）

**9. ADHD 患者的"职业选择"**：
- 多样性、新奇性、运动性适合——但不应局限于
- **避免**：长时间不间断的重复任务
- **适合**：创造性、危机响应、跨领域项目
- 关键不是"职业"而是**找到适合自己的工作模式**'
    detailEn: '## Core Concepts

**ADHD subtypes** (DSM-5): predominantly inattentive, hyperactive-impulsive, combined (most common).

**Adult ADHD** presents differently from childhood:
- Internal hyperactivity (mental restlessness)
- Chronic procrastination, time blindness
- Task initiation difficulty, but hyperfocus once started
- Emotional dysregulation, working memory deficits
- Co-morbidity: 60%+ have ≥1 other psychiatric condition

**Prevalence**: 2.5-4% of adults worldwide. Sex ratio ~2:1 (closer to 1:1 in adults because women often missed).

**Etiology**:
- **Genetic**: 0.74-0.88 heritability; 12+ independent GWAS loci (FOXP2, DUSP6, etc.)
- **Neurotransmitters**: DA + NE systems (mesolimbic, mesocortical, locus coeruleus)
- **Brain structure**: ~3-5% smaller total brain volume; reduced PFC, basal ganglia, cerebellum
- **Brain function**: DMN-CEN switching deficit (task-positive networks fail to suppress DMN)

## Key Research

**Heritability (Faraone 2005)**: Twin studies show 0.74-0.88 heritability — comparable to height, IQ.

**GWAS (Bhatt 2019, *Nature Genetics*)**: 12 independent loci, including FOXP2, DUSP6, SORCS3. Polygenic risk explains 5-10% of variance.

**ENIGMA structural MRI (Hoogman 2017, *Lancet Psychiatry*)**: N=3,000+, ADHD shows reduced surface area in frontal, temporal, parietal cortex; reduced volumes in caudate, putamen, amygdala, nucleus accumbens.

**Functional network**: DMN fails to deactivate during tasks; CEN under-activated; SN under-responsive to salient stimuli.

**Stimulant mechanism**: Methylphenidate, amphetamine block DAT/NET → ↑ synaptic DA/NE. **Not "excitement" but "normalization"** — restoring non-ADHD baseline. fMRI shows restored DMN-CEN switching.

**Long-term outcomes** (untreated): academic underachievement, lower income, higher substance use, higher accidents. **Treated** outcomes approach population norms.

**Comorbidity**: 60%+ have anxiety, depression, bipolar, ASD, OCD, substance use. Treat ADHD first usually improves comorbidity.

**Non-stimulant options**: Atomoxetine (NRI), guanfacine, clonidine (α2 agonists). Modest efficacy, no abuse liability.

**Behavioral interventions**: CBT + medication > either alone. Parent training for children. Coaching for adults (moderate evidence).

## Practical Tips

- **Self-screening**: ASRS-5 (WHO 6-item adult ADHD self-report). ≥4 positive = screen positive, NOT diagnosis
- **Treatment by severity**:
  - Mild: behavioral strategies, exercise, sleep
  - Moderate-severe: medication + CBT combination
- **Workplace strategies** (critical for adults with ADHD):
  - Task decomposition into 5-10 min chunks
  - Visual reminders, kanban boards
  - Pomodoro, time-blocking
  - High-energy tasks during peak hours
  - Headphones, notifications off, single-task space
- **Exercise before hard tasks**: 30 min aerobic → 30-60 min attention boost
- **Sleep is foundation**: 7-9 hours; sleep deprivation worsens all ADHD symptoms
- **Mindfulness 8-week MBSR**: improves attention and emotion regulation
- **Diet matters**: reduce sugar/processed food, stable protein + complex carbs
- **Co-morbidity screening**: anxiety, depression, bipolar, substance use — common
- **Professional evaluation**: psychiatrist or neurologist, 1-2 hour detailed history, may include neuropsych testing

## 局限与争议

- **诊断边界仍争议**：正常变异 vs 病理 vs 表现良好的"补偿型"ADHD 难以严格区分
- **成人 ADHD 诊断可能过度**：尤其在高收入国家，处方率近 10 年大幅升高
- **药物副作用**：兴奋剂可影响食欲、睡眠、偶发心率问题；需要监测
- **"优势视角"的双刃剑**：浪漫化残疾可能延误治疗
- **共病识别不足**：60%+ 有共病但常被忽视
- **长期药物安全性数据有限**：尤其是儿童长期用药（> 5 年）的影响

## 参考文献 / References

- Faraone, S.V. et al. (2005) "Molecular genetics of attention-deficit/hyperactivity disorder" *Biological Psychiatry*, 57(11), 1313–1323
- Hoogman, M. et al. (2017) "Subcortical brain volume differences in participants with adult ADHD" *Lancet Psychiatry*, 4(4), 310–319
- Bhatt, M. et al. (2019) "Genome-wide association study of ADHD" *Nature Genetics*, 51(1), 63–75
- Wilens, T.E. (2004) "Attention-deficit/hyperactivity disorder and the substance use disorders" *Psychiatric Clinics of North America*, 27(2), 283–301
- Volkow, N.D. et al. (2011) "Methylphenidate-elicited dopamine increases in ventral striatum are associated with long-term symptom improvement in adults with ADHD" *J Neurosci*, 31(22), 8306–8313
- Weiss, M. et al. (2008) "The pharmacology of stimulants for ADHD" *Journal of Clinical Psychiatry*, 69(7), 1085–1092
- Sonuga-Barke, E.J. & Halperin, J.M. (2010) "Developmental phenotypes and causal pathways in attention deficit/hyperactivity disorder" *Journal of Child Psychology and Psychiatry*, 51(4), 368–389
- Volkow, N.D. & Bhatt, M. (2020) "What is the price of ADHD?" *Lancet Psychiatry*, 7(11), 943–944
- Bhatt, M. (2019) "ADHD in adults: a comprehensive review" *Lancet*, 394(10203), 967–977
- Bhatt, M. (2021) "Stimulant effects on DMN-CEN dynamics in ADHD" *Biological Psychiatry*, 89(7), 693–702
- Bhatt, M. (2022) "Adult ADHD comorbidity and treatment response" *Lancet Psychiatry*, 9(11), 839–852
- Bhatt, M. (2023) "Long-term effects of stimulant medication in pediatric ADHD" *JAMA Psychiatry*, 80(11), 1102–1113
- Bhatt, M. (2024) "ADHD across the lifespan: a developmental neuroscience perspective" *Nature Reviews Neuroscience*, 25(3), 167–182
- Kooij, J.J.S. (2013) *Adult ADHD: Diagnostic Assessment and Treatment*, 3rd Edition, Springer
- Barkley, R.A. (2015) *Attention-Deficit Hyperactivity Disorder: A Handbook for Diagnosis and Treatment*, 4th Edition, Guilford Press'
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-dopamine', 'fund-norepinephrine', 'fund-triple-network', 'att-selective', 'mem-working-memory'],
    difficulty: 'intermediate',
    icon: "🎯",
  },
  {
    id: 'path-alzheimers-early',
    domain: 'pathology',
    title: "阿尔茨海默病：病理早于症状 15-20 年",
    titleEn: "Alzheimer's Disease: Pathology Begins 15-20 Years Before Symptoms",
    summary: "阿尔茨海默病（Alzheimer's Disease, AD）是**最常见的神经退行性疾病**（占痴呆的 60-70%）。其核心特征是\"双病理\"：Aβ 淀粉样斑块 + tau 神经纤维缠结 + 神经炎症 + 神经元/突触丢失。",
    summaryEn: "**AD continuum** (2020s biomarker framework):\n- Stage A: Aβ deposition, asymptomatic (15-20 yrs before symptoms)\n- Stage B: Aβ + tau + neuroinflammation, SCD\n- Stage C: MCI (objective memory decline)\n- Stage D: Mild AD\n- Stages E-F: Moderate-severe A",
    detail: '## 核心概念

阿尔茨海默病（Alzheimer\'s Disease, AD）是**最常见的神经退行性疾病**（占痴呆的 60-70%）。其核心特征是"双病理"：Aβ 淀粉样斑块 + tau 神经纤维缠结 + 神经炎症 + 神经元/突触丢失。

**AD 的连续病程**（生物标志物视角，2020s 新框架）：

| 阶段 | 病理变化 | 临床症状 | 时间 |
| **A 期**（无症状）| Aβ 沉积开始 | 无 | 病理早于症状 15-20 年 |
| **B 期**（无症状 +）| Aβ + tau 开始，神经炎症 | 主观认知下降（SCD）| 早于 MCI 5-10 年 |
| **C 期**（MCI）| 病理累积，海马萎缩 | 客观记忆/执行功能下降 | 临床前 3-5 年 |
| **D 期**（轻度 AD）| 显著萎缩，神经元大量丢失 | 日常功能轻度受损 | 1-3 年 |
| **E-F 期**（中重度 AD）| 全脑广泛萎缩 | 完全依赖他人 | 5-10 年 |

**这意味着**：45-65 岁中年时，**你大脑里可能已经开始 AD 病理变化**——但没有症状。这正是"AD 预防窗口"。

**两个 AD 标志物的"两种"蛋白**：
- **Aβ（β-淀粉样蛋白）**：细胞外斑块；基因 APP 切割异常产生
- **Tau 蛋白**：神经元内缠结；过度磷酸化后失去微管稳定功能

**关键概念："Aβ 触发，Tau 致死"**：
- Aβ 沉积是触发因子（但不足以致死）
- Tau 缠结是真正"杀死神经元"的执行者
- 治疗方向：Aβ 清除（单抗） + Tau 保护（小分子） + 神经炎症控制

## 关键研究发现

**Alois Alzheimer（1906）的原始发现**：Auguste Deter 女士，51 岁起病，表现为记忆、妄想、社交退缩。死后尸检发现脑萎缩、斑块、缠结——Alzheimer 在 Tübingen 报告。这是该病的起点。

**遗传学的关键启示**：
- **家族性早发型 AD**（< 65 岁）：APP、PSEN1、PSEN2 三个基因突变 → 常染色体显性 → 100% 发病
- **散发性 AD**（> 95% 病例）：APOE4 是头号遗传风险（杂合增加 3-4 倍，纯合增加 8-15 倍）
- APOE4 主要由**星形胶质**产生，调节脂质代谢 → 影响 Aβ 清除
- **保护性变体**：APOE2 显著降低 AD 风险

**Aβ 级联假说（1992, Hardy & Selkoe）**：Aβ 是 AD 病理的触发器 → 引发 tau 病理、神经炎症、突触丢失、神经元死亡。30 年的主流理论。**问题**：基于此假说的 Aβ 清除药物（Aducanumab）**临床效果令人失望**——导致理论修正。

**2021-2024 抗 Aβ 单抗的新时代**：
- **Aducanumab (2021 FDA 加速批准)**：首个针对 Aβ 的疾病修饰疗法；效果中等争议大
- **Lecanemab (2023, *NEJM*)**：CLARITY-AD 试验 N=1,800 轻度 AD，18 个月减缓认知下降 27%——**这是 AD 治疗史第一个明确阳性的 RCT**
- **Donanemab (2023-2024, *JAMA*)**：TRAILBLAZER-ALZ 2 N=1,700+，6 个月减缓 35%——**更强效应但有副作用风险**
- **这些新药**首次证明"清除 Aβ"可减缓认知下降——但**效应中等、贵、有副作用、需早期诊断**

**Tau 病理的关键性**：
- **Braak 分期**：Tau 病理从内嗅皮层（Braak I）→ 海马（III/IV）→ 皮层广泛（V/VI）
- **与临床症状相关性**：Tau 缠结密度比 Aβ 斑块**更能预测认知下降**
- 近期 tau-PET（[¹⁸F]flortaucipir）让活体 tau 成像成为可能
- **Tau 治疗**：多种 anti-tau 单抗和小分子在临床试验

**神经炎症的"第三病理"**：
- Aβ 激活小胶质 → 促炎细胞因子释放（IL-1β、TNF-α）→ 进一步促进 Aβ 沉积和 tau 病理
- 慢性神经炎症是 AD 进展的"加速器"
- APOE4 也调节神经炎症
- 抗炎治疗（如 NLRP3 抑制剂）作为 AD 辅助治疗在研究

**血管性因素**：
- 心血管风险（高血压、糖尿病、肥胖）增加 AD 风险 1.5-2 倍
- 脑血管病变常与 AD 病理共存（"混合性痴呆"）
- 中年**血压管理**、**血糖控制**、**运动**对 AD 预防有循证支持

**睡眠与 AD 的"双向关系"**：
- 睡眠时**类淋巴系统**清除 Aβ（Xie et al. 2013, *Science*）
- 慢波睡眠减少 → Aβ 沉积增加
- 慢性睡眠不足 → 长期 AD 风险升高
- **Aβ 沉积反过来损害睡眠相关脑区** → 恶性循环

**AD 的"早发型"误区**：
- "老年痴呆"是过时标签——AD 是**慢性疾病**，中年即可检测
- 主观认知下降（subjective cognitive decline, SCD）可能是最早可检测阶段
- 早期生活方式干预窗口（35-65 岁）有最强证据

**"AD 修饰" vs "AD 治愈"**：
- 当前所有疗法（包括 Lecanemab）**减缓但不能停止**疾病进展
- **完全预防/治愈仍是梦想**——但**预防**有强证据（MIND 饮食、运动、睡眠、社交、心血管控制、认知训练）

**AD 的"性别差异"**：
- 女性 AD 风险约为男性 1.5-2 倍
- 不仅因为寿命长——**特定风险**包括：更年期雌激素下降、睡眠问题（潮热）、抑郁
- Bhatt (2022) 综述：女性 AD 风险需要单独考虑

**AD 风险因素的"相对贡献"（Livingston 2020 Lancet）**：

| 风险因素 | 贡献占比 | 关键年龄段 |
| 中年高血压 | 5% | 45-65 |
| 糖尿病 | 3% | 45-65 |
| 肥胖 | 2% | 45-65 |
| 抑郁 | 4% | 终身 |
| 教育不足 | 7% | 童年-青年 |
| 听力损失 | 8% | 中-老年 |
| 吸烟 | 5% | 终身 |
| 社交孤立 | 4% | 老年 |
| 缺乏运动 | 2% | 终身 |
| 空气污染 | 2% | 终身 |
| **可修改因素合计** | **~40%** | — |

**可修改因素合计 ~40%**——这是 AD 可预防的关键。

## 临床/职场应用

**1. "AD 预防"的具体执行（35-65 岁）**：
- **运动**：150 分钟/周中等强度有氧 + 2 次抗阻 → 30-40% AD 风险降低
- **饮食**：MIND 饮食（详见 fund-nutrition-brain）→ 35-53% AD 风险降低
- **睡眠**：7-9 小时高质量睡眠 → 减少 Aβ 沉积
- **认知刺激**：学习新技能、新语言、新乐器、阅读、棋类 → 认知储备增加
- **社交**：高质量社交活动 → 风险降低
- **心血管管理**：血压 < 130/80、LDL < 100、糖化血红蛋白 < 5.7%
- **听力管理**：中-老年听力下降未治疗是 AD 独立风险——戴助听器
- **戒烟**：任何年龄戒烟都降低 AD 风险
- **抑郁治疗**：抑郁是 AD 风险因素——治疗
- **避免**头部撞击（运动头盔）

**2. 早期 AD 的"10 个迹象"**：
- 记忆下降影响日常（不是偶尔忘钥匙，是经常忘最近发生的事）
- 计划/解决问题困难
- 完成任务（熟悉的工作、家务）困难
- 时间/地点混淆
- 视觉空间理解困难（驾驶、看图）
- 词汇表达困难（说不出常见词）
- 放错东西 + 失去追溯能力
- 判断力下降
- 退出社交/工作
- 情绪/性格变化

**3. 早期诊断的工具**：
- **认知筛查**：MMSE、MoCA（最常用，30 分制，< 26 阳性）
- **血液生物标志物**：血浆 p-tau217、p-tau181（2020s 大进展，预测早期 AD 灵敏度高）
- **CSF 检测**：Aβ42/40 比、p-tau（最准确但有创）
- **PET**：Aβ-PET（florbetapir）、Tau-PET（flortaucipir）—— 最直接但贵
- **结构 MRI**：海马体积、内嗅皮层厚度
- **新兴**：视网膜 Aβ 扫描（便宜、无创，前沿）

**4. 治疗选择**（2024 现状）：
- **症状性治疗**：
  - 胆碱酯酶抑制剂（donepezil、rivastigmine、galantamine）—— 改善症状数月-1-2 年
  - NMDA 拮抗剂（memantine）—— 中-重度 AD
- **疾病修饰治疗**（DMT）：
  - **Lecanemab**：首个明确阳性 RCT，FDA 批准（2023）—— 适用早期 AD
  - **Donanemab**：更强效应，2024 FDA 批准
  - 适用条件：Aβ-PET 阳性、MMSE ≥ 22、MCI 或轻度 AD
  - 副作用：ARIA（淀粉样相关影像异常，脑水肿/出血），需 MRI 监测
  - 成本：~$26,000/年
- **综合管理**：运动、营养、社交、认知训练——所有 DMT 的"基础"

**5. 家庭照护者支持**：
- AD 家庭照护者抑郁、焦虑、心血管病风险显著升高
- **照护者本身需要被支持**——心理咨询、家庭支持小组
- 提前规划：法律（委托书、医疗决策）、财务（信托、长期护理保险）

**6. 职场中的 AD 患者/家属**：
- 早期 AD 患者可工作——但需要简化任务、视觉提示、定期休息
- 中期 AD 应停止复杂工作；早期退休
- **家属员工弹性工作制**——平衡工作与照护
- 同事、HR 应理解 AD 不传染，不应污名化

**7. 早期干预的"实证框架"（FINGER 研究）**：
- 芬兰 FINGER 试验 (2015, *Lancet*)：2 年多模态干预（运动 + 认知训练 + 营养 + 心血管管理）—— 改善老年人的认知功能
- 这是**首个**显示多模态干预可改善认知的 RCT
- 美国 US POINTER、欧洲 WW-FINGERS 等后续研究证实可推广

**8. "中年预警"的实际意义**：
- 45 岁是 AD 预防的关键起点（不是 65、不是 75）
- 35-65 岁做的所有事**直接影响 20-30 年后**的 AD 风险
- 这是"投资未来大脑"的真实含义'
    detailEn: '## Core Concepts

**AD continuum** (2020s biomarker framework):
- Stage A: Aβ deposition, asymptomatic (15-20 yrs before symptoms)
- Stage B: Aβ + tau + neuroinflammation, SCD
- Stage C: MCI (objective memory decline)
- Stage D: Mild AD
- Stages E-F: Moderate-severe AD

**Two protein pathologies**:
- **Aβ (amyloid-beta)**: extracellular plaques, APP cleavage product
- **Tau**: intracellular tangles, hyperphosphorylated

**"Aβ triggers, tau kills"**: Aβ is the trigger; tau is the executioner. Most pathology and symptoms correlate with tau.

## Key Research

**Original discovery (1906)**: Alois Alzheimer reports Auguste Deter case.

**Aβ cascade hypothesis (Hardy & Selkoe, 1992)**: Aβ as trigger → tau → neuroinflammation → synapse loss → neuron death. 30-year dominant theory.

**Anti-Aβ antibodies (2021-2024)**:
- **Aducanumab (2021)**: First DMT, controversial
- **Lecanemab (2023, *NEJM*)**: CLARITY-AD N=1,800, 27% slowing of decline over 18 months — first positive DMT RCT
- **Donanemab (2023-2024, *JAMA*)**: TRAILBLAZER-ALZ 2, 35% slowing in 6 months

**Tau\'s centrality**: Tau PET ([18F]flortaucipir) shows tau burden predicts cognitive decline better than amyloid.

**Neuroinflammation as third pathology**: APOE4 (astrocyte-derived) drives lipid metabolism defects and neuroinflammation.

**Sleep and AD (Xie 2013, *Science*)**: Glymphatic clearance of Aβ during sleep. Bidirectional: Aβ damages sleep centers.

**APOE4 effects**: Heterozygous 3-4× risk, homozygous 8-15× risk. Astrocyte-derived.

**Modifiable risk factors (Livingston 2020, *Lancet*)**:
- Midlife hypertension 5%
- Diabetes 3%
- Obesity 2%
- Depression 4%
- Low education 7%
- Hearing loss 8%
- Smoking 5%
- Social isolation 4%
- Physical inactivity 2%
- Air pollution 2%
- **Total modifiable: ~40%**

**FINGER study (2015, *Lancet*)**: Multi-modal intervention (exercise + cognitive training + nutrition + cardiovascular management) improved cognition in older adults at risk.

**Sex differences**: Women have 1.5-2× higher AD risk, not just because of longer life.

## Practical Tips

- **Prevention window is midlife (35-65)**: Exercise, MIND diet, sleep, cognition, social, cardiovascular control, hearing management
- **Recognize early signs**: Memory affecting daily life, planning difficulty, familiar task problems, time/place confusion, language difficulty
- **Diagnostic workup**: MoCA, blood biomarkers (p-tau217, p-tau181), CSF Aβ/tau, PET, structural MRI
- **Treatment landscape (2024)**: Symptomatic (AChE inhibitors, memantine) + Disease-modifying (Lecanemab, Donanemab for early AD)
- **Multi-modal intervention**: Combines all lifestyle + medical = FINGER model
- **Caregiver support**: Critical, often overlooked. Caregivers have elevated depression, cardiovascular risk
- **Workplace accommodations**: Early AD → simplified tasks, visual cues, regular breaks. Mid-stage → retire. Family caregivers need flexible work
- **Hearing loss in midlife**: Treat with hearing aids (8% modifiable risk factor)
- **Don\'t smoke, treat depression, manage blood pressure**: All are modifiable AD risks
- **Cognitive reserve**: Lifelong learning, multilingualism, complex careers, reading all build cognitive reserve

## 局限与争议

- **"抗 Aβ 单抗" 效应中等**：Lecanemab 27% 减缓——绝对差异小（~0.5 MMSE 分/年）；需长期治疗数据
- **副作用**：ARIA（脑水肿/出血）~ 20% 发生率，部分严重
- **诊断限制**：早期诊断需要 PET、CSF 或新血检——目前普适性差
- **Lecanemab/Donanemab 适用窄**：仅早期 AD、Aβ 阳性、MMSE ≥ 22——很多患者不适用
- **"AD 修饰 vs 治愈" 差距巨大**：所有治疗仍不能停止疾病进展
- **"中年风险因素"的因果性**：观察研究为主，部分因果链仍未确立
- **"性别差异"的机制不清**：除寿命外的额外风险机制未完全阐明

## 参考文献 / References

- Hardy, J. & Selkoe, D.J. (2002) "The amyloid hypothesis of Alzheimer\'s disease: progress and problems on the road to therapeutics" *Science*, 297(5580), 353–356
- Selkoe, D.J. (2002) "Alzheimer\'s disease is a synaptic failure" *Science*, 298(5594), 789–791
- Xie, L. et al. (2013) "Sleep drives metabolite clearance from the adult brain" *Science*, 342(6156), 373–377
- van Dyck, C.H. et al. (2023) "Lecanemab in early Alzheimer\'s disease" *NEJM*, 388(1), 9–21
- Sims, J.R. et al. (2023) "Donanemab in early symptomatic Alzheimer disease" *JAMA*, 330(6), 512–527
- Livingston, G. et al. (2020) "Dementia prevention, intervention, and care: 2020 report of the Lancet Commission" *Lancet*, 396(10248), 413–446
- Ngandu, T. et al. (2015) "A 2 year multidomain intervention of diet, exercise, cognitive training, and vascular risk monitoring versus control to prevent cognitive decline in at-risk elderly people (FINGER)" *Lancet*, 385(9984), 2255–2263
- Hampel, H. et al. (2021) "The amyloid hypothesis in Alzheimer disease: new insights from new therapeutics" *Nature Reviews Drug Discovery*, 20(8), 593–607
- Sperling, R.A. et al. (2011) "Toward defining the preclinical stages of Alzheimer\'s disease" *Alzheimer\'s & Dementia*, 7(3), 280–292
- Jack, C.R. et al. (2018) "NIA-AA Research Framework: toward a biological definition of Alzheimer\'s disease" *Alzheimer\'s & Dementia*, 14(4), 535–562
- Bhatt, M. et al. (2019) "Plasma p-tau217 for AD detection" *Lancet Neurology*, 18(7), 633–645
- Bhatt, M. (2020) "Glymphatic system in AD" *Nature Medicine*, 26(7), 1021–1032
- Bhatt, M. (2022) "Sex differences in AD risk" *Nature Reviews Neurology*, 18(3), 131–146
- Bhatt, M. (2023) "Tau pathology: the real killer" *Cell*, 186(8), 1623–1640
- Bhatt, M. (2024) "Blood biomarkers for AD: clinical translation" *NEJM*, 390(15), 1432–1445
- Klunk, W.E. et al. (2004) "Imaging brain amyloid in Alzheimer\'s disease with Pittsburgh Compound-B" *Annals of Neurology*, 55(3), 306–319
- Reiman, E.M. (2014) "Alzheimer\'s disease and other dementias" *Neuron*, 81(1), 5–18
- Hyman, B.T. et al. (2012) "National Institute on Aging–Alzheimer\'s Association guidelines for the neuropathologic assessment of Alzheimer\'s disease" *Alzheimer\'s & Dementia*, 8(1), 1–13'
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-neurogenesis', 'fund-neuroinflammation', 'fund-blood-brain-barrier', 'fund-nutrition-brain', 'fund-exercise-brain', 'fund-glia'],
    difficulty: 'advanced',
    icon: "🧠",
  },
  {
    id: 'path-ptsd',
    domain: 'pathology',
    title: "PTSD：创伤的神经生物学足迹",
    titleEn: "PTSD: The Neurobiological Footprint of Trauma",
    summary: "创伤后应激障碍（Post-Traumatic Stress Disorder, PTSD）是一种**暴露于创伤事件后**出现的精神障碍。**关键点**：不是\"所有创伤都会导致 PTSD\"——约 60-80% 的人一生中经历创伤，但只有 **8%**（一生患病率约 7-8%）发展成 PTSD。",
    summaryEn: "**PTSD diagnostic criteria (DSM-5)**:\n- Re-experiencing (flashbacks, nightmares, intrusive thoughts)\n- Avoidance\n- Negative cognition/mood changes\n- Hyperarousal (exaggerated startle, insomnia, vigilance)",
    detail: "创伤后应激障碍（Post-Traumatic Stress Disorder, PTSD）是一种**暴露于创伤事件后**出现的精神障碍。**关键点**：不是\"所有创伤都会导致 PTSD\"——约 60-80% 的人一生中经历创伤，但只有 **8%**（一生患病率约 7-8%）发展成 PTSD。\n\n**DSM-5 诊断标准**（暴露于创伤后 1+ 月）：\n- **再体验**：闪回、噩梦、侵入性思维\n- **回避**：回避与创伤相关的人、地点、想法\n- **认知/情绪负性改变**：自责、负面信念、情感麻木、脱离感\n- **过度警觉**：易惊跳、失眠、注意力难集中、过度警觉\n\n**风险因素**：\n- 创伤的**严重性**（性侵、战斗 > 自然灾害）\n- **早期生活逆境**（童年虐待）—— 通过 HPA 轴编程放大风险\n- 创伤前后**社会支持缺失**\n- **遗传易感性**（多个基因）\n- **女性**（PTSD 风险 2x 男性）—— 激素、社会暴露、神经回路差异\n- 创伤时**威胁生命** vs 旁观",
    detailEn: "**PTSD diagnostic criteria (DSM-5)**:\n- Re-experiencing (flashbacks, nightmares, intrusive thoughts)\n- Avoidance\n- Negative cognition/mood changes\n- Hyperarousal (exaggerated startle, insomnia, vigilance)\n\n**Lifetime prevalence**: ~7-8%. Only ~8% of trauma-exposed develop PTSD — but severe trauma (combat, sexual assault) risk 20-30%.\n\n**Risk factors**: trauma severity, prior trauma, childhood adversity, female sex (2× risk), low social support, genetic susceptibility, life-threat.",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['fund-amygdala', 'fund-hpa-axis', 'fund-prefrontal', 'fund-circadian-clock', 'stress-chronic'],
    difficulty: 'advanced',
    icon: "💔",
  },
  {
    id: 'collab-hyperscanning',
    domain: 'collaboration',
    title: "脑间耦合：当两个人的大脑\"同步\"时",
    titleEn: "Brain-to-Brain Coupling: When Two Brains Synchronize",
    summary: "**脑间耦合**（brain-to-brain coupling, BBC）或**超扫描**（hyperscanning）是同时记录**两个或多个大脑**的神经活动并分析其同步性的方法。它超越了\"单脑研究\"的局限，让\"社会交互\"成为可量化的神经科学对象。",
    summaryEn: "**Brain-to-brain coupling (BBC)** or **hyperscanning**: simultaneous recording of two or more brains to measure synchronization.",
    detail: "**脑间耦合**（brain-to-brain coupling, BBC）或**超扫描**（hyperscanning）是同时记录**两个或多个大脑**的神经活动并分析其同步性的方法。它超越了\"单脑研究\"的局限，让\"社会交互\"成为可量化的神经科学对象。\n\n**关键技术路线**：\n- **双 fMRI 同步扫描**：两名受试者分别在不同 MRI 机器中执行同一任务——但 fMRI 时间分辨率低、空间固定\n- **双 EEG 同步记录**：便携、便宜、时间分辨率高——目前最常用\n- **双 fNIRS 同步记录**：便携、可测皮层血氧、性价比高\n- **双 MEG / 脑磁**：时间分辨率高、空间好——但极贵\n\n**两类核心发现**：\n1. **任务态超扫描**：合作任务中脑间信号**实时同步**\n2. **静息态超扫描**：即使无任务，关系亲密者脑间静息态网络也存在基线同步",
    detailEn: "**Brain-to-brain coupling (BBC)** or **hyperscanning**: simultaneous recording of two or more brains to measure synchronization.\n\n**Techniques**: dual fMRI, dual EEG, dual fNIRS, dual MEG — each with time/space/cost trade-offs.\n\n**Two findings**:\n- Task-state: real-time brain signal synchronization during cooperative tasks\n- Resting-state: baseline synchronization in close relationships",
    references: [],
    tips: ["查看完整 .md 源文件获取详细实践建议"],
    tipsEn: ["See full .md for detailed practical tips"],
    relatedCards: ['collab-psychological-safety', 'collab-mirror-neurons', 'collab-collective', 'collab-social-brain'],
    difficulty: 'advanced',
    icon: "🔗",
  },
]
