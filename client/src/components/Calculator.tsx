import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Flame, Camera, AlertTriangle, ChevronRight, ChevronLeft, Calculator as CalcIcon, Phone, Info } from "lucide-react";

type ServiceType = "security" | "fire" | "video" | "panic" | null;
type ObjectType = "apartment" | "house" | "shop" | "office" | "warehouse" | null;

interface CalculatorProps {
  onRequestCallback: () => void;
}

// Pricing data based on real КП
const PRICES = {
  security: {
    windowSensor: 6680,      // Извещатель охранный звуковой
    motionSensor: 8770,      // Извещатель охранный объемный
    doorSensor: 2200,        // Датчик открытия двери
    siren: 4100,             // МАРС 12 КП сирена
    battery: 9200,           // Аккумулятор
    cablePerMeter: 200,      // Кабель UTP
    materials: 22500,        // Расходные материалы
    monthlyFee: 15000,       // Ежемесячная плата
  },
  fire: {
    smokeSensor: 4500,       // Датчик дымовой ИП 212-141
    manualPull: 4000,        // Извещатель пожарный ручной
    exitSign: 3500,          // Табло световое ВЫХОД
    siren: 4000,             // Оповещатель светозвуковой
    controlPanel: 90000,     // ВЭРС-ПК-2ТРИО
    battery: 9700,           // АКБ
    cablePerMeter: 170,      // Кабель КСВВнг
    materials: 7000,         // Расходные материалы
    monthlyFee: 5000,        // Ежемесячная плата
  },
  video: {
    camera: 11200,           // Dahua купольная 2Мп
    dvr4ch: 29100,           // 4-канальный регистратор
    dvr8ch: 45000,           // 8-канальный регистратор
    hdd1tb: 25000,           // Жесткий диск 1Тб
    hdd2tb: 40000,           // Жесткий диск 2Тб
    transmitter: 2500,       // Приемопередатчик
    powerSupply: 10300,      // Блок питания
    cablePerMeter: 200,      // Кабель UTP
    materials: 14000,        // Расходные материалы
    monthlyFee: 0,           // Нет ежемесячной платы
  },
  panic: {
    button: 6000,            // Тревожная кнопка
    powerSupply: 7000,       // Блок питания
    installation: 8000,      // Монтаж
    monthlyFee: 15000,       // Ежемесячная плата
  }
};

// Cable length estimates by object type (meters)
const CABLE_ESTIMATES = {
  apartment: 50,
  house: 100,
  shop: 150,
  office: 200,
  warehouse: 300,
};

export default function Calculator({ onRequestCallback }: CalculatorProps) {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState<ServiceType>(null);
  const [objectType, setObjectType] = useState<ObjectType>(null);
  const [windows, setWindows] = useState(2);
  const [doors, setDoors] = useState(1);
  const [rooms, setRooms] = useState(3);
  const [cameras, setCameras] = useState(4);

  const services = [
    { id: "security" as ServiceType, icon: Shield, title: "Охранная сигнализация", desc: "Защита от проникновения" },
    { id: "fire" as ServiceType, icon: Flame, title: "Пожарная сигнализация", desc: "Защита от пожара" },
    { id: "video" as ServiceType, icon: Camera, title: "Видеонаблюдение", desc: "Контроль и запись" },
    { id: "panic" as ServiceType, icon: AlertTriangle, title: "Тревожная кнопка", desc: "Экстренный вызов ГБР" },
  ];

  const objectTypes = [
    { id: "apartment" as ObjectType, title: "Квартира", desc: "до 100 м²" },
    { id: "house" as ObjectType, title: "Частный дом", desc: "100-300 м²" },
    { id: "shop" as ObjectType, title: "Магазин / Салон", desc: "до 150 м²" },
    { id: "office" as ObjectType, title: "Офис", desc: "50-300 м²" },
    { id: "warehouse" as ObjectType, title: "Склад", desc: "от 200 м²" },
  ];

  const calculatePrice = () => {
    if (!serviceType || !objectType) return { equipment: 0, monthly: 0, breakdown: [] };
    
    const cableLength = CABLE_ESTIMATES[objectType];
    let equipment = 0;
    let monthly = 0;
    const breakdown: { name: string; qty: number; price: number }[] = [];

    if (serviceType === "security") {
      const p = PRICES.security;
      
      // Window sensors
      breakdown.push({ name: "Датчики на окна (акустические)", qty: windows, price: windows * p.windowSensor });
      // Motion sensors (1 per 2 rooms, min 1)
      const motionCount = Math.max(1, Math.ceil(rooms / 2));
      breakdown.push({ name: "Датчики движения", qty: motionCount, price: motionCount * p.motionSensor });
      // Door sensors
      breakdown.push({ name: "Датчики открытия двери", qty: doors, price: doors * p.doorSensor });
      // Fixed items
      breakdown.push({ name: "Сирена", qty: 1, price: p.siren });
      breakdown.push({ name: "Аккумулятор", qty: 1, price: p.battery });
      breakdown.push({ name: "Кабель и монтажные материалы", qty: 1, price: cableLength * p.cablePerMeter + p.materials });
      
      equipment = breakdown.reduce((sum, item) => sum + item.price, 0);
      monthly = p.monthlyFee;
    }

    if (serviceType === "fire") {
      const p = PRICES.fire;
      
      // Smoke sensors (1 per room)
      breakdown.push({ name: "Дымовые датчики", qty: rooms, price: rooms * p.smokeSensor });
      // Fixed items
      breakdown.push({ name: "Ручной извещатель", qty: 1, price: p.manualPull });
      breakdown.push({ name: "Табло ВЫХОД", qty: 1, price: p.exitSign });
      breakdown.push({ name: "Звуковой оповещатель", qty: 1, price: p.siren });
      breakdown.push({ name: "Прибор приемо-контрольный", qty: 1, price: p.controlPanel });
      breakdown.push({ name: "Аккумулятор", qty: 1, price: p.battery });
      breakdown.push({ name: "Кабель и монтажные материалы", qty: 1, price: cableLength * p.cablePerMeter + p.materials });
      
      equipment = breakdown.reduce((sum, item) => sum + item.price, 0);
      monthly = p.monthlyFee;
    }

    if (serviceType === "video") {
      const p = PRICES.video;
      
      // Cameras
      breakdown.push({ name: "IP-камеры Dahua 2Мп", qty: cameras, price: cameras * p.camera });
      // DVR
      const dvrPrice = cameras <= 4 ? p.dvr4ch : p.dvr8ch;
      const dvrName = cameras <= 4 ? "Видеорегистратор 4-канальный" : "Видеорегистратор 8-канальный";
      breakdown.push({ name: dvrName, qty: 1, price: dvrPrice });
      // HDD
      const hddPrice = cameras <= 4 ? p.hdd1tb : p.hdd2tb;
      const hddName = cameras <= 4 ? "Жесткий диск 1Тб" : "Жесткий диск 2Тб";
      breakdown.push({ name: hddName, qty: 1, price: hddPrice });
      // Transmitters
      breakdown.push({ name: "Приемопередатчики", qty: cameras, price: cameras * p.transmitter });
      // Power supply
      breakdown.push({ name: "Блок питания", qty: 1, price: p.powerSupply });
      // Cable and materials
      breakdown.push({ name: "Кабель и монтажные материалы", qty: 1, price: cableLength * p.cablePerMeter + p.materials });
      
      equipment = breakdown.reduce((sum, item) => sum + item.price, 0);
      monthly = 0;
    }

    if (serviceType === "panic") {
      const p = PRICES.panic;
      
      breakdown.push({ name: "Тревожная кнопка", qty: 1, price: p.button });
      breakdown.push({ name: "Блок питания", qty: 1, price: p.powerSupply });
      breakdown.push({ name: "Монтажные работы", qty: 1, price: p.installation });
      
      equipment = breakdown.reduce((sum, item) => sum + item.price, 0);
      monthly = p.monthlyFee;
    }

    return { equipment, monthly, breakdown };
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const { equipment, monthly, breakdown } = calculatePrice();

  const nextStep = () => {
    if (step === 1 && serviceType) setStep(2);
    else if (step === 2 && objectType) setStep(3);
    else if (step === 3) setStep(4);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const reset = () => {
    setStep(1);
    setServiceType(null);
    setObjectType(null);
    setWindows(2);
    setDoors(1);
    setRooms(3);
    setCameras(4);
  };

  return (
    <div className="bg-background rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-card p-4 sm:p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
            <CalcIcon className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-semibold">Калькулятор стоимости</h3>
            <p className="text-sm text-muted-foreground">Предварительный расчёт</p>
          </div>
        </div>
        
        {/* Progress */}
        <div className="flex items-center gap-2 mt-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                s <= step ? "gold-gradient text-black" : "bg-muted text-muted-foreground"
              }`}>
                {s}
              </div>
              {s < 4 && (
                <div className={`flex-1 h-1 mx-2 rounded transition-colors ${
                  s < step ? "bg-accent" : "bg-muted"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Service Selection */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h4 className="font-semibold mb-4">Выберите услугу</h4>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setServiceType(service.id)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      serviceType === service.id
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <service.icon className={`w-6 h-6 mb-2 ${serviceType === service.id ? "gold-text" : "text-muted-foreground"}`} />
                    <div className="font-medium text-sm">{service.title}</div>
                    <div className="text-xs text-muted-foreground">{service.desc}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Object Type */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h4 className="font-semibold mb-4">Тип объекта</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {objectTypes.map((obj) => (
                  <button
                    key={obj.id}
                    onClick={() => setObjectType(obj.id)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      objectType === obj.id
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <div className="font-medium text-sm">{obj.title}</div>
                    <div className="text-xs text-muted-foreground">{obj.desc}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Parameters */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h4 className="font-semibold mb-4">Параметры объекта</h4>
              <div className="space-y-4">
                {(serviceType === "security" || serviceType === "fire") && (
                  <>
                    {serviceType === "security" && (
                      <>
                        <div>
                          <label className="block text-sm text-muted-foreground mb-2">Количество окон</label>
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <button
                                key={n}
                                onClick={() => setWindows(n)}
                                className={`w-10 h-10 rounded-lg border-2 font-medium transition-all ${
                                  windows === n ? "border-accent bg-accent/10 gold-text" : "border-border"
                                }`}
                              >
                                {n}{n === 6 ? "+" : ""}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm text-muted-foreground mb-2">Количество входов/дверей</label>
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4].map((n) => (
                              <button
                                key={n}
                                onClick={() => setDoors(n)}
                                className={`w-10 h-10 rounded-lg border-2 font-medium transition-all ${
                                  doors === n ? "border-accent bg-accent/10 gold-text" : "border-border"
                                }`}
                              >
                                {n}{n === 4 ? "+" : ""}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Количество помещений/комнат</label>
                      <div className="flex items-center gap-2 flex-wrap">
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <button
                            key={n}
                            onClick={() => setRooms(n)}
                            className={`w-10 h-10 rounded-lg border-2 font-medium transition-all ${
                              rooms === n ? "border-accent bg-accent/10 gold-text" : "border-border"
                            }`}
                          >
                            {n}{n === 10 ? "+" : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {serviceType === "video" && (
                  <div>
                    <label className="block text-sm text-muted-foreground mb-2">Количество камер</label>
                    <div className="flex items-center gap-2 flex-wrap">
                      {[2, 4, 6, 8].map((n) => (
                        <button
                          key={n}
                          onClick={() => setCameras(n)}
                          className={`w-12 h-10 rounded-lg border-2 font-medium transition-all ${
                            cameras === n ? "border-accent bg-accent/10 gold-text" : "border-border"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {serviceType === "panic" && (
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-sm text-muted-foreground">
                      Тревожная кнопка — это простое решение для экстренного вызова группы быстрого реагирования. 
                      Стоимость фиксированная и не зависит от параметров объекта.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 4: Result */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h4 className="font-semibold mb-4">Предварительный расчёт</h4>
              
              {/* Breakdown */}
              <div className="bg-card rounded-lg border border-border p-4 mb-4">
                <div className="text-sm font-medium mb-3 text-muted-foreground">Состав оборудования:</div>
                <div className="space-y-2">
                  {breakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} {item.qty > 1 && `(${item.qty} шт)`}
                      </span>
                      <span className="font-medium">~{formatPrice(item.price)} ₸</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-3 pt-3">
                  <div className="flex justify-between font-semibold">
                    <span>Оборудование и монтаж:</span>
                    <span className="gold-text">от {formatPrice(equipment)} ₸</span>
                  </div>
                  {monthly > 0 && (
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-muted-foreground">Ежемесячная плата:</span>
                      <span>{formatPrice(monthly)} ₸/мес</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bonus */}
              {serviceType !== "panic" && serviceType !== "video" && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 mb-4">
                  <div className="text-sm font-medium text-green-500">
                    🎁 Монтаж бесплатно при договоре на охрану от 1 года!
                  </div>
                </div>
              )}

              {/* Disclaimer */}
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-200/80">
                    <p className="font-medium text-amber-500 mb-1">Важно!</p>
                    <p>Указанная стоимость является ориентировочной. Окончательная цена определяется после <strong>бесплатного выезда инженера</strong> на объект и зависит от:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Площади и планировки помещения</li>
                      <li>Сложности монтажа</li>
                      <li>Типа выбранного оборудования</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Button 
                onClick={onRequestCallback}
                className="w-full gold-gradient text-black font-semibold py-6 text-lg hover:opacity-90 transition-opacity"
              >
                <Phone className="w-5 h-5 mr-2" />
                Заказать бесплатный выезд инженера
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Navigation */}
      <div className="bg-card p-4 border-t border-border flex justify-between">
        {step > 1 ? (
          <Button variant="outline" onClick={prevStep} className="gap-2">
            <ChevronLeft className="w-4 h-4" />
            Назад
          </Button>
        ) : (
          <div />
        )}
        
        {step < 4 ? (
          <Button 
            onClick={nextStep}
            disabled={(step === 1 && !serviceType) || (step === 2 && !objectType)}
            className="gold-gradient text-black font-semibold gap-2"
          >
            Далее
            <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button variant="outline" onClick={reset}>
            Новый расчёт
          </Button>
        )}
      </div>
    </div>
  );
}
