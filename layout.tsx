import './globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: '链上人情账本 - 你的红包真正属于你吗？',
  description: '去中心化红包 · 人情账本 · Web3 年度报告',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="font-chinese">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}