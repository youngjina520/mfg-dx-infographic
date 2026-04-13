import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '제조·DX·컨설팅 인포그래픽 프롬프트',
  description: '스마트팩토리·AX·컨설팅·교육·전문 보고서 인포그래픽 프롬프트 모음',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}