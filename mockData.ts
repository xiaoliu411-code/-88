export interface RedPacket {
  id: string;
  from: string;
  fromNickname: string;
  amount: number;
  timestamp: number;
  message: string;
  txHash: string;
  relationship: string;
}

export interface RelativeStats {
  nickname: string;
  relationship: string;
  totalAmount: number;
  count: number;
  title: string;
  avatar?: string;
}

export const mockRedPackets: RedPacket[] = [
  {
    id: '1',
    from: '0x1234...5678',
    fromNickname: '奶奶',
    amount: 888,
    timestamp: Date.now() - 86400000 * 2, // 2天前
    message: '新年快乐，身体健康！',
    txHash: '0xabc123...',
    relationship: '长辈'
  },
  {
    id: '2',
    from: '0x2345...6789',
    fromNickname: '小姨',
    amount: 520,
    timestamp: Date.now() - 86400000 * 5, // 5天前
    message: '学习进步，天天开心',
    txHash: '0xdef456...',
    relationship: '长辈'
  },
  {
    id: '3',
    from: '0x3456...7890',
    fromNickname: '二舅',
    amount: 666,
    timestamp: Date.now() - 86400000 * 7, // 7天前
    message: '恭喜发财，红包拿来！',
    txHash: '0xghi789...',
    relationship: '长辈'
  },
  {
    id: '4',
    from: '0x4567...8901',
    fromNickname: '表哥',
    amount: 200,
    timestamp: Date.now() - 86400000 * 10, // 10天前
    message: '新年快乐！',
    txHash: '0xjkl012...',
    relationship: '平辈'
  },
  {
    id: '5',
    from: '0x5678...9012',
    fromNickname: '大伯',
    amount: 1000,
    timestamp: Date.now() - 86400000 * 15, // 15天前
    message: '好好学习，将来有出息',
    txHash: '0xmno345...',
    relationship: '长辈'
  },
  {
    id: '6',
    from: '0x6789...0123',
    fromNickname: '三姑',
    amount: 300,
    timestamp: Date.now() - 86400000 * 20, // 20天前
    message: '新年大吉，万事如意',
    txHash: '0xpqr678...',
    relationship: '长辈'
  }
];

export const getRelativeStats = (): RelativeStats[] => {
  const statsMap = new Map<string, RelativeStats>();
  
  mockRedPackets.forEach(packet => {
    const key = packet.fromNickname;
    if (statsMap.has(key)) {
      const existing = statsMap.get(key)!;
      existing.totalAmount += packet.amount;
      existing.count += 1;
    } else {
      statsMap.set(key, {
        nickname: packet.fromNickname,
        relationship: packet.relationship,
        totalAmount: packet.amount,
        count: 1,
        title: generateTitle(packet.amount, 1)
      });
    }
  });
  
  // 更新称号
  statsMap.forEach((stats, key) => {
    stats.title = generateTitle(stats.totalAmount, stats.count);
  });
  
  return Array.from(statsMap.values()).sort((a, b) => b.totalAmount - a.totalAmount);
};

const generateTitle = (totalAmount: number, count: number): string => {
  if (totalAmount >= 1000) return '💰 豪气长辈';
  if (totalAmount >= 500) return '🧧 稳定现金流提供者';
  if (count >= 3) return '🎯 红包达人';
  if (totalAmount >= 300) return '❤️ 贴心亲戚';
  return '🌟 温暖家人';
};

export const getYearlyStats = () => {
  const totalAmount = mockRedPackets.reduce((sum, packet) => sum + packet.amount, 0);
  const totalCount = mockRedPackets.length;
  const uniqueRelatives = new Set(mockRedPackets.map(p => p.fromNickname)).size;
  
  const maxPacket = mockRedPackets.reduce((max, packet) => 
    packet.amount > max.amount ? packet : max
  );
  
  const earliestPacket = mockRedPackets.reduce((earliest, packet) => 
    packet.timestamp < earliest.timestamp ? packet : earliest
  );
  
  const mostGenerousRelative = getRelativeStats()[0];
  
  return {
    totalAmount,
    totalCount,
    uniqueRelatives,
    maxPacket,
    earliestPacket,
    mostGenerousRelative
  };
};