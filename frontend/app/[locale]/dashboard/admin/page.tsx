"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/navigation";
import {
  Users, UserCheck, Lock, Calendar, ShieldAlert, ChevronRight,
  UserPlus, ScrollText, ShieldCheck, Briefcase,
} from "lucide-react";
import api from "@/lib/api";
import { authService } from "@/lib/authService";

const ACCENT = "#5B4FE5";
const ACCENT_LIGHT = "#EEF2FF";

const CARD_STYLE: React.CSSProperties = {
  backgroundColor: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: 20,
  boxShadow: "var(--shadow-card)",
};

interface User {
  id: string;
  active: boolean;
  locked: boolean;
}

export default function AdminOverviewPage() {
  const t = useTranslations("AdminDashboard");
  const locale = useLocale();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<{ fullName: string } | null>(null);

  useEffect(() => {
    const s = authService.getSession();
    if (s) setSession({ fullName: s.fullName });
    api.get<User[]>("/api/admin/users").then((res) => setUsers(res.data)).finally(() => setLoading(false));
  }, []);

  const total = users.length;
  const active = users.filter((u) => u.active && !u.locked).length;
  const locked = users.filter((u) => u.locked).length;

  const today = new Date().toLocaleDateString(locale, {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const stats = [
    { label: t("totalUsers"), value: loading ? "—" : total, sub: t("totalUsersSub"), icon: <Users className="h-5 w-5" />, iconColor: "#5B4FE5", iconBg: "#EEF2FF" },
    { label: t("activeUsers"), value: loading ? "—" : active, sub: t("activeUsersSub"), icon: <UserCheck className="h-5 w-5" />, iconColor: "#22c55e", iconBg: "#f0fdf4" },
    { label: t("lockedAccounts"), value: loading ? "—" : locked, sub: t("lockedAccountsSub"), icon: <Lock className="h-5 w-5" />, iconColor: "#ef4444", iconBg: "#fef2f2" },
  ];

  const quickLinks = [
    { label: t("manageAllUsers"), href: "/dashboard/admin/users", icon: <Users className="h-4 w-4" style={{ color: ACCENT }} /> },
    { label: t("createNewAccount"), href: "/dashboard/admin/users/create", icon: <UserPlus className="h-4 w-4" style={{ color: ACCENT }} /> },
    { label: t("workersMonitor"), href: "/dashboard/admin/workers-monitor", icon: <ShieldAlert className="h-4 w-4" style={{ color: ACCENT }} /> },
    { label: t("contractValidation"), href: "/dashboard/admin/contracts", icon: <ShieldCheck className="h-4 w-4" style={{ color: ACCENT }} /> },
    { label: t("projects"), href: "/dashboard/admin/projects", icon: <Briefcase className="h-4 w-4" style={{ color: ACCENT }} /> },
    { label: t("auditLog"), href: "/dashboard/admin/audit-log", icon: <ScrollText className="h-4 w-4" style={{ color: ACCENT }} /> },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: 1100 }}>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} style={{ ...CARD_STYLE, padding: "1.5rem" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: "0.625rem", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: ACCENT }}>
          <ShieldAlert style={{ width: 12, height: 12 }} />
          {t("roleBadge")}
        </div>
        <h2 style={{ color: "var(--color-foreground)", fontSize: "1.85rem", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: "0.375rem" }}>
          {session?.fullName ? t("welcomeBack", { name: session.fullName }) : t("defaultTitle")}
        </h2>
        <p style={{ color: "var(--color-muted-foreground)", fontSize: "0.875rem" }}>{t("subtitle")}</p>
        <div style={{ marginTop: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Calendar style={{ width: 13, height: 13, color: "var(--color-muted-foreground)" }} />
          <span style={{ fontSize: "0.75rem", color: "var(--color-muted-foreground)" }}>{today}</span>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ ...CARD_STYLE, padding: "1.5rem" }}>
        <p style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.13em", color: "var(--color-muted-foreground)", marginBottom: "1.25rem" }}>{t("platformStats")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem" }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ minWidth: 130, paddingRight: i < stats.length - 1 ? "2.5rem" : 0, borderRight: i < stats.length - 1 ? "1px solid var(--color-border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: "0.5rem" }}>
                <span style={{ color: s.iconColor, display: "flex" }}>{s.icon}</span>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--color-muted-foreground)" }}>{s.label}</p>
              </div>
              <p style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-foreground)", lineHeight: 1 }}>{s.value}</p>
              <p style={{ fontSize: "0.75rem", color: s.iconColor, marginTop: 4, fontWeight: 600 }}>{s.sub}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} style={{ ...CARD_STYLE, padding: "1.5rem" }}>
        <p style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.13em", color: "var(--color-muted-foreground)", marginBottom: "1rem" }}>{t("quickActions")}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0.5rem" }}>
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 0.75rem", borderRadius: 10, border: "1px solid var(--color-border)", textDecoration: "none", transition: "background-color 0.12s, border-color 0.12s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = ACCENT_LIGHT; (e.currentTarget as HTMLElement).style.borderColor = `${ACCENT}35`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)"; }}>
              <div style={{ height: 28, width: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: ACCENT_LIGHT, flexShrink: 0 }}>{link.icon}</div>
              <span style={{ flex: 1, fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-foreground)" }}>{link.label}</span>
              <ChevronRight style={{ width: 14, height: 14, color: ACCENT, opacity: 0.4, flexShrink: 0 }} />
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
