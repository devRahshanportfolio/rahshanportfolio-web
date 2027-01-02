"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  User,
  Dumbbell,
  Layers,
  Award,
  HelpCircle,
  FileText,
  Mail,
  MessageCircle,
  LogOut,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Star,
} from "lucide-react";
import CloudinaryField from "./CloudinaryField";
import DeleteConfirmModal from "./DeleteConfirmModal";
import type {
  BenefitItem,
  FaqItem,
  InsightItem,
  LegalPage,
  ProcessStep,
  ProgramItem,
  ResultItem,
  SiteSettings,
} from "@/lib/types";

type TabId =
  | "site"
  | "stats_quote"
  | "coach"
  | "programs"
  | "benefits_process"
  | "results"
  | "faqs"
  | "insights"
  | "contact_legal"
  | "inquiries";

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  program_interest: string;
  primary_goal: string;
  message: string;
  status: string;
  created_at: string;
}

interface PendingDelete {
  title: string;
  itemName?: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => Promise<void> | void;
}

export default function AdminDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Active tab & toast
  const [tab, setTab] = useState<TabId>("site");
  const [saving, setSaving] = useState(false);
  const [savingResultId, setSavingResultId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  // CMS Data State
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [editingProgram, setEditingProgram] = useState<ProgramItem | null>(null);
  const [benefits, setBenefits] = useState<BenefitItem[]>([]);
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>([]);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [legalPages, setLegalPages] = useState<LegalPage[]>([]);
  const [insights, setInsights] = useState<InsightItem[]>([]);
  const [editingInsight, setEditingInsight] = useState<InsightItem | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await pendingDelete.onConfirm();
      setPendingDelete(null);
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const loadAllData = useCallback(async () => {
    try {
      const [sRes, pRes, secRes, insRes, inqRes] = await Promise.all([
        fetch("/api/admin/settings"),
        fetch("/api/admin/programs"),
        fetch("/api/admin/sections"),
        fetch("/api/admin/insights"),
        fetch("/api/admin/inquiries"),
      ]);
      if (sRes.ok) setSettings(await sRes.json());
      if (pRes.ok) setPrograms(await pRes.json());
      if (secRes.ok) {
        const sec = await secRes.json();
        setBenefits(sec.benefits || []);
        setProcessSteps(sec.processSteps || []);
        setResults(sec.results || []);
        setFaqs(sec.faqs || []);
        setLegalPages(sec.legalPages || []);
      }
      if (insRes.ok) setInsights(await insRes.json());
      if (inqRes.ok) setInquiries(await inqRes.json());
    } catch (e) {
      console.error("Load admin data error:", e);
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        setAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          loadAllData();
        }
      })
      .finally(() => setAuthLoading(false));
  }, [loadAllData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      setAuthenticated(true);
      await loadAllData();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  }

  async function saveSettings() {
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      showToast("ok", "Site settings saved and published!");
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function saveSection(type: string, items: unknown) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      showToast("ok", "Section updated and published!");
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function saveProgram() {
    if (!editingProgram) return;
    setSaving(true);
    try {
      const isNew = !editingProgram.id;
      const res = await fetch("/api/admin/programs", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProgram),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save program");
      setEditingProgram(null);
      await loadAllData();
      showToast("ok", isNew ? "Program created!" : "Program updated!");
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  function requestDeleteProgram(program: ProgramItem) {
    setPendingDelete({
      title: "Delete Program",
      itemName: program.title,
      description: "This will permanently remove this program from the website.",
      onConfirm: async () => {
        const res = await fetch("/api/admin/programs", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: program.id }),
        });
        if (!res.ok) throw new Error("Failed to delete program");
        await loadAllData();
        showToast("ok", "Program deleted");
      },
    });
  }

  async function saveSingleResult(r: ResultItem, idx: number) {
    setSavingResultId(r.id);
    try {
      const isNew = r.id <= 0;
      const res = await fetch("/api/admin/results", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...r, sort_order: r.sort_order || idx + 1 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save result");
      if (isNew && data.id) {
        setResults((prev) =>
          prev.map((item) =>
            item.id === r.id ? { ...item, id: Number(data.id) } : item
          )
        );
      }
      showToast("ok", isNew ? "Result added!" : "Result saved!");
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Failed to save result");
    } finally {
      setSavingResultId(null);
    }
  }

  function deleteSingleResult(r: ResultItem) {
    setPendingDelete({
      title: "Delete Client Result",
      itemName: r.author_name || "Client Transformation",
      description:
        r.id <= 0
          ? "This will remove this unsaved transformation from the list."
          : "This will permanently delete this client result from the website.",
      onConfirm: async () => {
        if (r.id <= 0) {
          setResults((prev) => prev.filter((item) => item.id !== r.id));
          return;
        }
        const res = await fetch("/api/admin/results", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: r.id }),
        });
        if (!res.ok) throw new Error("Failed to delete result");
        setResults((prev) => prev.filter((item) => item.id !== r.id));
        showToast("ok", "Result deleted");
      },
    });
  }

  async function saveInsight() {
    if (!editingInsight) return;
    setSaving(true);
    try {
      const isNew = !editingInsight.id;
      const res = await fetch("/api/admin/insights", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingInsight),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save article");
      setEditingInsight(null);
      await loadAllData();
      showToast("ok", isNew ? "Article published!" : "Article updated!");
    } catch (e) {
      showToast("err", e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  function requestDeleteInsight(post: InsightItem) {
    setPendingDelete({
      title: "Delete Insight Article",
      itemName: post.title,
      description: "This will permanently delete this article from the website.",
      onConfirm: async () => {
        const res = await fetch("/api/admin/insights", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: post.id }),
        });
        if (!res.ok) throw new Error("Failed to delete article");
        await loadAllData();
        showToast("ok", "Article deleted");
      },
    });
  }

  async function updateInquiryStatus(id: number, status: string) {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await loadAllData();
  }

  function requestDeleteInquiry(inq: Inquiry) {
    const contactInfo = [inq.email, inq.phone].filter(Boolean).join(" • ");
    setPendingDelete({
      title: "Delete Inquiry",
      itemName: inq.name
        ? contactInfo
          ? `${inq.name} (${contactInfo})`
          : inq.name
        : contactInfo,
      description: "This will permanently delete this contact inquiry.",
      onConfirm: async () => {
        const res = await fetch("/api/admin/inquiries", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: inq.id }),
        });
        if (!res.ok) throw new Error("Failed to delete inquiry");
        await loadAllData();
        showToast("ok", "Inquiry deleted");
      },
    });
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-teal-deep" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-obsidian text-cream flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-cream text-ink rounded-[24px] p-8 sm:p-10 shadow-2xl flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="heading-display text-4xl font-bold text-ink">
              Admin Login
            </h1>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              <span>Admin Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email or username"
                className="rounded-xl border border-stone-border bg-white px-4 py-3 text-sm focus:outline-none focus:border-cobalt"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              <span>Password</span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-stone-border bg-white px-4 py-3 pr-11 text-sm focus:outline-none focus:border-cobalt"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </label>

            {loginError && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 w-full rounded-full bg-obsidian text-cream py-3.5 font-medium text-sm hover:bg-teal-deep transition-colors disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In to RAHSHAN Admin"}
            </button>
          </form>

          <Link
            href="/"
            className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted hover:text-ink text-center"
          >
            ← Back to RAHSHAN Website
          </Link>
        </div>
      </div>
    );
  }

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "site", label: "Site & Hero", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "stats_quote", label: "Stats & Quote", icon: <Star className="w-4 h-4" /> },
    { id: "coach", label: "Coach / About", icon: <User className="w-4 h-4" /> },
    { id: "programs", label: "Programs", icon: <Dumbbell className="w-4 h-4" /> },
    {
      id: "benefits_process",
      label: "Benefits & Process",
      icon: <Layers className="w-4 h-4" />,
    },
    { id: "results", label: "Results", icon: <Award className="w-4 h-4" /> },
    { id: "faqs", label: "FAQs", icon: <HelpCircle className="w-4 h-4" /> },
    {
      id: "contact_legal",
      label: "Contact & Legal",
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: "inquiries",
      label: `Inquiries (${inquiries.filter((i) => i.status === "new").length})`,
      icon: <Mail className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink flex flex-col lg:flex-row">
      {/* Fixed Sidebar */}
      <aside className="sticky top-0 z-30 w-full lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:h-screen lg:overflow-y-auto bg-obsidian text-cream p-5 flex flex-col justify-between gap-6 shrink-0">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-cream text-obsidian font-display font-bold text-sm flex items-center justify-center">
                {(settings?.brand_name || "R").slice(0, 1)}
              </span>
              <span className="font-display font-bold text-xl tracking-wider uppercase">
                {settings?.brand_name || "RAHSHAN"} ADMIN
              </span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="text-cream/60 hover:text-cream"
              title="View live website"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>

          <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  tab === item.id
                    ? "bg-teal-deep text-white"
                    : "text-cream/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm text-cream/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-5 sm:p-8 lg:p-10 w-full">
        {toast && (
          <div
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-xl shadow-2xl text-sm font-medium ${
              toast.type === "ok"
                ? "bg-obsidian text-cream"
                : "bg-red-600 text-white"
            }`}
          >
            {toast.type === "ok" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <span>{toast.msg}</span>
          </div>
        )}

        {/* TAB 1: SITE & HERO */}
        {tab === "site" && settings && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Site, Hero &amp; Stats
              </h2>
              <button
                type="button"
                onClick={saveSettings}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <h3 className="font-semibold text-lg border-b border-stone-border pb-3">
                Brand &amp; Hero
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Brand Name"
                  value={settings.brand_name}
                  onChange={(v) => setSettings({ ...settings, brand_name: v })}
                />
                <TextField
                  label="Hero Credentials Badge"
                  value={settings.hero_credentials}
                  onChange={(v) =>
                    setSettings({ ...settings, hero_credentials: v })
                  }
                />
                <TextField
                  label="Hero Title"
                  value={settings.hero_title}
                  onChange={(v) => setSettings({ ...settings, hero_title: v })}
                />
                <TextField
                  label="Hero Subtitle"
                  value={settings.hero_subtitle}
                  onChange={(v) =>
                    setSettings({ ...settings, hero_subtitle: v })
                  }
                />
                <TextField
                  label="Hero CTA Button Text"
                  value={settings.hero_cta_text}
                  onChange={(v) =>
                    setSettings({ ...settings, hero_cta_text: v })
                  }
                />
                <TextField
                  label="Copyright Text"
                  value={settings.copyright_text}
                  onChange={(v) =>
                    setSettings({ ...settings, copyright_text: v })
                  }
                />
              </div>
              <TextAreaField
                label="Hero Description"
                value={settings.hero_description}
                onChange={(v) =>
                  setSettings({ ...settings, hero_description: v })
                }
              />
              <CloudinaryField
                label="Hero Background Video (Desktop MP4)"
                value={settings.hero_video_url}
                accept="video/*"
                onChange={(v) =>
                  setSettings({ ...settings, hero_video_url: v })
                }
              />
              <CloudinaryField
                label="Mobile Hero Video (MP4 — optional, falls back to desktop video)"
                value={settings.hero_mobile_video_url || ""}
                accept="video/*"
                onChange={(v) =>
                  setSettings({ ...settings, hero_mobile_video_url: v })
                }
              />
              <CloudinaryField
                label="Hero Poster / Fallback Image"
                value={settings.hero_poster_url}
                onChange={(v) =>
                  setSettings({ ...settings, hero_poster_url: v })
                }
              />
              <TextAreaField
                label="Scrolling Ticker Items (one per line)"
                rows={5}
                value={settings.ticker_items.join("\n")}
                onChange={(v) =>
                  setSettings({
                    ...settings,
                    ticker_items: v
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>
          </div>
        )}

        {/* TAB: STATS & FEATURED QUOTE */}
        {tab === "stats_quote" && settings && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Stats &amp; Featured Quote
              </h2>
              <button
                type="button"
                onClick={saveSettings}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Rating Number (e.g. 4.9)"
                  value={settings.stats_rating}
                  onChange={(v) =>
                    setSettings({ ...settings, stats_rating: v })
                  }
                />
                <TextField
                  label="Rating Label"
                  value={settings.stats_label}
                  onChange={(v) => setSettings({ ...settings, stats_label: v })}
                />
                <TextField
                  label="Client Name"
                  value={settings.featured_author}
                  onChange={(v) =>
                    setSettings({ ...settings, featured_author: v })
                  }
                />
                <TextField
                  label="Client Details / Meta"
                  value={settings.featured_meta}
                  onChange={(v) =>
                    setSettings({ ...settings, featured_meta: v })
                  }
                />
              </div>
              <TextAreaField
                label="Featured Client Quote"
                rows={4}
                value={settings.featured_quote}
                onChange={(v) =>
                  setSettings({ ...settings, featured_quote: v })
                }
              />
              <CloudinaryField
                label="Client Avatar Photo"
                value={settings.featured_avatar_url}
                onChange={(v) =>
                  setSettings({ ...settings, featured_avatar_url: v })
                }
              />
            </div>
          </div>
        )}

        {/* TAB 2: COACH / ABOUT */}
        {tab === "coach" && settings && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Your Coach Section
              </h2>
              <button
                type="button"
                onClick={saveSettings}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Section Title"
                  value={settings.coach_section_title}
                  onChange={(v) =>
                    setSettings({ ...settings, coach_section_title: v })
                  }
                />
                <TextField
                  label="Coach Name"
                  value={settings.coach_name}
                  onChange={(v) => setSettings({ ...settings, coach_name: v })}
                />
              </div>
              <TextField
                label="Coach Credentials"
                value={settings.coach_credentials}
                onChange={(v) =>
                  setSettings({ ...settings, coach_credentials: v })
                }
              />
              <TextField
                label="Bold Headline"
                value={settings.coach_headline}
                onChange={(v) =>
                  setSettings({ ...settings, coach_headline: v })
                }
              />
              <TextAreaField
                label="Bio Paragraph 1"
                value={settings.coach_bio_1}
                onChange={(v) => setSettings({ ...settings, coach_bio_1: v })}
              />
              <TextAreaField
                label="Bio Paragraph 2"
                value={settings.coach_bio_2}
                onChange={(v) => setSettings({ ...settings, coach_bio_2: v })}
              />
              <TextAreaField
                label="Bio Paragraph 3"
                value={settings.coach_bio_3}
                onChange={(v) => setSettings({ ...settings, coach_bio_3: v })}
              />
              <CloudinaryField
                label="Coach Portrait Image"
                value={settings.coach_image_url}
                onChange={(v) =>
                  setSettings({ ...settings, coach_image_url: v })
                }
              />
            </div>
          </div>
        )}

        {/* TAB 3: PROGRAMS */}
        {tab === "programs" && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Programs ({programs.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setEditingProgram({
                    id: 0,
                    slug: "",
                    title: "",
                    short_description: "",
                    level: "All levels",
                    duration: "12 weeks",
                    tags: "",
                    image_url: "",
                    overview: "",
                    availability_note: "",
                    included_items: [],
                    included_heading: "What's included",
                    cta_button_text: "Book a Free Intro Call",
                    results_heading: "Results",
                    result_quote: "",
                    result_author: "",
                    result_meta: "",
                    ready_heading: "Ready to Begin?",
                    ready_subtitle: "",
                    other_programs_heading: "Other programs",
                    sort_order: programs.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep"
              >
                <Plus className="w-4 h-4" />
                <span>Add Program</span>
              </button>
            </div>

            {editingProgram ? (
              <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-stone-border pb-3">
                  <h3 className="font-semibold text-lg">
                    {editingProgram.id ? "Edit Program" : "New Program"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingProgram(null)}
                    className="text-sm text-ink-muted hover:text-ink"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    label="Title"
                    value={editingProgram.title}
                    onChange={(v) =>
                      setEditingProgram({
                        ...editingProgram,
                        title: v,
                        slug: editingProgram.id
                          ? editingProgram.slug
                          : v
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/(^-|-$)/g, ""),
                      })
                    }
                  />
                  <TextField
                    label="URL Slug"
                    value={editingProgram.slug}
                    onChange={(v) =>
                      setEditingProgram({ ...editingProgram, slug: v })
                    }
                  />
                  <TextField
                    label="Level"
                    value={editingProgram.level}
                    onChange={(v) =>
                      setEditingProgram({ ...editingProgram, level: v })
                    }
                  />
                  <TextField
                    label="Duration"
                    value={editingProgram.duration}
                    onChange={(v) =>
                      setEditingProgram({ ...editingProgram, duration: v })
                    }
                  />
                </div>
                <TextField
                  label="Tags (e.g. Strength · Fat Loss · Custom Plan)"
                  value={editingProgram.tags}
                  onChange={(v) =>
                    setEditingProgram({ ...editingProgram, tags: v })
                  }
                />
                <TextAreaField
                  label="Card Short Description"
                  value={editingProgram.short_description}
                  onChange={(v) =>
                    setEditingProgram({
                      ...editingProgram,
                      short_description: v,
                    })
                  }
                />
                <TextAreaField
                  label="Full Page Overview"
                  rows={4}
                  value={editingProgram.overview}
                  onChange={(v) =>
                    setEditingProgram({ ...editingProgram, overview: v })
                  }
                />
                <TextField
                  label="Availability Note"
                  value={editingProgram.availability_note}
                  onChange={(v) =>
                    setEditingProgram({
                      ...editingProgram,
                      availability_note: v,
                    })
                  }
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    label="Included Section Heading"
                    value={editingProgram.included_heading || ""}
                    onChange={(v) =>
                      setEditingProgram({
                        ...editingProgram,
                        included_heading: v,
                      })
                    }
                  />
                  <TextField
                    label="CTA Button Text"
                    value={editingProgram.cta_button_text || ""}
                    onChange={(v) =>
                      setEditingProgram({
                        ...editingProgram,
                        cta_button_text: v,
                      })
                    }
                  />
                </div>
                <TextAreaField
                  label="What's Included (one item per line)"
                  rows={5}
                  value={editingProgram.included_items.join("\n")}
                  onChange={(v) =>
                    setEditingProgram({
                      ...editingProgram,
                      included_items: v
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
                <CloudinaryField
                  label="Program Cover Image"
                  value={editingProgram.image_url}
                  onChange={(v) =>
                    setEditingProgram({ ...editingProgram, image_url: v })
                  }
                />

                <div className="pt-4 border-t border-stone-border flex flex-col gap-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-teal-deep">
                    Program Inside Page — Results Section
                  </h4>
                  <TextField
                    label="Results Section Heading"
                    value={editingProgram.results_heading || ""}
                    onChange={(v) =>
                      setEditingProgram({
                        ...editingProgram,
                        results_heading: v,
                      })
                    }
                  />
                  <p className="text-xs text-ink-muted">
                    Client testimonials &amp; names shown in this section are
                    automatically pulled from the{" "}
                    <strong className="text-ink">Results</strong> tab in the
                    sidebar.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-border flex flex-col gap-4">
                  <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-teal-deep">
                    Program Inside Page — Inquiry &amp; Other Programs Headings
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      label="Inquiry Section Heading"
                      value={editingProgram.ready_heading || ""}
                      onChange={(v) =>
                        setEditingProgram({
                          ...editingProgram,
                          ready_heading: v,
                        })
                      }
                    />
                    <TextField
                      label="Other Programs Heading"
                      value={editingProgram.other_programs_heading || ""}
                      onChange={(v) =>
                        setEditingProgram({
                          ...editingProgram,
                          other_programs_heading: v,
                        })
                      }
                    />
                  </div>
                  <TextAreaField
                    label="Inquiry Section Subtitle"
                    rows={2}
                    value={editingProgram.ready_subtitle || ""}
                    onChange={(v) =>
                      setEditingProgram({
                        ...editingProgram,
                        ready_subtitle: v,
                      })
                    }
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingProgram(null)}
                    className="px-5 py-2.5 rounded-full border border-stone-border text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveProgram}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? "Saving..." : "Save Program"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {programs.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl border border-stone-border p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      {p.image_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="w-20 h-16 rounded-xl object-cover shrink-0 bg-stone-warm"
                        />
                      )}
                      <div>
                        <h3 className="font-semibold text-base text-ink">
                          {p.title}
                        </h3>
                        <p className="text-xs font-mono text-ink-muted mt-0.5">
                          {p.level} • {p.duration}
                        </p>
                        <p className="text-xs text-ink-muted line-clamp-2 mt-1">
                          {p.short_description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-border/60">
                      <button
                        type="button"
                        onClick={() => setEditingProgram(p)}
                        className="px-4 py-1.5 rounded-full bg-cream text-ink text-xs font-medium hover:bg-obsidian hover:text-cream transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => requestDeleteProgram(p)}
                        className="p-1.5 rounded-full text-red-600 hover:bg-red-50"
                        title="Delete program"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: BENEFITS & PROCESS */}
        {tab === "benefits_process" && (
          <div className="flex flex-col gap-8">
            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h2 className="heading-display text-3xl font-bold">
                  Benefits Cards
                </h2>
                <button
                  type="button"
                  onClick={() => saveSection("benefits", benefits)}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Benefits</span>
                </button>
              </div>
              {benefits.map((b, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-cream/60 border border-stone-border/70 flex flex-col gap-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <TextField
                      label={`Card ${idx + 1} Title`}
                      value={b.title}
                      onChange={(v) => {
                        const copy = [...benefits];
                        copy[idx] = { ...copy[idx], title: v };
                        setBenefits(copy);
                      }}
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted">
                        Card Theme
                      </label>
                      <select
                        value={b.variant}
                        onChange={(e) => {
                          const copy = [...benefits];
                          copy[idx] = {
                            ...copy[idx],
                            variant: e.target.value as "default" | "inverted",
                          };
                          setBenefits(copy);
                        }}
                        className="rounded-xl border border-stone-border bg-cream-light px-3.5 py-2.5 text-sm"
                      >
                        <option value="default">Light (White)</option>
                        <option value="inverted">Dark (Deep Teal)</option>
                      </select>
                    </div>
                  </div>
                  <TextAreaField
                    label="Description"
                    rows={2}
                    value={b.description}
                    onChange={(v) => {
                      const copy = [...benefits];
                      copy[idx] = { ...copy[idx], description: v };
                      setBenefits(copy);
                    }}
                  />
                  <CloudinaryField
                    label="Optional Background Image"
                    value={b.image_url}
                    onChange={(v) => {
                      const copy = [...benefits];
                      copy[idx] = { ...copy[idx], image_url: v };
                      setBenefits(copy);
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h2 className="heading-display text-3xl font-bold">
                  4-Step Process
                </h2>
                <button
                  type="button"
                  onClick={() => saveSection("processSteps", processSteps)}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Process Steps</span>
                </button>
              </div>
              {processSteps.map((s, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-cream/60 border border-stone-border/70 flex flex-col gap-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <TextField
                      label="Tab Label"
                      value={s.tab_label}
                      onChange={(v) => {
                        const copy = [...processSteps];
                        copy[idx] = { ...copy[idx], tab_label: v };
                        setProcessSteps(copy);
                      }}
                    />
                    <TextField
                      label="Step Title"
                      value={s.title}
                      onChange={(v) => {
                        const copy = [...processSteps];
                        copy[idx] = { ...copy[idx], title: v };
                        setProcessSteps(copy);
                      }}
                    />
                  </div>
                  <TextAreaField
                    label="Step Description"
                    rows={2}
                    value={s.description}
                    onChange={(v) => {
                      const copy = [...processSteps];
                      copy[idx] = { ...copy[idx], description: v };
                      setProcessSteps(copy);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: RESULTS */}
        {tab === "results" && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Client Results ({results.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setResults([
                    {
                      id: -Date.now(),
                      quote: "",
                      author_name: "",
                      author_meta: "",
                      before_image_url: "",
                      after_image_url: "",
                      before_position: 20,
                      after_position: 20,
                      sort_order: results.length + 1,
                    },
                    ...results,
                  ])
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Result</span>
              </button>
            </div>

            {/* Results Page Headings & CTA Texts */}
            {settings && (
              <div className="bg-white rounded-2xl border border-stone-border p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-stone-border pb-2.5">
                  <h3 className="font-semibold text-sm">
                    Results Section &amp; /results Page Texts
                  </h3>
                  <button
                    type="button"
                    onClick={saveSettings}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Texts</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <TextField
                    label="Results Heading"
                    value={settings.results_title}
                    onChange={(v) =>
                      setSettings({ ...settings, results_title: v })
                    }
                  />
                  <TextField
                    label="/results Bottom CTA Heading"
                    value={settings.results_cta_title || ""}
                    onChange={(v) =>
                      setSettings({ ...settings, results_cta_title: v })
                    }
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <TextAreaField
                    label="/results Page Subtitle"
                    rows={2}
                    value={settings.results_page_subtitle || ""}
                    onChange={(v) =>
                      setSettings({ ...settings, results_page_subtitle: v })
                    }
                  />
                  <TextAreaField
                    label="/results Bottom CTA Subtitle"
                    rows={2}
                    value={settings.results_cta_subtitle || ""}
                    onChange={(v) =>
                      setSettings({ ...settings, results_cta_subtitle: v })
                    }
                  />
                </div>
              </div>
            )}

            {/* Compact 2-Column Side-by-Side Result Cards with Individual Save Buttons */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
              {results.map((r, idx) => {
                const isSavingThis = savingResultId === r.id;
                const isUnsaved = r.id <= 0;
                return (
                  <div
                    key={r.id}
                    className={`bg-white rounded-2xl border p-4 flex flex-col gap-3 shadow-sm ${
                      isUnsaved ? "border-cobalt ring-1 ring-cobalt/20" : "border-stone-border"
                    }`}
                  >
                    {/* Card Header with Individual Save & Delete */}
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-border/60">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                        {isUnsaved ? "New Result (Unsaved)" : `Result #${idx + 1}`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => saveSingleResult(r, idx)}
                          disabled={isSavingThis}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep disabled:opacity-60 transition-colors"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>{isSavingThis ? "Saving..." : "Save"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSingleResult(r)}
                          className="p-1.5 rounded-full text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete result"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TextField
                        label="Client Name"
                        value={r.author_name}
                        onChange={(v) => {
                          const copy = [...results];
                          copy[idx] = { ...copy[idx], author_name: v };
                          setResults(copy);
                        }}
                      />
                      <TextField
                        label="Client Meta"
                        value={r.author_meta}
                        onChange={(v) => {
                          const copy = [...results];
                          copy[idx] = { ...copy[idx], author_meta: v };
                          setResults(copy);
                        }}
                      />
                    </div>

                    <TextAreaField
                      label="Testimonial Quote"
                      rows={2}
                      value={r.quote}
                      onChange={(v) => {
                        const copy = [...results];
                        copy[idx] = { ...copy[idx], quote: v };
                        setResults(copy);
                      }}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <CloudinaryField
                        label="Before Photo"
                        value={r.before_image_url}
                        onChange={(v) => {
                          const copy = [...results];
                          copy[idx] = { ...copy[idx], before_image_url: v };
                          setResults(copy);
                        }}
                      />
                      <CloudinaryField
                        label="After Photo"
                        value={r.after_image_url}
                        onChange={(v) => {
                          const copy = [...results];
                          copy[idx] = { ...copy[idx], after_image_url: v };
                          setResults(copy);
                        }}
                      />
                    </div>

                    {/* Compact Vertical Alignment Row + Mini Live Preview */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-stone-border/60">
                      <div className="flex-1 w-full flex flex-col gap-2">
                        <label className="flex flex-col gap-1">
                          <span className="text-[11px] font-mono uppercase text-ink-muted flex justify-between">
                            <span>Before Align</span>
                            <span>{r.before_position ?? 20}%</span>
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={r.before_position ?? 20}
                            onChange={(e) => {
                              const copy = [...results];
                              copy[idx] = {
                                ...copy[idx],
                                before_position: Number(e.target.value),
                              };
                              setResults(copy);
                            }}
                            className="w-full accent-teal-deep"
                          />
                        </label>
                        <label className="flex flex-col gap-1">
                          <span className="text-[11px] font-mono uppercase text-ink-muted flex justify-between">
                            <span>After Align</span>
                            <span>{r.after_position ?? 20}%</span>
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={r.after_position ?? 20}
                            onChange={(e) => {
                              const copy = [...results];
                              copy[idx] = {
                                ...copy[idx],
                                after_position: Number(e.target.value),
                              };
                              setResults(copy);
                            }}
                            className="w-full accent-teal-deep"
                          />
                        </label>
                      </div>

                      {r.before_image_url && r.after_image_url && (
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-obsidian/20 border border-stone-border shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={r.after_image_url}
                            alt="After preview"
                            style={{
                              objectPosition: `50% ${r.after_position ?? 20}%`,
                            }}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ clipPath: "inset(0 50% 0 0)" }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={r.before_image_url}
                              alt="Before preview"
                              style={{
                                objectPosition: `50% ${r.before_position ?? 20}%`,
                              }}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/90" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 6: FAQS */}
        {tab === "faqs" && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                FAQs ({faqs.length})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFaqs([
                      ...faqs,
                      {
                        id: Date.now(),
                        question: "",
                        answer: "",
                        sort_order: faqs.length + 1,
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-border bg-white text-xs font-medium"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add FAQ</span>
                </button>
                <button
                  type="button"
                  onClick={() => saveSection("faqs", faqs)}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                >
                  <Save className="w-4 h-4" />
                  <span>Save FAQs</span>
                </button>
              </div>
            </div>

            {faqs.map((f, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-border p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-muted">
                    Question #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPendingDelete({
                        title: "Remove FAQ",
                        itemName: f.question || `Question #${idx + 1}`,
                        description:
                          "This will remove this question from the list. Remember to click Save FAQs to publish changes.",
                        confirmLabel: "Remove",
                        onConfirm: () => {
                          setFaqs((prev) => prev.filter((_, i) => i !== idx));
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 text-red-600 text-xs hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
                <TextField
                  label="Question"
                  value={f.question}
                  onChange={(v) => {
                    const copy = [...faqs];
                    copy[idx] = { ...copy[idx], question: v };
                    setFaqs(copy);
                  }}
                />
                <TextAreaField
                  label="Answer"
                  rows={3}
                  value={f.answer}
                  onChange={(v) => {
                    const copy = [...faqs];
                    copy[idx] = { ...copy[idx], answer: v };
                    setFaqs(copy);
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 7: INSIGHTS / BLOG */}
        {tab === "insights" && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="heading-display text-3xl sm:text-4xl font-bold">
                Insights Articles ({insights.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setEditingInsight({
                    id: 0,
                    slug: "",
                    title: "",
                    category: "Training",
                    published_date: new Date().toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }),
                    read_time: "5 min read",
                    author_name: settings?.brand_name || "RAHSHAN",
                    excerpt: "",
                    content: "",
                    cover_image_url: "",
                    sort_order: insights.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep"
              >
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
            </div>

            {editingInsight ? (
              <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-stone-border pb-3">
                  <h3 className="font-semibold text-lg">
                    {editingInsight.id ? "Edit Article" : "New Article"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingInsight(null)}
                    className="text-sm text-ink-muted hover:text-ink"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    label="Article Title"
                    value={editingInsight.title}
                    onChange={(v) =>
                      setEditingInsight({
                        ...editingInsight,
                        title: v,
                        slug: editingInsight.id
                          ? editingInsight.slug
                          : v
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/(^-|-$)/g, ""),
                      })
                    }
                  />
                  <TextField
                    label="Slug"
                    value={editingInsight.slug}
                    onChange={(v) =>
                      setEditingInsight({ ...editingInsight, slug: v })
                    }
                  />
                  <TextField
                    label="Category (Training, Nutrition, Mindset)"
                    value={editingInsight.category}
                    onChange={(v) =>
                      setEditingInsight({ ...editingInsight, category: v })
                    }
                  />
                  <TextField
                    label="Published Date"
                    value={editingInsight.published_date}
                    onChange={(v) =>
                      setEditingInsight({
                        ...editingInsight,
                        published_date: v,
                      })
                    }
                  />
                  <TextField
                    label="Read Time"
                    value={editingInsight.read_time}
                    onChange={(v) =>
                      setEditingInsight({ ...editingInsight, read_time: v })
                    }
                  />
                  <TextField
                    label="Author Name"
                    value={editingInsight.author_name}
                    onChange={(v) =>
                      setEditingInsight({ ...editingInsight, author_name: v })
                    }
                  />
                </div>
                <TextAreaField
                  label="Short Excerpt"
                  rows={2}
                  value={editingInsight.excerpt}
                  onChange={(v) =>
                    setEditingInsight({ ...editingInsight, excerpt: v })
                  }
                />
                <CloudinaryField
                  label="Cover Image"
                  value={editingInsight.cover_image_url}
                  onChange={(v) =>
                    setEditingInsight({ ...editingInsight, cover_image_url: v })
                  }
                />
                <TextAreaField
                  label="Article Content (supports ## Headings, - Bullets, **Bold**)"
                  rows={12}
                  value={editingInsight.content}
                  onChange={(v) =>
                    setEditingInsight({ ...editingInsight, content: v })
                  }
                />
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingInsight(null)}
                    className="px-5 py-2.5 rounded-full border border-stone-border text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveInsight}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-obsidian text-cream text-sm font-medium hover:bg-teal-deep"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? "Saving..." : "Save Article"}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {insights.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl border border-stone-border p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {post.cover_image_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.cover_image_url}
                          alt={post.title}
                          className="w-16 h-12 rounded-lg object-cover shrink-0 bg-stone-warm"
                        />
                      )}
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm sm:text-base text-ink truncate">
                          {post.title}
                        </h3>
                        <p className="font-mono text-xs text-ink-muted">
                          {post.category} • {post.published_date} •{" "}
                          {post.read_time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingInsight(post)}
                        className="px-4 py-1.5 rounded-full bg-cream text-ink text-xs font-medium hover:bg-obsidian hover:text-cream"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => requestDeleteInsight(post)}
                        className="p-1.5 rounded-full text-red-600 hover:bg-red-50"
                        title="Delete article"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 8: CONTACT & LEGAL */}
        {tab === "contact_legal" && settings && (
          <div className="flex flex-col gap-8">
            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h2 className="heading-display text-3xl font-bold">
                  Contact &amp; Footer Info
                </h2>
                <button
                  type="button"
                  onClick={saveSettings}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Contact Info</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Contact Heading"
                  value={settings.contact_title}
                  onChange={(v) =>
                    setSettings({ ...settings, contact_title: v })
                  }
                />
                <TextField
                  label="Email"
                  value={settings.contact_email}
                  onChange={(v) =>
                    setSettings({ ...settings, contact_email: v })
                  }
                />
                <TextField
                  label="Phone"
                  value={settings.contact_phone}
                  onChange={(v) =>
                    setSettings({ ...settings, contact_phone: v })
                  }
                />
                <TextField
                  label="Calendar Booking URL"
                  value={settings.contact_cal_url}
                  onChange={(v) =>
                    setSettings({ ...settings, contact_cal_url: v })
                  }
                />
                <TextField
                  label="Address"
                  value={settings.contact_address}
                  onChange={(v) =>
                    setSettings({ ...settings, contact_address: v })
                  }
                />
                <TextField
                  label="Footer Tagline"
                  value={settings.footer_tagline}
                  onChange={(v) =>
                    setSettings({ ...settings, footer_tagline: v })
                  }
                />
                <TextField
                  label="Footer Giant Wordmark"
                  value={settings.footer_wordmark || ""}
                  onChange={(v) =>
                    setSettings({ ...settings, footer_wordmark: v })
                  }
                />
              </div>
              <TextAreaField
                label="Contact Subtitle"
                value={settings.contact_subtitle}
                onChange={(v) =>
                  setSettings({ ...settings, contact_subtitle: v })
                }
              />
              <TextAreaField
                label="Contact Form Goal Options (one per line)"
                rows={4}
                value={(settings.goal_options || []).join("\n")}
                onChange={(v) =>
                  setSettings({
                    ...settings,
                    goal_options: v
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
              <CloudinaryField
                label="Contact Section Background Image"
                value={settings.contact_bg_url}
                onChange={(v) =>
                  setSettings({ ...settings, contact_bg_url: v })
                }
              />

              <div className="border-t border-stone-border pt-4 flex flex-col gap-3">
                <div>
                  <h3 className="font-semibold text-sm text-ink">
                    Footer Social Links
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Only platforms with a link will be shown in the footer.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["X.com", "Instagram", "Facebook", "LinkedIn", "YouTube"].map(
                    (platform) => {
                      const existing = (settings.social_links || []).find(
                        (s) =>
                          s.label.toLowerCase() === platform.toLowerCase() ||
                          (platform === "X.com" &&
                            s.label.toLowerCase().includes("twitter"))
                      );
                      return (
                        <TextField
                          key={platform}
                          label={`${platform} URL`}
                          value={existing?.url || ""}
                          onChange={(v) => {
                            const platforms = [
                              "X.com",
                              "Instagram",
                              "Facebook",
                              "LinkedIn",
                              "YouTube",
                            ];
                            const current = settings.social_links || [];
                            const updated = platforms.map((p) => {
                              if (p === platform) {
                                return { label: p, url: v };
                              }
                              const found = current.find(
                                (s) =>
                                  s.label.toLowerCase() === p.toLowerCase() ||
                                  (p === "X.com" &&
                                    s.label.toLowerCase().includes("twitter"))
                              );
                              return { label: p, url: found?.url || "" };
                            });
                            setSettings({ ...settings, social_links: updated });
                          }}
                        />
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-border p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <h2 className="heading-display text-3xl font-bold">
                  Legal Pages
                </h2>
                <button
                  type="button"
                  onClick={() => saveSection("legalPages", legalPages)}
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Legal Pages</span>
                </button>
              </div>
              {legalPages.map((page, idx) => (
                <div
                  key={page.slug}
                  className="p-4 rounded-xl bg-cream/60 border border-stone-border/70 flex flex-col gap-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <TextField
                      label={`Title (/${page.slug})`}
                      value={page.title}
                      onChange={(v) => {
                        const copy = [...legalPages];
                        copy[idx] = { ...copy[idx], title: v };
                        setLegalPages(copy);
                      }}
                    />
                    <TextField
                      label="Last Updated"
                      value={page.last_updated}
                      onChange={(v) => {
                        const copy = [...legalPages];
                        copy[idx] = { ...copy[idx], last_updated: v };
                        setLegalPages(copy);
                      }}
                    />
                  </div>
                  <TextAreaField
                    label="Subtitle"
                    rows={2}
                    value={page.subtitle}
                    onChange={(v) => {
                      const copy = [...legalPages];
                      copy[idx] = { ...copy[idx], subtitle: v };
                      setLegalPages(copy);
                    }}
                  />
                  <TextAreaField
                    label="Content"
                    rows={8}
                    value={page.content}
                    onChange={(v) => {
                      const copy = [...legalPages];
                      copy[idx] = { ...copy[idx], content: v };
                      setLegalPages(copy);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: INQUIRIES */}
        {tab === "inquiries" && (
          <div className="flex flex-col gap-6">
            <h2 className="heading-display text-3xl sm:text-4xl font-bold">
              Contact Inquiries ({inquiries.length})
            </h2>
            {inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-border p-10 text-center text-ink-muted text-sm">
                No inquiries yet. Submissions from the website contact form will
                appear here.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white rounded-2xl border border-stone-border p-5 flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-base text-ink">
                          {inq.name}{" "}
                          <span className="font-normal text-sm text-ink-muted">
                            (
                            {[inq.email, inq.phone].filter(Boolean).join(" • ")}
                            )
                          </span>
                        </h3>
                        <p className="font-mono text-xs text-teal-deep mt-0.5">
                          {inq.program_interest} • {inq.primary_goal}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {inq.phone && (
                          <a
                            href={`https://wa.me/${inq.phone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
                              `Hi ${inq.name}, thanks for reaching out regarding ${inq.program_interest}!`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors"
                            title={`WhatsApp ${inq.phone}`}
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                        {inq.email && (
                          <a
                            href={`mailto:${inq.email}?subject=${encodeURIComponent(
                              `Re: ${inq.program_interest} Inquiry`
                            )}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian text-cream text-xs font-medium hover:bg-teal-deep transition-colors"
                            title={`Email ${inq.email}`}
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </a>
                        )}
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(inq.id, e.target.value)
                          }
                          className="rounded-full border border-stone-border bg-cream px-3 py-1 text-xs font-mono uppercase"
                        >
                          <option value="new">New</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => requestDeleteInquiry(inq)}
                          className="p-1.5 rounded-full text-red-600 hover:bg-red-50"
                          title="Delete inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed bg-cream/60 rounded-xl p-3.5">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <DeleteConfirmModal
        open={Boolean(pendingDelete)}
        title={pendingDelete?.title}
        itemName={pendingDelete?.itemName}
        description={pendingDelete?.description}
        confirmLabel={pendingDelete?.confirmLabel}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-stone-border bg-cream-light px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-stone-border bg-cream-light px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt resize-y"
      />
    </label>
  );
}

