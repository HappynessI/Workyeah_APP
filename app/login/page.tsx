"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Smartphone, QrCode, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2, Loader2 } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [phone, setPhone] = useState("")
  const [verifyCode, setVerifyCode] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [codeSent, setCodeSent] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = () => {
    setIsLoading(true)
    setTimeout(() => {
      if (phone === "1" && verifyCode === "1") {
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("userName", "Fine")
        localStorage.setItem("isAdmin", "true")
        router.push("/admin")
      } else {
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("userName", "古德奈特")
        localStorage.setItem("isAdmin", "false")
        router.push("/workspace")
      }
    }, 1500)
  }

  const handleSendCode = () => {
    if (phone.length >= 11 || phone === "1") {
      setCodeSent(true)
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
            智能协作<br />让工作更高效
          </h1>
          <p className="text-xl text-white/80 max-w-md">
            AI 驱动的跨学科团队协作平台，助力团队突破边界、高效协同
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">智能任务分解与协作</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">AI 实时辅助与建议</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg text-white">跨学科团队高效沟通</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="w-full flex justify-center">
            <img 
              src="/login2.png" 
              alt="WorkYeah Illustration" 
              className="w-full max-w-xs object-contain"
            />
          </div>
          <div className="text-white/60 text-sm text-center">
          © 2026 WorkYeah. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
        {/* Background Image */}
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

            <h2 className="text-2xl font-bold text-slate-900 mb-2">欢迎回来</h2>
            <p className="text-slate-500 mb-8">请选择登录方式继续使用</p>

            <Tabs defaultValue="qrcode" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 bg-slate-100 p-1 rounded-xl">
                <TabsTrigger 
                  value="qrcode" 
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
                >
                  <QrCode className="h-4 w-4 mr-1.5" />
                  扫码登录
                </TabsTrigger>
                <TabsTrigger 
                  value="phone"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
                >
                  <Smartphone className="h-4 w-4 mr-1.5" />
                  手机号
                </TabsTrigger>
                <TabsTrigger 
                  value="email"
                  className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
                >
                  <Mail className="h-4 w-4 mr-1.5" />
                  邮箱
                </TabsTrigger>
              </TabsList>

              {/* QR Code Login */}
              <TabsContent value="qrcode" className="space-y-6">
                <div className="flex flex-col items-center py-6">
                  <div 
                    className="w-48 h-48 rounded-2xl border-2 flex items-center justify-center mb-4 bg-white overflow-hidden"
                    style={{ borderColor: '#336df4' }}
                  >
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://workyeah.app/login" 
                      alt="扫码登录"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-sm text-slate-500 text-center">
                    使用 WorkYeah App 或微信扫描二维码登录
                  </p>
                </div>
                <Button 
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full h-12 text-base font-medium text-white rounded-xl"
                  style={{ backgroundColor: '#336df4' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      登录中...
                    </>
                  ) : (
                    <>
                      登录
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>
              </TabsContent>

              {/* Phone Login */}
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
                      className="flex-1 h-12 rounded-xl border-slate-200 focus:border-[#336df4] focus:ring-[#336df4]"
                    />
                    <Button
                      variant="outline"
                      onClick={handleSendCode}
                      disabled={countdown > 0 || (phone.length < 11 && phone !== "1")}
                      className="h-12 px-4 rounded-xl border-slate-200 hover:bg-slate-50"
                    >
                      {countdown > 0 ? `${countdown}s` : "获取验证码"}
                    </Button>
                  </div>
                </div>

                <Button 
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full h-12 text-base font-medium text-white rounded-xl mt-4"
                  style={{ backgroundColor: '#336df4' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      登录中...
                    </>
                  ) : (
                    <>
                      登录
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>
              </TabsContent>

              {/* Email Login */}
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
                  <label className="text-sm font-medium text-slate-700">密码</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="请输入密码"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300"
                      style={{ accentColor: '#336df4' }}
                    />
                    <span className="text-sm text-slate-500">记住我</span>
                  </label>
                  <button className="text-sm font-medium" style={{ color: '#336df4' }}>
                    忘记密码？
                  </button>
                </div>

                <Button 
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="w-full h-12 text-base font-medium text-white rounded-xl mt-2"
                  style={{ backgroundColor: '#336df4' }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      登录中...
                    </>
                  ) : (
                    <>
                      登录
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>
              </TabsContent>
            </Tabs>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-slate-500">或使用以下方式登录</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="flex justify-center gap-4">
              <button className="h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="#07C160">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
                </svg>
              </button>
              <button className="h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="#1296db">
                  <path d="M12.003 2c-5.523 0-10 4.477-10 10 0 4.991 3.657 9.128 8.438 9.879v-6.988h-2.54v-2.891h2.54V9.798c0-2.508 1.493-3.891 3.776-3.891 1.094 0 2.24.195 2.24.195v2.459h-1.264c-1.24 0-1.628.772-1.628 1.563v1.875h2.771l-.443 2.891h-2.328v6.988C18.343 21.129 22 16.992 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </button>
              <button className="h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="#000000">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </button>
              <button className="h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="#EA4335">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                </svg>
              </button>
            </div>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-slate-500 mt-6">
              还没有账号？
              <button 
                onClick={() => router.push("/register")}
                className="font-medium ml-1" 
                style={{ color: '#336df4' }}
              >
                立即注册
              </button>
            </p>
          </div>

          {/* Terms */}
          <p className="text-center text-xs text-slate-400 mt-6">
            登录即表示您同意我们的
            <button className="underline mx-1">服务条款</button>
            和
            <button className="underline mx-1">隐私政策</button>
          </p>
        </div>
      </div>
    </div>
  )
}
