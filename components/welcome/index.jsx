'use client'

import { useEffect, useState } from 'react'

export default function Welcome() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1800)
    return () => window.clearTimeout(timer)
  }, [])
  return <div className={`welcome ${visible ? '' : 'welcome-hidden'}`} aria-hidden="true"><div className="welcome-mark">b<span>.</span></div><div className="welcome-name">BAHÇEŞEHİR <span>FİZYOTERAPİ</span></div><div className="welcome-line" /></div>
}
