import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle, 
  Clock,
  ArrowRight,
  QrCode,
  Instagram,
  Github,
  Facebook
} from "lucide-react";
import { toast } from "sonner";
import { APP_NAME, DEVELOPER_NAME } from "@/lib/config";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendToTelegram = async () => {
    const botToken = "8513064823:AAFufYDWgNlqrV0wmoIiGeZZuJZuf_2lPXg";
    const chatId = "7298127855";
    
    const message = `
📩 *رسالة جديدة من ${APP_NAME}*

👤 *الاسم:* ${formData.name}
📧 *البريد:* ${formData.email}
📱 *الهاتف:* ${formData.phone || "غير محدد"}
📝 *الموضوع:* ${formData.subject}

💬 *الرسالة:*
${formData.message}

━━━━━━━━━━━━━━━
🕐 ${new Date().toLocaleString('ar-DZ')}
    `.trim();

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown"
      })
    });

    return response.ok;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const sent = await sendToTelegram();
      
      if (sent) {
        toast.success("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast.error("حدث خطأ في الإرسال، يرجى المحاولة لاحقاً");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("حدث خطأ في الإرسال، يرجى المحاولة لاحقاً");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "info.yrlschool@gmail.com",
      link: "mailto:info.yrlschool@gmail.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Instagram,
      title: "انستغرام",
      value: "@info.yrlschool",
      link: "https://instagram.com/info.yrlschool",
      color: "from-pink-500 to-purple-500"
    },
    {
      icon: MessageCircle,
      title: "تلغرام",
      value: "تواصل عبر تلغرام",
      link: "https://t.me/info_yrlschool",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: MapPin,
      title: "الموقع",
      value: "الجزائر",
      link: "#",
      color: "from-red-500 to-orange-500"
    }
  ];

  const socialLinks = [
    { icon: Instagram, link: "https://instagram.com/info.yrlschool", label: "Instagram" },
    { icon: Mail, link: "mailto:info.yrlschool@gmail.com", label: "Gmail" }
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
              <Button size="sm">تجربة مجانية</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-28 pb-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                تواصل معنا
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              نحن هنا لمساعدتك! تواصل معنا للاستفسارات، الدعم الفني، أو طلب شراء البرنامج
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                target={info.link.startsWith("http") ? "_blank" : undefined}
                rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="block"
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-all hover:shadow-lg group cursor-pointer">
                  <CardContent className="p-5 text-center">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-3`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-border/50">
                <CardHeader id="contact-form">
                  <CardTitle className="flex items-center gap-2">
                    <Send className="w-5 h-5 text-primary" />
                    أرسل رسالة
                  </CardTitle>
                  <CardDescription>
                    املأ النموذج وسنرد عليك خلال 24 ساعة
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">الاسم الكامل *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          placeholder="أدخل اسمك"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">رقم الهاتف</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="رقم الهاتف"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder="example@email.com"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">الموضوع *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        placeholder="موضوع الرسالة"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">الرسالة *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        placeholder="اكتب رسالتك هنا..."
                        rows={5}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full gap-2" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>جاري الإرسال...</>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          إرسال الرسالة
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Info Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-4">لماذا تتواصل معنا؟</h3>
                  <ul className="space-y-3">
                    {[
                      "استفسارات عن المنتج والأسعار",
                      "طلب شراء النسخة الكاملة",
                      "الحصول على ملف التفعيل",
                      "الدعم الفني والمساعدة",
                      "اقتراحات وملاحظات"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3 className="font-bold text-lg">أوقات العمل</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>السبت - الخميس</span>
                      <span className="text-muted-foreground">8:00 ص - 6:00 م</span>
                    </div>
                    <div className="flex justify-between">
                      <span>الجمعة</span>
                      <span className="text-muted-foreground">مغلق</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4">تابعنا على</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-2">المطور</p>
                <p className="font-bold text-lg">{DEVELOPER_NAME}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-6">إجراءات سريعة</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="gap-2" onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}>
              <Send className="w-5 h-5" />
              شراء النسخة الكاملة - 1500 دج
            </Button>
            <Link to="/activate">
              <Button size="lg" variant="outline" className="gap-2">
                <ArrowRight className="w-5 h-5" />
                تفعيل البرنامج
              </Button>
            </Link>
            <Link to="/download">
              <Button size="lg" variant="outline" className="gap-2">
                <ArrowRight className="w-5 h-5" />
                تحميل البرنامج
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50 text-center text-sm text-muted-foreground">
        <Link to="/" className="text-primary hover:underline">
          العودة للصفحة الرئيسية
        </Link>
      </footer>
    </div>
  );
};

export default Contact;
