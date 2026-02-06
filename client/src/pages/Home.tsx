import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import LicensesSection from "@/components/LicensesSection";
import CalculatorSection from "@/components/CalculatorSection";
import { Shield, Phone, Mail, MapPin, CheckCircle, Camera, Bell, Users, Clock, Award, Cpu, Eye, Home as HomeIcon, Building2, ChevronDown, Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/oTbSXElmrMjNbZZy.jpg";
const HERO_BG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/wUjWJXZDxuAcUxsh.webp";
const ABOUT_BG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/exsOsGrlyEYHijzJ.webp";
const VIDEO_BG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/KJdxWxLgKJHjUDxK.webp";
const B2B_BG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/SXGPzIUJhKQEpuFc.webp";
const B2C_BG = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/bcDKddShcgFnPYMp.webp";

const WHATSAPP_NUMBER = "77013679805";
const COMPANY_EMAIL = "tumar.g.s@gmail.com";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    objectType: "",
    comment: ""
  });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.");
      setFormData({ name: "", phone: "", email: "", objectType: "", comment: "" });
    },
    onError: (error) => {
      toast.error("Ошибка при отправке заявки. Попробуйте позже.");
      console.error(error);
    }
  });

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Здравствуйте! Интересуюсь услугами охраны.`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* WhatsApp Floating Button */}
      <button
        onClick={openWhatsApp}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-lg transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Тұмар Жарық" className="h-10 sm:h-12 w-auto" />
            <span className="font-serif text-lg font-semibold hidden sm:block gold-text">Тұмар Жарық</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('about')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">О нас</button>
            <button onClick={() => scrollToSection('services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Услуги</button>
            <button onClick={() => scrollToSection('equipment')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Оборудование</button>
            <button onClick={() => scrollToSection('calculator')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Калькулятор</button>
            <button onClick={() => scrollToSection('licenses')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Лицензии</button>
            <button onClick={() => scrollToSection('contact')} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Контакты</button>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              onClick={() => scrollToSection('contact')}
              className="gold-gradient text-black font-semibold hover:opacity-90 transition-opacity hidden sm:flex"
            >
              <Phone className="w-4 h-4 mr-2" />
              Связаться
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Меню"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b border-border"
            >
              <div className="container py-4 flex flex-col gap-4">
                <button onClick={() => scrollToSection('about')} className="text-left py-2 text-foreground hover:text-accent transition-colors">О нас</button>
                <button onClick={() => scrollToSection('services')} className="text-left py-2 text-foreground hover:text-accent transition-colors">Услуги</button>
                <button onClick={() => scrollToSection('equipment')} className="text-left py-2 text-foreground hover:text-accent transition-colors">Оборудование</button>
                <button onClick={() => scrollToSection('calculator')} className="text-left py-2 text-foreground hover:text-accent transition-colors">Калькулятор</button>
                <button onClick={() => scrollToSection('licenses')} className="text-left py-2 text-foreground hover:text-accent transition-colors">Лицензии</button>
                <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-foreground hover:text-accent transition-colors">Контакты</button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="gold-gradient text-black font-semibold hover:opacity-90 transition-opacity w-full"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Связаться
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 sm:pt-16 px-4">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 ornament-pattern" />
        
        <motion.div 
          className="relative z-10 container text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img 
            src={LOGO_URL} 
            alt="Тұмар Жарық" 
            className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 sm:mb-8 drop-shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-balance">
            <span className="gold-text">Тұмар Жарық</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Интеллектуальные системы безопасности нового поколения
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('contact')}
              className="gold-gradient text-black font-semibold text-lg px-8 hover:opacity-90 transition-opacity"
            >
              Бесплатный аудит
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('services')}
              className="border-2 gold-border text-foreground hover:bg-accent/10 text-lg px-8"
            >
              Наши услуги
            </Button>
          </div>
          
          <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section id="about" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
        <div className="container relative z-10">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { number: "15+", label: "Лет опыта", icon: Award },
              { number: "500+", label: "Клиентов", icon: Users },
              { number: "24/7", label: "Мониторинг", icon: Clock },
              { number: "100%", label: "Надежность", icon: Shield },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center p-4 sm:p-6 rounded-lg bg-card/50 border border-border hover:border-accent/50 transition-colors"
                variants={fadeInUp}
              >
                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-3 sm:mb-4 gold-text" />
                <div className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold gold-text mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${ABOUT_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                <span className="gold-text">15 лет</span> на страже вашей безопасности
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                ТОО "Тұмар Жарық" — это команда профессионалов с многолетним опытом в сфере охранных услуг и слаботочных систем. Мы обеспечиваем комплексную защиту объектов любой сложности по всей территории Астаны.
              </p>
              <ul className="space-y-4">
                {[
                  "Сертифицированные инженеры и монтажники",
                  "Собственный центральный пульт охраны",
                  "Группы быстрого реагирования",
                  "Гарантийное и постгарантийное обслуживание"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 gold-text flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-video rounded-lg overflow-hidden border-2 gold-border">
                <img 
                  src={ABOUT_BG} 
                  alt="Центр мониторинга" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg border border-border shadow-xl">
                <div className="font-serif text-3xl font-bold gold-text">500+</div>
                <div className="text-sm text-muted-foreground">объектов под охраной</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-card">
        <div className="container">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Наши <span className="gold-text">услуги</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Полный спектр охранных услуг и слаботочных систем для бизнеса и частных лиц
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Bell,
                title: "Пультовая охрана",
                description: "Круглосуточный мониторинг объектов с мгновенной реакцией на тревожные сигналы. Оборудование «Барьер» с передачей на ПЦН.",
                features: ["Барьер-К4", "GSM/GPRS связь", "Выезд ГБР"]
              },
              {
                icon: Camera,
                title: "Видеонаблюдение",
                description: "Профессиональные системы видеонаблюдения от мировых лидеров Dahua и Hikvision с AI-аналитикой.",
                features: ["4K разрешение", "ColorVu ночная съемка", "Облачный доступ"]
              },
              {
                icon: Cpu,
                title: "ОПС Болид и ВЭРС",
                description: "Проектирование и монтаж интегрированных систем охранно-пожарной сигнализации для объектов любой сложности.",
                features: ["ИСО Орион", "Адресные системы", "Интеграция СКУД"]
              },
              {
                icon: Building2,
                title: "Для бизнеса",
                description: "Комплексная защита коммерческих объектов: офисы, склады, торговые центры, производственные площадки.",
                features: ["Аудит безопасности", "Индивидуальные решения", "Техподдержка 24/7"]
              },
              {
                icon: HomeIcon,
                title: "Для дома",
                description: "Надежная охрана квартир и коттеджей с дополнительными датчиками протечки, дыма и газа.",
                features: ["Установка за 1 день", "Мобильное приложение", "Тревожная кнопка"]
              },
              {
                icon: Eye,
                title: "Обслуживание",
                description: "Профессиональное техническое обслуживание всех типов слаботочных систем с гарантией качества.",
                features: ["Плановое ТО", "Экстренный ремонт", "Модернизация"]
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                className="group p-6 rounded-lg bg-background border border-border hover:border-accent/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="py-20 relative">
        <div className="container">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Профессиональное <span className="gold-text">оборудование</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Мы работаем только с проверенными мировыми и отечественными производителями
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Video Surveillance */}
            <motion.div
              className="relative rounded-xl overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={VIDEO_BG} alt="Видеонаблюдение" className="w-full h-64 sm:h-80 object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">Dahua & Hikvision</h3>
                <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">Интеллектуальное видеонаблюдение с AI-аналитикой</p>
                <div className="flex flex-wrap gap-2">
                  {["4K Ultra HD", "ColorVu", "AcuSense", "Smart Search"].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs rounded-full bg-accent/20 gold-text border border-accent/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Alarm Systems */}
            <motion.div
              className="relative rounded-xl overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={B2B_BG} alt="Охранные системы" className="w-full h-64 sm:h-80 object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">Барьер, Болид, ВЭРС</h3>
                <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">Надежные системы охранно-пожарной сигнализации</p>
                <div className="flex flex-wrap gap-2">
                  {["ИСО Орион", "Барьер-К4", "ВЭРС-HYBRID", "Адресные системы"].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs rounded-full bg-accent/20 gold-text border border-accent/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B2B & B2C Section */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* B2B */}
            <motion.div
              className="relative rounded-xl overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img src={B2B_BG} alt="Для бизнеса" className="w-full h-72 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <Building2 className="w-6 h-6 sm:w-8 sm:h-8 gold-text" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">Для бизнеса</h3>
                </div>
                <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Охрана складов и офисов</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Интеграция СКУД</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Аудит безопасности</span>
                  </li>
                </ul>
                <Button className="gold-gradient text-black font-semibold text-sm sm:text-base" onClick={() => scrollToSection('contact')}>
                  Заказать консультацию
                </Button>
              </div>
            </motion.div>

            {/* B2C */}
            <motion.div
              className="relative rounded-xl overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <img src={B2C_BG} alt="Для дома" className="w-full h-72 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <HomeIcon className="w-6 h-6 sm:w-8 sm:h-8 gold-text" />
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">Для дома</h3>
                </div>
                <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Охрана квартир и коттеджей</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Датчики протечки и дыма</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 gold-text flex-shrink-0" />
                    <span>Мобильное управление</span>
                  </li>
                </ul>
                <Button className="gold-gradient text-black font-semibold text-sm sm:text-base" onClick={() => scrollToSection('contact')}>
                  Рассчитать стоимость
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <CalculatorSection onRequestCallback={() => scrollToSection('contact')} />

      {/* Licenses Section */}
      <LicensesSection />

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gold-gradient opacity-10" />
        <div className="absolute inset-0 ornament-pattern" />
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Начните защиту <span className="gold-text">сегодня</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Закажите бесплатный аудит безопасности вашего объекта и получите индивидуальное коммерческое предложение
            </p>
            <Button 
              size="lg" 
              onClick={() => scrollToSection('contact')}
              className="gold-gradient text-black font-semibold text-lg px-10 hover:opacity-90 transition-opacity"
            >
              <Phone className="w-5 h-5 mr-2" />
              Получить консультацию
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                Свяжитесь <span className="gold-text">с нами</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Наши специалисты готовы ответить на все ваши вопросы и помочь подобрать оптимальное решение для вашего объекта.
              </p>
              
              <div className="space-y-6">
                <a href="tel:+77013679805" className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border hover:border-accent/50 transition-colors group">
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Телефон</div>
                    <div className="text-lg font-semibold">+7 (701) 367 98 05</div>
                  </div>
                </a>
                
                <a href={`mailto:${COMPANY_EMAIL}`} className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border hover:border-accent/50 transition-colors group">
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="text-lg font-semibold">{COMPANY_EMAIL}</div>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border">
                  <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Адрес</div>
                    <div className="text-lg font-semibold">г. Астана, ул. С. Мендешева, 25</div>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <button 
                  onClick={openWhatsApp}
                  className="flex items-center gap-4 p-4 rounded-lg bg-green-500/10 border border-green-500/30 hover:border-green-500/50 transition-colors group w-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-muted-foreground">WhatsApp</div>
                    <div className="text-lg font-semibold text-green-500">Написать в WhatsApp</div>
                  </div>
                </button>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-background rounded-xl p-8 border border-border">
                <h3 className="font-serif text-xl font-semibold mb-6">Оставить заявку</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Ваше имя</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                      placeholder="Введите имя"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Телефон</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                      placeholder="+7 (___) ___ __ __"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                      placeholder="example@mail.ru"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Тип объекта</label>
                    <select 
                      className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors"
                      value={formData.objectType}
                      onChange={(e) => setFormData({ ...formData, objectType: e.target.value })}
                    >
                      <option value="">Выберите тип</option>
                      <option value="office">Офис</option>
                      <option value="warehouse">Склад</option>
                      <option value="shop">Магазин</option>
                      <option value="apartment">Квартира</option>
                      <option value="house">Частный дом</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Комментарий</label>
                    <textarea 
                      className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-accent focus:outline-none transition-colors resize-none"
                      rows={3}
                      placeholder="Опишите ваши потребности"
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full gold-gradient text-black font-semibold py-6 text-lg hover:opacity-90 transition-opacity"
                    disabled={submitMutation.isPending}
                  >
                    {submitMutation.isPending ? "Отправка..." : "Отправить заявку"}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Тұмар Жарық" className="h-10 w-auto" />
              <div>
                <div className="font-serif font-semibold gold-text">Тұмар Жарық</div>
                <div className="text-xs text-muted-foreground">ТОО "Тұмар Жарық"</div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground text-center">
              © 2011–2026 Все права защищены. Безопасность не имеет цены!
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:+77013679805" className="text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href={`mailto:${COMPANY_EMAIL}`} className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <button onClick={openWhatsApp} className="text-green-500 hover:text-green-400 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
