"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  
  useEffect(() => {
    // 检查是否已登录（这里可以添加实际的登录状态检查）
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    
    if (isLoggedIn === "true") {
      router.push("/workspace")
    } else {
      router.push("/login")
    }
  }, [router])

  return (
    <div className="flex h-screen w-full items-center justify-center" style={{ backgroundColor: '#e0e6f7' }}>
      <div className="text-center">
        <div className="animate-spin h-12 w-12 border-4 border-[#336df4] border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-slate-600">加载中...</p>
        </div>
    </div>
  )
}
