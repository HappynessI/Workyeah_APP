"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Smartphone, Mail, Lock, Eye, EyeOff, ArrowRight, UserPlus, CheckCircle2, Loader2 } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [phone, setPhone] = useState("")
  const [verifyCode, setVerifyCode] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = () => {
    if (!agreedTerms) {
      alert("请先同意用户协议和隐私政策")
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("userName", "新用户")
      router.push("/workspace")
    }, 1500)
  }

  const handleSendCode = () => {
    if (phone.length >= 11 && countdown === 0) {
      setCountdown(60)
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen w-full flex" style={{ backgroundColor: '#e0e6f7' }}>
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/4 flex-col justify-between p-12 relative overflow-hidden" style={{ backgroundColor: '#336df4' }}>
        <div>
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-lg">
              <img 
                src="/littleyeah.png" 
                alt="WorkYeah" 
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-2xl font-bold text-white">WorkYeah</span>
          </div>
        </div>
        
        <div className="space-y-8">
          <h1 className="text-5xl font-bold text-white leading-tight">
            加入我们<br />开启协作之旅
          </h1>
          <p className="text-xl text-white/80 max-w-md">
            创建账号，体验 AI 驱动的智能团队协作平台
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">免费注册，快速上手</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">AI 智能助手全程陪伴</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">安全可靠的数据保护</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="w-full flex justify-center">
            <img 
              src="/com.png" 
              alt="WorkYeah Illustration" 
              className="w-full max-w-xs object-contain"
            />
          </div>
          <div className="text-white/60 text-sm text-center">
          © 2026 WorkYeah. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
        <div 
          className="absolute bottom-0 left-0 right-0 h-full bg-no-repeat bg-bottom bg-contain opacity-30 pointer-events-none"
          style={{ 
            backgroundImage: 'url(/login.png)',
            backgroundSize: 'contain',
            backgroundPosition: 'center bottom'
          }}
        />
        
        <div className="w-full max-w-md relative z-10">
          <div className="bg-white rounded-3xl shadow-xl p-8 animate-fadeInUp">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-md">
                <img 
                  src="/littleyeah.png" 
                  alt="WorkYeah" 
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-xl font-bold text-slate-900">WorkYeah</span>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-2">创建账号</h2>
            <p className="text-slate-500 mb-8">选择注册方式开始使用</p>

            <Tabs defaultValue="phone" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-100 p-1 rounded-xl">
                <TabsTrigger 
                  value="phone"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
                >
                  <Smartphone className="h-4 w-4 mr-1.5" />
                  手机号注册
                </TabsTrigger>
                <TabsTrigger 
                  value="email"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
                >
                  <Mail className="h-4 w-4 mr-1.5" />
                  邮箱注册
                </TabsTrigger>
              </TabsList>

              {/* Phone Register */}
              <TabsContent value="phone" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">手机号</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="tel"
                      placeholder="请输入手机号"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      maxLength={11}
                      className="pl-10 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">验证码</label>
                  <div className="flex gap-3">
                    <Input
                      type="text"
                      placeholder="请输入验证码"
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                      maxLength={6}
                      className="flex-1 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                    <Button
                      variant="outline"
                      onClick={handleSendCode}
                      disabled={countdown > 0 || phone.length < 11}
                      className="h-12 px-4 rounded-xl border-slate-200 hover:bg-slate-50"
                    >
                      {countdown > 0 ? `${countdown}s` : "获取验证码"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">设置密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="请设置6-20位密码"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      maxLength={20}
                      className="pl-10 pr-10 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                    style={{ accentColor: '#336df4' }}
                  />
                  <span className="text-sm text-slate-500">
                    我已阅读并同意
                    <button className="font-medium mx-1" style={{ color: '#336df4' }}>《用户协议》</button>
                    和
                    <button className="font-medium mx-1" style={{ color: '#336df4' }}>《隐私政策》</button>
                  </span>
                </div>

                <Button 
                  onClick={handleRegister}
                  disabled={isLoading}
                  className="w-full h-12 text-base font-medium text-white rounded-xl mt-2"
                  style={{ backgroundColor: '#336df4' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      注册中...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-5 w-5 mr-2" />
                      注册
                    </>
                  )}
                </Button>
              </TabsContent>

              {/* Email Register */}
              <TabsContent value="email" className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">邮箱</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="email"
                      placeholder="请输入邮箱地址"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">设置密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="请设置6-20位密码"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      maxLength={20}
                      className="pl-10 pr-10 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">确认密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="请再次输入密码"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      maxLength={20}
                      className="pl-10 pr-10 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                    style={{ accentColor: '#336df4' }}
                  />
                  <span className="text-sm text-slate-500">
                    我已阅读并同意
                    <button className="font-medium mx-1" style={{ color: '#336df4' }}>《用户协议》</button>
                    和
                    <button className="font-medium mx-1" style={{ color: '#336df4' }}>《隐私政策》</button>
                  </span>
                </div>

                <Button 
                  onClick={handleRegister}
                  disabled={isLoading}
                  className="w-full h-12 text-base font-medium text-white rounded-xl mt-2"
                  style={{ backgroundColor: '#336df4' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      注册中...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-5 w-5 mr-2" />
                      注册
                    </>
                  )}
                </Button>
              </TabsContent>
            </Tabs>

            {/* Login Link */}
            <p className="text-center text-sm text-slate-500 mt-6">
              已有账号？
              <button 
                onClick={() => router.push("/login")}
                className="font-medium ml-1" 
                style={{ color: '#336df4' }}
              >
                立即登录
              </button>
            </p>
          </div>

          {/* Terms */}
          <p className="text-center text-xs text-slate-400 mt-6">
            注册即表示您同意我们的
            <button className="underline mx-1">服务条款</button>
            和
            <button className="underline mx-1">隐私政策</button>
          </p>
        </div>
      </div>
    </div>
  )
}

