import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Deprecation Impact Analyzer',
  description: 'Analyze the blast radius of API deprecations. Scan codebases and logs to identify who uses deprecated endpoints and estimate migration effort.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="586dfab0-0dd3-4c40-9ab2-88a496d27c48"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
