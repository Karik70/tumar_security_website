import { motion } from "framer-motion";
import { FileCheck, ExternalLink } from "lucide-react";

const LICENSE_PROJECT = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/jinMEzNYIECYkTka.pdf";
const LICENSE_INSTALL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/kuFpFFeGGFLotnoN.pdf";
const LICENSE_SMR = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663173649421/EZxHBaYwvsmnrsZz.pdf";

const licenses = [
  {
    title: "Проектная деятельность",
    number: "ГСЛ № 0006032",
    date: "10.08.2010",
    issuer: "Агентство РК по делам строительства",
    category: "III Категория",
    description: "Проектирование пожарно-охранной сигнализации и слаботочных систем",
    url: LICENSE_PROJECT,
  },
  {
    title: "Монтаж и наладка",
    number: "ES №000002",
    date: "14.08.2010",
    issuer: "МВД РК, Комитет дорожной полиции",
    category: "",
    description: "Монтаж, наладка и техническое обслуживание средств охранной сигнализации",
    url: LICENSE_INSTALL,
  },
  {
    title: "Строительно-монтажные работы",
    number: "ГЛС № 0004424",
    date: "10.12.2009",
    issuer: "Агентство РК по делам строительства",
    category: "III Категория",
    description: "Монтаж технологического оборудования, инженерных сетей и систем",
    url: LICENSE_SMR,
  },
];

export default function LicensesSection() {
  return (
    <section id="licenses" className="py-20 bg-card">
      <div className="container">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Государственные <span className="gold-text">лицензии</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Все работы выполняются на основании государственных лицензий Республики Казахстан
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {licenses.map((license, index) => (
            <motion.a
              key={index}
              href={license.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 rounded-xl bg-background border border-border hover:border-accent/50 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileCheck className="w-6 h-6 text-black" />
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              
              <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                {license.title}
              </h3>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Номер:</span>
                  <span className="font-medium gold-text">{license.number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Дата выдачи:</span>
                  <span>{license.date}</span>
                </div>
                {license.category && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Категория:</span>
                    <span>{license.category}</span>
                  </div>
                )}
              </div>
              
              <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                {license.description}
              </p>
              
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  {license.issuer}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-muted-foreground">
            Нажмите на карточку лицензии, чтобы просмотреть оригинал документа
          </p>
        </motion.div>
      </div>
    </section>
  );
}
