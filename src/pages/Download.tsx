import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Download, 
  Smartphone, 
  Monitor, 
  Apple, 
  Chrome,
  QrCode,
  CheckCircle,
  ExternalLink,
  Wifi,
  WifiOff,
  Play
} from "lucide-react";
import { toast } from "sonner";
import { APP_NAME, APP_VERSION, DEVELOPER_NAME } from "@/lib/config";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DownloadPage = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));
    setIsAndroid(/android/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (!deferredPrompt) {
      if (isIOS) {
        toast.info("على iPhone: اضغط زر المشاركة ثم 'إضافة إلى الشاشة الرئيسية'");
      } else {
        toast.info("التطبيق مثبت بالفعل أو اختر 'تثبيت' من قائمة المتصفح");
      }
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      toast.success("تم تثبيت التطبيق بنجاح!");
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  const downloadOptions = [
    {
      id: "android-apk",
      icon: Smartphone,
      title: "تطبيق Android (APK)",
      description: "حمّل ملف APK وثبته مباشرة على هاتفك",
      buttonText: "قريباً",
      link: "#",
      color: "from-green-500 to-emerald-500",
      badge: "قريباً"
    },
    {
      id: "pwa-mobile",
      icon: Chrome,
      title: "تثبيت من المتصفح (PWA)",
      description: "ثبّت التطبيق مباشرة من المتصفح بدون تحميل",
      buttonText: isInstallable ? "تثبيت الآن" : "طريقة التثبيت",
      action: handleInstallPWA,
      color: "from-blue-500 to-cyan-500",
      badge: "يعمل على كل الأجهزة"
    },
    {
      id: "desktop",
      icon: Monitor,
      title: "للكمبيوتر (Windows/Mac/Linux)",
      description: "ثبّت التطبيق على الحاسوب كتطبيق سطح مكتب",
      buttonText: "تثبيت للكمبيوتر",
      action: handleInstallPWA,
      color: "from-purple-500 to-violet-500",
      badge: "PWA Desktop"
    }
  ];

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">{APP_NAME}</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/">
              <Button variant="ghost" size="sm">الرئيسية</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm">تجربة مباشرة</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-28 pb-8 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-6 border border-primary/20">
              <Download className="w-4 h-4" />
              الإصدار {APP_VERSION}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                تحميل {APP_NAME}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-4">
              اختر طريقة التحميل المناسبة لجهازك
            </p>

            <div className="flex items-center justify-center gap-2 text-sm">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-green-500" />
              ) : (
                <WifiOff className="w-4 h-4 text-orange-500" />
              )}
              <span className="text-muted-foreground">
                {isOnline ? "متصل بالإنترنت" : "غير متصل - التطبيق يعمل!"}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download Options */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid gap-6">
            {downloadOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/50 hover:border-primary/30 transition-all overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${option.color}`} />
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center flex-shrink-0`}>
                        <option.icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg">{option.title}</h3>
                          {option.badge && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>

                      {option.action ? (
                        <Button 
                          size="lg" 
                          className="gap-2 w-full sm:w-auto"
                          onClick={option.action}
                        >
                          <Download className="w-4 h-4" />
                          {option.buttonText}
                        </Button>
                      ) : (
                        <a 
                          href={option.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto"
                        >
                          <Button size="lg" className="gap-2 w-full">
                            <Download className="w-4 h-4" />
                            {option.buttonText}
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Instructions */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-8">طريقة التثبيت</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Android */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-green-500" />
                  Android
                </CardTitle>
                <CardDescription>طريقة تثبيت APK</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 text-sm">
                  {[
                    "حمّل ملف APK من الرابط أعلاه",
                    "افتح الملف من مدير الملفات",
                    "اضغط 'تثبيت' واسمح بالتثبيت من مصادر غير معروفة",
                    "افتح التطبيق واستمتع!"
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 font-bold text-xs">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* iOS */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Apple className="w-5 h-5" />
                  iPhone / iPad
                </CardTitle>
                <CardDescription>تثبيت من Safari</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 text-sm">
                  {[
                    "افتح الموقع في متصفح Safari",
                    "اضغط على زر المشاركة (□↑)",
                    "اختر 'إضافة إلى الشاشة الرئيسية'",
                    "اضغط 'إضافة' لإتمام التثبيت"
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Desktop */}
            <Card className="border-border/50 md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-purple-500" />
                  الكمبيوتر (Windows / Mac / Linux)
                </CardTitle>
                <CardDescription>تثبيت كتطبيق سطح مكتب</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Chrome className="w-4 h-4" /> Chrome / Edge
                    </h4>
                    <ol className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <span className="text-primary">1.</span>
                        <span>اضغط على أيقونة التثبيت في شريط العنوان</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">2.</span>
                        <span>أو من القائمة ☰ → "تثبيت التطبيق"</span>
                      </li>
                    </ol>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">مميزات نسخة الكمبيوتر</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        يعمل بدون متصفح
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        أيقونة على سطح المكتب
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        تحديثات تلقائية
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-8">مميزات التطبيق</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Wifi, title: "يعمل بدون إنترنت", desc: "جميع البيانات محفوظة محلياً" },
              { icon: Download, title: "تحديثات تلقائية", desc: "يتحدث عند توفر نسخة جديدة" },
              { icon: CheckCircle, title: "سريع وآمن", desc: "أداء عالي وحماية للبيانات" },
              { icon: Smartphone, title: "متعدد الأجهزة", desc: "هاتف، تابلت، كمبيوتر" }
            ].map((feature, i) => (
              <Card key={i} className="border-border/50">
                <CardContent className="p-4 text-center">
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold mb-4">جاهز للبدء؟</h2>
          <p className="text-muted-foreground mb-6">
            جرّب التطبيق مباشرة من المتصفح أو حمّله على جهازك
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="gap-2">
                <Play className="w-5 h-5" />
                تجربة مباشرة
              </Button>
            </Link>
            <Link to="/activate">
              <Button size="lg" variant="outline" className="gap-2">
                <ExternalLink className="w-5 h-5" />
                تفعيل البرنامج
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50 text-center text-sm text-muted-foreground">
        <p>صنع بواسطة {DEVELOPER_NAME} • الإصدار {APP_VERSION}</p>
        <Link to="/" className="text-primary hover:underline mt-2 inline-block">
          العودة للصفحة الرئيسية
        </Link>
      </footer>
    </div>
  );
};

export default DownloadPage;
