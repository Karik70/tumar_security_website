import { motion } from "framer-motion";
import Calculator from "./Calculator";

interface CalculatorSectionProps {
  onRequestCallback: () => void;
}

export default function CalculatorSection({ onRequestCallback }: CalculatorSectionProps) {
  return (
    <section id="calculator" className="py-20 relative">
      <div className="absolute inset-0 ornament-pattern opacity-30" />
      <div className="container relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Рассчитайте <span className="gold-text">стоимость</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Получите предварительную оценку стоимости системы безопасности для вашего объекта
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Calculator onRequestCallback={onRequestCallback} />
        </motion.div>
      </div>
    </section>
  );
}
