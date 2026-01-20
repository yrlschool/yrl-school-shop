import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Download, 
  QrCode, 
  Users, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Zap,
  Check,
  Star,
  Crown,
  ArrowRight,
  Play,
  Mail,
  Phone,
  Instagram,
  Github,
  Heart
} from "lucide-react";
import { APP_NAME, APP_VERSION, DEVELOPER_NAME } from "@/lib/config";

const features = [
  { icon: QrCode, title: "مسح QR فوري", description: "تسجيل الحضور بمسح بطاقة الطالب خلال ثانية واحدة" },
  { icon: Users, title: "إدارة الطلاب", description: "إضافة وتعديل بيانات الطلاب مع صورهم الشخصية" },
  { icon: BarChart3, title: "إحصائيات دقيقة", description: "رسوم بيانية تفاعلية لمتابعة نسب الحضور والغياب" },
  { icon: Shield, title: "آمن ومحلي", description: "جميع البيانات مخزنة على جهازك بدون إنترنت" },
  { icon: Smartphone, title: "يعمل كتطبيق", description: "يمكن تثبيته على الهاتف والحاسوب كتطبيق منفصل" },
  { icon: Zap, title: "سريع وخفيف", description: "أداء فائق السرعة مع واجهة سلسة ومتجاوبة" },
];

const pricingPlans = [
  {
    name: "تجريبي",
    price: "مجاني",
    period: "7 أيام",
    icon: Play,
    color: "from-muted to-muted/50",
    features: [
      "جميع المميزات الأساسية",
      "حتى 30 طالب",
      "تقارير محدودة",
      "للتجربة فقط"
    ],
    cta: "جرّب الآن",
    ctaLink: "/dashboard",
    popular: false
  },
  {
    name: "النسخة الكاملة",
    price: "1500",
    currency: "دج",
    period: "ترخيص دائم",
    icon: Crown,
    color: "from-primary to-primary/70",
    features: [
      "عدد غير محدود من الطلاب",
      "جميع التقارير والإحصائيات",
      "تصدير البيانات Excel/PDF",
      "طباعة بطاقات الطلاب",
      "تخصيص اسم المؤسسة",
      "دعم فني مجاني",
      "تحديثات مجانية مدى الحياة"
    ],
    cta: "اشترِ الآن",
    ctaLink: "/contact",
    popular: true
  }
];

const testimonials = [
  { name: "أ. محمد العلي", role: "مدير مدرسة", text: "وفر لنا هذا النظام الكثير من الوقت في تسجيل الحضور اليومي" },
  { name: "أ. فاطمة أحمد", role: "معلمة", text: "سهل الاستخدام جداً ويعمل بدون انترنت وهذا ممتاز" },
  { name: "أ. خالد السعيد", role: "مشرف تربوي", text: "الإحصائيات الدقيقة ساعدتنا في متابعة غياب الطلاب بشكل فعال" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">{APP_NAME}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/download">
              <Button variant="ghost" size="sm" className="gap-1">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">تحميل</span>
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="sm" className="gap-2">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">تواصل</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-6 border border-primary/20">
              <Star className="w-4 h-4 fill-primary" />
              نظام حضور احترافي للمؤسسات التعليمية
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
                نظام حضور الطلاب
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent">
                الأذكى والأسرع
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              مرحباً، أنا <span className="text-primary font-semibold">{DEVELOPER_NAME}</span>، 
              مطور نظام {APP_NAME}
            </p>
            
            <p className="text-base text-muted-foreground max-w-xl mx-auto mb-10">
              حوّل إدارة حضور طلابك من عملية مملة إلى تجربة سلسة وفورية 
              باستخدام أحدث تقنيات QR Code
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 text-lg px-8 py-6 shadow-lg shadow-primary/25">
                  <Play className="w-5 h-5" />
                  جرّب مجاناً الآن
                </Button>
              </Link>
              <a href="#pricing">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8 py-6">
                  <Crown className="w-5 h-5" />
                  عرض الأسعار
                </Button>
              </a>
            </div>

            <p className="text-sm text-muted-foreground">
              ✓ تجربة مجانية كاملة • ✓ سعر موحد 1500 دج فقط • ✓ ترخيص دائم
            </p>
          </motion.div>
        </div>
      </section>

      {/* App Preview */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl rounded-full opacity-50" />
            <div className="relative rounded-2xl border-2 border-primary/20 bg-card/50 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 md:p-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-right">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                      واجهة عربية متكاملة
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      صُمم التطبيق بعناية ليكون سهل الاستخدام مع دعم كامل للغة العربية والوضع الليلي
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["يعمل بدون انترنت", "وضع ليلي", "تطبيق PWA", "طباعة بطاقات"].map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-48 h-[300px] rounded-3xl bg-gradient-to-br from-primary to-primary/60 p-1 shadow-2xl shadow-primary/20">
                      <div className="w-full h-full rounded-[22px] bg-background flex flex-col items-center justify-center gap-4 p-4">
                        <QrCode className="w-16 h-16 text-primary" />
                        <span className="font-bold">{APP_NAME}</span>
                        <span className="text-xs text-muted-foreground text-center">نظام الحضور الذكي</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مميزات قوية لإدارة أفضل</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              كل ما تحتاجه لإدارة حضور الطلاب في مكان واحد
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur hover:border-primary/30 transition-all hover:shadow-lg group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 scroll-mt-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">سعر بسيط وواضح</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              ترخيص دائم بسعر واحد فقط - بدون اشتراكات شهرية أو رسوم خفية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full z-10">
                    الأكثر طلباً
                  </div>
                )}
                <Card className={`h-full border-2 ${plan.popular ? 'border-primary shadow-xl shadow-primary/10' : 'border-border/50'} bg-card/50 backdrop-blur overflow-hidden`}>
                  <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center`}>
                        <plan.icon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <span className="font-bold text-lg">{plan.name}</span>
                    </div>
                    
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.currency && <span className="text-lg text-muted-foreground mr-1">{plan.currency}</span>}
                      <span className="text-muted-foreground text-sm block">{plan.period}</span>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.ctaLink.startsWith('/') ? (
                      <Link to={plan.ctaLink} className="block">
                        <Button className={`w-full ${plan.popular ? '' : 'variant-outline'}`} variant={plan.popular ? 'default' : 'outline'}>
                          {plan.cta}
                          <ArrowRight className="w-4 h-4 mr-2" />
                        </Button>
                      </Link>
                    ) : (
                      <a href={plan.ctaLink} target="_blank" rel="noopener noreferrer" className="block">
                        <Button className={`w-full`} variant={plan.popular ? 'default' : 'outline'}>
                          {plan.cta}
                          <ArrowRight className="w-4 h-4 mr-2" />
                        </Button>
                      </a>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-muted-foreground">آراء المعلمين والمدراء الذين يستخدمون نظامنا</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 bg-card/50 backdrop-blur">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 text-sm">"{t.text}"</p>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 overflow-hidden">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-4xl font-bold mb-4">
                  جاهز لتحويل إدارة الحضور في مدرستك؟
                </h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  ابدأ التجربة المجانية الآن واكتشف كيف يمكن لنظامنا توفير ساعات من العمل اليومي
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/dashboard">
                    <Button size="lg" className="gap-2 px-8">
                      <Play className="w-5 h-5" />
                      ابدأ التجربة المجانية
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button size="lg" variant="outline" className="gap-2 px-8">
                      <Phone className="w-5 h-5" />
                      تواصل معنا
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/50 bg-muted/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">{APP_NAME}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                نظام متكامل لإدارة حضور الطلاب بتقنية QR Code
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/dashboard" className="hover:text-primary transition-colors">التجربة المجانية</Link></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">الأسعار</a></li>
                <li><Link to="/download" className="hover:text-primary transition-colors">تحميل التطبيق</Link></li>
                <li><Link to="/activate" className="hover:text-primary transition-colors">تفعيل البرنامج</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">تواصل معنا</h4>
              <div className="flex gap-3">
                <a href="https://instagram.com/info.yrlschool" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="mailto:info.yrlschool@gmail.com" className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-1">
              صنع بـ <Heart className="w-4 h-4 text-red-500 fill-red-500" /> بواسطة {DEVELOPER_NAME}
            </p>
            <p className="mt-2">الإصدار {APP_VERSION} • © 2025 جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
