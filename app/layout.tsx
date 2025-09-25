import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '行数扩容选择',
  description: '基于 Figma 设计的行数扩容选择对话框',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}