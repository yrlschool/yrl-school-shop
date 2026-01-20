import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Key, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  QrCode, 
  FileKey,
  Download,
  MessageCircle,
  Shield,
  Building
} from "lucide-react";
import { toast } from "sonner";
import { APP_NAME, SCHOOL_NAME, DEVELOPER_NAME } from "@/lib/config";

interface ActivationData {
  schoolName: string;
  licenseKey: string;
  expiryDate: string;
  features: string[];
}

const Activate = () => {
  const [activationCode, setActivationCode] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [activationStatus, setActivationStatus] = useState<"idle" | "success" | "error">("idle");
  const [activatedData, setActivatedData] = useState<ActivationData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get current activation from localStorage
  const currentActivation = localStorage.getItem("activationData");
  const isActivated = !!currentActivation;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const data = JSON.parse(content) as ActivationData;
        
        if (data.schoolName && data.licenseKey) {
          // Save activation data
          localStorage.setItem("activationData", JSON.stringify(data));
          localStorage.setItem("customSchoolName", data.schoolName);
          
          setActivatedData(data);
          setActivationStatus("success");
          toast.success(`تم التفعيل بنجاح! اسم المؤسسة: ${data.schoolName}`);
        } else {
          throw new Error("Invalid file format");
        }
      } catch (error) {
        setActivationStatus("error");
        toast.error("ملف التفعيل غير صالح! تأكد من صحة الملف");
      }
    };
    reader.readAsText(file);
  };

  const handleManualActivation = async () => {
    if (!activationCode.trim()) {
      toast.error("أدخل كود التفعيل");
      return;
    }

    setIsActivating(true);
    
    // Simulate activation check
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Demo activation - in production this would verify with a server
    if (activationCode.length >= 16) {
      const data: ActivationData = {
        schoolName: "مؤسستك التعليمية",
        licenseKey: activationCode,
        expiryDate: "2026-12-31",
        features: ["unlimited_students", "print_cards", "export_data", "priority_support"]
      };
      
      localStorage.setItem("activationData", JSON.stringify(data));
      localStorage.setItem("customSchoolName", data.schoolName);
      
      setActivatedData(data);
      setActivationStatus("success");
      toast.success("تم التفعيل بنجاح!");
    } else {
      setActivationStatus("error");
      toast.error("كود التفعيل غير صالح");
    }

    setIsActivating(false);
  };

  const handleDeactivate = () => {
    localStorage.removeItem("activationData");
    localStorage.removeItem("customSchoolName");
    setActivationStatus("idle");
    setActivatedData(null);
    toast.info("تم إلغاء التفعيل");
    window.location.reload();
  };

  const downloadSampleLicense = () => {
    const sampleData: ActivationData = {
      schoolName: "اسم مؤسستك هنا",
      licenseKey: "YRLSCHOOL-XXXX-XXXX-XXXX",
      expiryDate: "2026-12-31",
      features: ["unlimited_students", "print_cards", "export_data"]
    };
    
    const blob = new Blob([JSON.stringify(sampleData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "license-sample.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.info("تم تحميل ملف نموذجي - هذا مثال فقط وليس ملف تفعيل حقيقي");
  };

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
            <Link to="/contact">
              <Button variant="outline" size="sm">تواصل معنا</Button>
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
              <Key className="w-4 h-4" />
              تفعيل البرنامج
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                تفعيل {APP_NAME}
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              فعّل نسختك لتخصيص اسم المؤسسة وفتح جميع المميزات
            </p>
          </motion.div>
        </div>
      </section>

      {/* Current Status */}
      <section className="py-4 px-4">
        <div className="container mx-auto max-w-3xl">
          <Card className={`border-2 ${isActivated ? 'border-green-500/50 bg-green-500/5' : 'border-orange-500/50 bg-orange-500/5'}`}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                {isActivated ? (
                  <CheckCircle className="w-10 h-10 text-green-500" />
                ) : (
                  <AlertCircle className="w-10 h-10 text-orange-500" />
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-lg">
                    {isActivated ? "البرنامج مفعّل" : "النسخة التجريبية"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isActivated 
                      ? `اسم المؤسسة: ${localStorage.getItem("customSchoolName") || SCHOOL_NAME}` 
                      : "فعّل البرنامج لتخصيص اسم المؤسسة"
                    }
                  </p>
                </div>
                {isActivated && (
                  <Button variant="destructive" size="sm" onClick={handleDeactivate}>
                    إلغاء التفعيل
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Activation Methods */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="grid md:grid-cols-2 gap-6">
            {/* File Upload */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/30 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileKey className="w-5 h-5 text-primary" />
                    ملف التفعيل
                  </CardTitle>
                  <CardDescription>
                    ارفع ملف الترخيص (.json) الذي حصلت عليه عند الشراء
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button 
                    variant="outline" 
                    className="w-full h-24 border-dashed gap-3"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-6 h-6" />
                    <div className="text-right">
                      <span className="block font-medium">اختر ملف التفعيل</span>
                      <span className="text-xs text-muted-foreground">license.json</span>
                    </div>
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full mt-3 text-xs"
                    onClick={downloadSampleLicense}
                  >
                    <Download className="w-3 h-3 ml-1" />
                    تحميل ملف نموذجي
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Manual Code */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/30 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="w-5 h-5 text-primary" />
                    كود التفعيل
                  </CardTitle>
                  <CardDescription>
                    أدخل كود التفعيل الذي استلمته عبر البريد أو الواتساب
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="code">كود التفعيل</Label>
                    <Input
                      id="code"
                      value={activationCode}
                      onChange={(e) => setActivationCode(e.target.value.toUpperCase())}
                      placeholder="YRLSCHOOL-XXXX-XXXX-XXXX"
                      className="font-mono text-center tracking-wider"
                    />
                  </div>
                  <Button 
                    className="w-full gap-2" 
                    onClick={handleManualActivation}
                    disabled={isActivating}
                  >
                    {isActivating ? (
                      "جاري التحقق..."
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        تفعيل
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Message */}
      {activationStatus === "success" && activatedData && (
        <section className="py-4 px-4">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="border-2 border-green-500/50 bg-green-500/5">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold text-xl mb-2">تم التفعيل بنجاح!</h3>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center justify-center gap-2">
                      <Building className="w-4 h-4" />
                      اسم المؤسسة: <strong>{activatedData.schoolName}</strong>
                    </p>
                    <p>تاريخ الانتهاء: {activatedData.expiryDate}</p>
                  </div>
                  <Button className="mt-4" onClick={() => window.location.reload()}>
                    تحديث التطبيق
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      )}

      {/* How to Get License */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold mb-6">كيف أحصل على ملف التفعيل؟</h2>
          
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { step: "1", title: "اختر الخطة", desc: "اختر الخطة المناسبة لاحتياجاتك" },
              { step: "2", title: "تواصل معنا", desc: "عبر واتساب أو البريد الإلكتروني" },
              { step: "3", title: "استلم الملف", desc: "نرسل لك ملف التفعيل باسم مؤسستك" }
            ].map((item) => (
              <Card key={item.step} className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="gap-2">
                <MessageCircle className="w-5 h-5" />
                طلب ملف التفعيل
              </Button>
            </Link>
            <Link to="/">
              <Button size="lg" variant="outline" className="gap-2">
                الصفحة الرئيسية
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50 text-center text-sm text-muted-foreground">
        <p>صنع بواسطة {DEVELOPER_NAME}</p>
        <Link to="/" className="text-primary hover:underline mt-2 inline-block">
          العودة للصفحة الرئيسية
        </Link>
      </footer>
    </div>
  );
};

export default Activate;
