import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("glass rounded-3xl p-6 sm:p-8", className)}
    >
      {children}
    </motion.div>
  );
}

export function MagicButton({
  children,
  onClick,
  className,
  variant = "primary",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "soft" | "outline";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles = {
    primary:
      "bg-[image:var(--gradient-glow)] text-primary-foreground glow-ring hover:brightness-105",
    soft: "bg-secondary text-secondary-foreground hover:bg-accent",
    outline: "border border-primary/40 text-primary hover:bg-primary/10",
  }[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.95 }}

      transition={{ type: "spring", stiffness: 380, damping: 20 }}
      className={cn(
        "font-heading relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        styles,
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-8 max-w-2xl text-center"
    >
      {eyebrow && (
        <p className="font-heading text-sm tracking-[0.3em] text-primary uppercase">{eyebrow}</p>
      )}
      <h2 className="font-heading mt-2 text-3xl font-bold text-foreground sm:text-4xl">
        <span className="text-dream">{title}</span>
      </h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative mx-auto w-full max-w-5xl px-4 py-16 sm:py-24", className)}>
      {children}
    </section>
  );
}
