'use client';

import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft, Share2, Download, Sparkles, Trophy, Clock, Heart, Gift } from 'lucide-react';
import { formatAmount, formatDate } from '@/lib/utils';
import { getYearlyStats } from '@/data/mockData';
import Link from 'next/link';

export default function WrappedPage() {
  const { isConnected } = useAccount();
  const router = useRouter();
  const [currentCard, setCurrentCard] = useState(0);

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, router]);

  if (!isConnected) {
    return null;
  }

  const yearlyStats = getYearlyStats();
  
  const cards = [
    {
      id: 'intro',
      title: '你的 2025 链上人情年度报告',
      subtitle: '每一份心意，都被永久记录',
      icon: <Sparkles className="w-8 h-8" />,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'total',
      title: '今年收到的温暖',
      subtitle: `总共收到 ${formatAmount(yearlyStats.totalAmount)} 红包`,
      content: `来自 ${yearlyStats.uniqueRelatives} 位亲戚的 ${yearlyStats.totalCount} 次转账`,
      icon: <Gift className="w-8 h-8" />,
      gradient: 'from-burgundy-500 to-red-500'
    },
    {
      id: 'generous',
      title: '最疼你的人',
      subtitle: yearlyStats.mostGenerousRelative.nickname,
      content: `给了你 ${formatAmount(yearlyStats.mostGenerousRelative.totalAmount)}，${yearlyStats.mostGenerousRelative.count} 次转账`,
      icon: <Heart className="w-8 h-8" />,
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      id: 'biggest',
      title: '最大的惊喜',
      subtitle: `${formatAmount(yearlyStats.maxPacket.amount)} 红包`,
      content: `来自${yearlyStats.maxPacket.fromNickname}的大红包`,
      detail: `"${yearlyStats.maxPacket.message}"`,
      icon: <Trophy className="w-8 h-8" />,
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'earliest',
      title: '第一份心意',
      subtitle: formatDate(yearlyStats.earliestPacket.timestamp),
      content: `${yearlyStats.earliestPacket.fromNickname} 给你发了第一个红包`,
      detail: `${formatAmount(yearlyStats.earliestPacket.amount)} - "${yearlyStats.earliestPacket.message}"`,
      icon: <Clock className="w-8 h-8" />,
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      id: 'summary',
      title: '这就是你的 2025',
      subtitle: '每一笔转账都是一份爱',
      content: '感谢区块链，让人情账本变得透明而温暖',
      icon: <Sparkles className="w-8 h-8" />,
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const currentCardData = cards[currentCard];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-8 px-4 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full opacity-10 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-500 rounded-full opacity-15 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-blue-500 rounded-full opacity-10 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-yellow-500 rounded-full opacity-10 animate-float" style={{animationDelay: '0.5s'}}></div>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* 头部导航 */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/ledger" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>返回账本</span>
          </Link>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
              <span>分享</span>
            </button>
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <Download className="w-5 h-5" />
              <span>保存</span>
            </button>
          </div>
        </div>

        {/* 卡片容器 */}
        <div className="relative">
          <div className={`bg-gradient-to-br ${currentCardData.gradient} rounded-3xl p-8 text-white shadow-2xl min-h-[500px] flex flex-col justify-center items-center text-center transform transition-all duration-500`}>
            <div className="mb-6 opacity-80">
              {currentCardData.icon}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {currentCardData.title}
            </h1>
            
            <p className="text-xl md:text-2xl mb-6 opacity-90">
              {currentCardData.subtitle}
            </p>
            
            {currentCardData.content && (
              <p className="text-lg mb-4 opacity-80 max-w-md">
                {currentCardData.content}
              </p>
            )}
            
            {currentCardData.detail && (
              <p className="text-base opacity-70 italic max-w-md">
                {currentCardData.detail}
              </p>
            )}
          </div>

          {/* 导航按钮 */}
          <button
            onClick={prevCard}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            disabled={currentCard === 0}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextCard}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            disabled={currentCard === cards.length - 1}
          >
            <ArrowLeft className="w-6 h-6 rotate-180" />
          </button>
        </div>

        {/* 进度指示器 */}
        <div className="flex justify-center mt-8 gap-2">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentCard(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentCard ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* 底部信息 */}
        <div className="text-center mt-8 text-gray-400">
          <p className="text-sm">
            {currentCard + 1} / {cards.length}
          </p>
          <p className="text-xs mt-2 opacity-70">
            点击圆点或使用左右按钮浏览
          </p>
        </div>
      </div>
    </div>
  );
}