"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Users,
  MessageSquare,
  Clock,
  Radio,
  FileText,
  Search,
  Filter,
  Shield,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Ban,
  UserCheck,
  Ghost,
  Trash2,
  RefreshCw,
  ExternalLink,
  Pin,
  Lock,
  Unlock,
  Play,
  Eye,
  EyeOff,
  Flame,
  Globe,
  Loader2,
  ChevronRight,
  Info,
  Mail,
  MailOpen,
  X,
  Pencil,
  Check,
  BookOpen,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { ContactMessageItem, ContactStatus } from "@/lib/contactDb";
import {
  DescriptionSubmissionItem,
  DescriptionSubmissionStatus,
} from "@/lib/descriptionSubmissionsDb";
import type {
  GuideSubmissionItem,
  GuideSubmissionStatus,
} from "@/lib/guideSubmissionsDb";
import { stripOffTopicSectionCovers, type GuideArticle } from "@/data/guidesData";
import GuideArticleView from "@/components/GuideArticleView";
import {
  AdminTelemetryUser,
  AuditLogItem,
  MangaOverrideItem,
  SitewideBroadcastItem,
  UserRole,
} from "@/types/manga";

type AdminTab = "users" | "forum" | "contact" | "descriptions" | "guides" | "countdowns" | "dmca" | "broadcast" | "audit";

interface MetricsState {
  totalUsers: number;
  todayActive: number;
  activeCountdowns: number;
  pendingReports: number;
  delistedCount: number;
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("users");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<"success" | "error">("success");

  // Metrics
  const [metrics, setMetrics] = useState<MetricsState>({
    totalUsers: 0,
    todayActive: 0,
    activeCountdowns: 0,
    pendingReports: 0,
    delistedCount: 0,
  });

  // Users Tab State
  const [users, setUsers] = useState<AdminTelemetryUser[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [userFilter, setUserFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<AdminTelemetryUser | null>(null);

  // Forum Tab State
  const [forumThreads, setForumThreads] = useState<any[]>([]);
  const [forumPosts, setForumPosts] = useState<any[]>([]);
  const [forumSubTab, setForumSubTab] = useState<"threads" | "posts">("threads");

  // Countdowns Tab State
  const [overrides, setOverrides] = useState<MangaOverrideItem[]>([]);
  const [overrideSlug, setOverrideSlug] = useState("");
  const [overrideStatus, setOverrideStatus] = useState<string>("ONGOING");
  const [overrideChapter, setOverrideChapter] = useState<string>("");
  const [overrideReason, setOverrideReason] = useState("");
  const [botRunning, setBotRunning] = useState(false);
  const [botResult, setBotResult] = useState<any | null>(null);

  // DMCA Tab State
  const [dmcaSlug, setDmcaSlug] = useState("");
  const [dmcaReason, setDmcaReason] = useState("DMCA Takedown Notice / Rights Holder Formal Request");
  const [delistedList, setDelistedList] = useState<any[]>([]);

  // Broadcast Tab State
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastLevel, setBroadcastLevel] = useState<"info" | "warning" | "critical">("info");
  const [broadcastActive, setBroadcastActive] = useState(false);
  const [activeBroadcast, setActiveBroadcast] = useState<SitewideBroadcastItem | null>(null);

  // Audit Logs Tab State
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);

  // Contact Inbox Tab State
  const [contactMessages, setContactMessages] = useState<ContactMessageItem[]>([]);
  const [unreadContactCount, setUnreadContactCount] = useState<number>(0);
  const [contactStatusFilter, setContactStatusFilter] = useState<"all" | ContactStatus>("all");
  const [contactSearch, setContactSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageItem | null>(null);

  // Description Edits Queue Tab State
  const [descSubmissions, setDescSubmissions] = useState<DescriptionSubmissionItem[]>([]);
  const [pendingDescCount, setPendingDescCount] = useState<number>(0);
  const [descStatusFilter, setDescStatusFilter] = useState<"all" | DescriptionSubmissionStatus>("pending");
  const [descSearch, setDescSearch] = useState("");
  const [selectedDesc, setSelectedDesc] = useState<DescriptionSubmissionItem | null>(null);
  const [adminEditedDescText, setAdminEditedDescText] = useState("");
  const [adminReviewNote, setAdminReviewNote] = useState("");
  const [moderatingDescId, setModeratingDescId] = useState<string | null>(null);

  // Pending Guides Queue Tab State
  const [guideSubmissions, setGuideSubmissions] = useState<GuideSubmissionItem[]>([]);
  const [pendingGuidesCount, setPendingGuidesCount] = useState<number>(0);
  const [guideStatusFilter, setGuideStatusFilter] = useState<"all" | GuideSubmissionStatus>("pending");
  const [guideSearch, setGuideSearch] = useState("");
  const [selectedGuide, setSelectedGuide] = useState<GuideSubmissionItem | null>(null);
  const [guideTitleEdit, setGuideTitleEdit] = useState("");
  const [guideSummaryEdit, setGuideSummaryEdit] = useState("");
  const [guideSectionsEdit, setGuideSectionsEdit] = useState("");
  const [guideReviewNote, setGuideReviewNote] = useState("");
  const [moderatingGuideId, setModeratingGuideId] = useState<string | null>(null);
  const [guideViewMode, setGuideViewMode] = useState<"edit" | "preview">("edit");
  const [guideFullPreviewOpen, setGuideFullPreviewOpen] = useState(false);

  const buildPreviewGuide = (item: GuideSubmissionItem): { guide: GuideArticle; jsonError: string | null } => {
    let sections = item.sections || [];
    let jsonError: string | null = null;
    if (guideSectionsEdit.trim()) {
      try {
        const parsed = JSON.parse(guideSectionsEdit);
        if (Array.isArray(parsed)) {
          sections = parsed as GuideArticle["sections"];
        } else {
          jsonError = "Sections JSON must be an array.";
        }
      } catch (e: any) {
        jsonError = e?.message || "Invalid Sections JSON syntax (showing saved draft sections).";
      }
    }
    return {
      guide: {
        slug: item.slug,
        title: guideTitleEdit.trim() || item.title,
        summary: guideSummaryEdit.trim() || item.summary,
        category: item.category,
        author: item.author || "Mahir Tariq",
        publishedAt: item.published_at || "Draft",
        lastVerified: item.last_verified || undefined,
        readTime: item.read_time || "6 min read",
        coverImage: item.cover_image || `/api/guide-cover/${item.slug}`,
        tags: item.tags || [],
        relatedSlugs: item.related_slugs || [],
        sections: stripOffTopicSectionCovers(sections, guideTitleEdit.trim() || item.title),
      },
      jsonError,
    };
  };

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const getAuthToken = async (): Promise<string> => {
    // 1. Direct synchronous check from active session
    if (supabase) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.access_token) return session.access_token;
      } catch (_) {}
    }

    // 2. Direct browser localStorage fallback (instant, avoids hydration lag)
    if (typeof window !== "undefined") {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.startsWith("sb-") || key.includes("supabase")) && key.endsWith("-auth-token")) {
            const raw = localStorage.getItem(key);
            if (raw) {
              const parsed = JSON.parse(raw);
              if (parsed?.access_token) return parsed.access_token;
              if (parsed?.currentSession?.access_token) return parsed.currentSession.access_token;
            }
          }
        }
      } catch (_) {}
    }

    // 3. Sequential retry loop for async session recovery
    if (supabase) {
      for (const delay of [200, 400, 700]) {
        await new Promise((r) => setTimeout(r, delay));
        try {
          const retry = await supabase.auth.getSession();
          if (retry.data.session?.access_token) return retry.data.session.access_token;
        } catch (_) {}
      }
    }

    return "";
  };

  // ── Fetch Metrics ──
  const fetchMetrics = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/metrics", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.metrics) {
          setMetrics(data.metrics);
        }
        if (data?.activeBroadcast) {
          setActiveBroadcast(data.activeBroadcast);
          setBroadcastMessage(data.activeBroadcast.message);
          setBroadcastLevel(data.activeBroadcast.level);
          setBroadcastActive(data.activeBroadcast.is_active);
        }
      }
    } catch (err) {
      console.error("Failed to load metrics:", err);
    }
  }, []);

  // ── Fetch Users ──
  const fetchUsers = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const params = new URLSearchParams();
      if (userSearch) params.set("q", userSearch);
      if (userFilter !== "all") params.set("filter", userFilter);

      const res = await fetch(`/api/admin/users?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch (err) {
      console.error("Failed to load users:", err);
    }
  }, [userSearch, userFilter]);

  // ── Fetch Forum ──
  const fetchForum = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch(`/api/admin/forum?mode=${forumSubTab}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (forumSubTab === "threads") setForumThreads(data.threads || []);
        else setForumPosts(data.posts || []);
      }
    } catch (err) {
      console.error("Failed to load forum items:", err);
    }
  }, [forumSubTab]);

  // ── Fetch Countdowns & DMCA ──
  const fetchOverridesAndDmca = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const [overridesRes, dmcaRes] = await Promise.all([
        fetch("/api/admin/countdowns", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/admin/dmca", { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (overridesRes.ok) {
        const oData = await overridesRes.json();
        setOverrides(oData.overrides || []);
      }
      if (dmcaRes.ok) {
        const dData = await dmcaRes.json();
        setDelistedList(dData.delisted || []);
      }
    } catch (err) {
      console.error("Failed to load countdowns/dmca:", err);
    }
  }, []);

  // ── Fetch Audit Logs ──
  const fetchAuditLogs = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/audit", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setAuditLogs(data.logs || []);
      }
    } catch (err) {
      console.error("Failed to load audit logs:", err);
    }
  }, []);

  // ── Fetch Contact Messages ──
  const fetchContactMessages = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const params = new URLSearchParams();
      if (contactStatusFilter !== "all") params.set("status", contactStatusFilter);
      if (contactSearch.trim()) params.set("q", contactSearch.trim());

      const res = await fetch(`/api/admin/contact?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        setContactMessages(data.messages || []);
        setUnreadContactCount(data.unreadCount || 0);
      }
    } catch (err) {
      console.error("Failed to load contact messages:", err);
    }
  }, [contactStatusFilter, contactSearch]);

  // ── Fetch Description Submissions ──
  const fetchDescriptionSubmissions = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const params = new URLSearchParams();
      if (descStatusFilter !== "all") params.set("status", descStatusFilter);
      if (descSearch.trim()) params.set("q", descSearch.trim());

      const res = await fetch(`/api/admin/descriptions?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        setDescSubmissions(data.submissions || []);
        setPendingDescCount(data.pendingCount || 0);
      }
    } catch (err) {
      console.error("Failed to load description submissions:", err);
    }
  }, [descStatusFilter, descSearch]);

  // ── Fetch Pending Guide Submissions ──
  const fetchGuideSubmissions = useCallback(async () => {
    try {
      const token = await getAuthToken();
      const params = new URLSearchParams();
      if (guideStatusFilter !== "all") params.set("status", guideStatusFilter);
      if (guideSearch.trim()) params.set("q", guideSearch.trim());

      const res = await fetch(`/api/admin/guides?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.ok) {
        const data = await res.json();
        setGuideSubmissions(data.submissions || []);
        setPendingGuidesCount(data.pendingCount || 0);
      }
    } catch (err) {
      console.error("Failed to load guide submissions:", err);
    }
  }, [guideStatusFilter, guideSearch]);

  // Initial Load & Session Sync
  useEffect(() => {
    let active = true;

    async function init() {
      setLoading(true);
      await Promise.all([
        fetchMetrics(),
        fetchUsers(),
        fetchContactMessages(),
        fetchDescriptionSubmissions(),
        fetchGuideSubmissions(),
      ]);
      if (active) setLoading(false);
    }

    init();

    if (supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.access_token && active) {
          fetchMetrics();
          fetchUsers();
          fetchContactMessages();
          fetchDescriptionSubmissions();
          fetchGuideSubmissions();
        }
      });
      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, [fetchMetrics, fetchUsers, fetchContactMessages, fetchDescriptionSubmissions, fetchGuideSubmissions]);

  // Tab change handler
  const handleTabChange = (tab: AdminTab) => {
    setActiveTab(tab);
    if (tab === "users") fetchUsers();
    else if (tab === "forum") fetchForum();
    else if (tab === "contact") fetchContactMessages();
    else if (tab === "descriptions") fetchDescriptionSubmissions();
    else if (tab === "guides") fetchGuideSubmissions();
    else if (tab === "countdowns" || tab === "dmca") fetchOverridesAndDmca();
    else if (tab === "audit") fetchAuditLogs();
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      fetchMetrics(),
      activeTab === "users" && fetchUsers(),
      activeTab === "forum" && fetchForum(),
      activeTab === "contact" && fetchContactMessages(),
      activeTab === "descriptions" && fetchDescriptionSubmissions(),
      activeTab === "guides" && fetchGuideSubmissions(),
      (activeTab === "countdowns" || activeTab === "dmca") && fetchOverridesAndDmca(),
      activeTab === "audit" && fetchAuditLogs(),
    ]);
    setRefreshing(false);
    showToast("Dashboard data refreshed.");
  };

  // ── Actions: Pending Guide Submissions ──
  const handleSelectGuideSubmission = (item: GuideSubmissionItem) => {
    setSelectedGuide(item);
    setGuideTitleEdit(item.title);
    setGuideSummaryEdit(item.summary);
    const cleanedSections = stripOffTopicSectionCovers(item.sections || [], item.title);
    setGuideSectionsEdit(JSON.stringify(cleanedSections, null, 2));
    setGuideReviewNote(item.review_note || "");
  };

  const handleRemoveSectionImage = (sectionIdx: number) => {
    if (!selectedGuide) return;
    const baseSections = (() => {
      try {
        const parsed = JSON.parse(guideSectionsEdit);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
      return selectedGuide.sections || [];
    })();
    const next = baseSections.map((sec: any, idx: number) =>
      idx === sectionIdx ? { ...sec, image: undefined } : sec
    );
    setGuideSectionsEdit(JSON.stringify(next, null, 2));
  };

  const handleModerateGuide = async (id: string, action: "approve" | "decline") => {
    setModeratingGuideId(id);
    try {
      let parsedSections: unknown = undefined;
      if (action === "approve" && guideSectionsEdit.trim()) {
        try {
          parsedSections = JSON.parse(guideSectionsEdit);
        } catch {
          throw new Error("Edited Sections JSON is invalid syntax. Fix before publishing.");
        }
      }

      const token = await getAuthToken();
      const res = await fetch("/api/admin/guides", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          action,
          ...(action === "approve"
            ? {
                title: guideTitleEdit.trim(),
                summary: guideSummaryEdit.trim(),
                sections: parsedSections,
              }
            : {}),
          ...(guideReviewNote.trim() ? { reviewNote: guideReviewNote.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Guide moderation failed");

      setSelectedGuide(data.submission);
      await fetchGuideSubmissions();
      showToast(
        action === "approve"
          ? data.socialWebhookTriggered
            ? "Guide published to /guides & sitemap.xml + Bot 2 triggered!"
            : "Guide approved and published to /guides & sitemap.xml!"
          : "Guide submission declined."
      );
    } catch (err: any) {
      showToast(err.message || "Failed to update guide submission", "error");
    } finally {
      setModeratingGuideId(null);
    }
  };

  const handleDeleteGuideSubmission = async (id: string) => {
    try {
      const token = await getAuthToken();
      const res = await fetch(`/api/admin/guides?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setGuideSubmissions((prev) => prev.filter((item) => item.id !== id));
      setSelectedGuide((prev) => (prev?.id === id ? null : prev));
      fetchGuideSubmissions();
      showToast("Guide submission deleted.");
    } catch (err: any) {
      showToast(err.message || "Failed to delete guide", "error");
    }
  };

  // ── Actions: Description Submissions ──
  const handleSelectDescriptionSubmission = (item: DescriptionSubmissionItem) => {
    setSelectedDesc(item);
    setAdminEditedDescText(item.proposed_description);
    setAdminReviewNote(item.review_note || "");
  };

  const handleModerateDescription = async (
    id: string,
    action: "approve" | "decline",
    customText?: string
  ) => {
    setModeratingDescId(id);
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/descriptions", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          action,
          ...(action === "approve" && customText ? { editedDescription: customText } : {}),
          ...(adminReviewNote.trim() ? { reviewNote: adminReviewNote.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Moderation action failed");

      setSelectedDesc(data.submission);
      await fetchDescriptionSubmissions();
      showToast(
        action === "approve"
          ? "Description approved and published live!"
          : "Description submission declined."
      );
    } catch (err: any) {
      showToast(err.message || "Failed to update description submission", "error");
    } finally {
      setModeratingDescId(null);
    }
  };

  const handleDeleteDescriptionSubmission = async (id: string) => {
    try {
      const token = await getAuthToken();
      const res = await fetch(`/api/admin/descriptions?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setDescSubmissions((prev) => prev.filter((item) => item.id !== id));
      setSelectedDesc((prev) => (prev?.id === id ? null : prev));
      fetchDescriptionSubmissions();
      showToast("Description submission deleted.");
    } catch (err: any) {
      showToast(err.message || "Failed to delete submission", "error");
    }
  };

  // ── Actions: Contact Inbox ──
  const handleUpdateContactStatus = async (id: string, status: ContactStatus, silent = false) => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/contact", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setContactMessages((prev) =>
        prev.map((m) => (m.id === id ? data.message : m))
      );
      setSelectedMessage((prev) => (prev && prev.id === id ? data.message : prev));
      fetchContactMessages();
      if (!silent) showToast(`Message marked as ${status}.`);
    } catch (err: any) {
      if (!silent) showToast(err.message || "Failed to update message status", "error");
    }
  };

  const handleOpenMessage = async (msg: ContactMessageItem) => {
    setSelectedMessage(msg);
    if (msg.status === "unread") {
      await handleUpdateContactStatus(msg.id, "read", true);
    }
  };

  const handleDeleteContactMessage = async (id: string) => {
    try {
      const token = await getAuthToken();
      const res = await fetch(`/api/admin/contact?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setContactMessages((prev) => prev.filter((m) => m.id !== id));
      setSelectedMessage((prev) => (prev?.id === id ? null : prev));
      fetchContactMessages();
      showToast("Contact message deleted.");
    } catch (err: any) {
      showToast(err.message || "Failed to delete message", "error");
    }
  };

  // ── Actions: User Management ──
  const handleRoleChange = async (targetUserId: string, newRole: UserRole) => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "change_role",
          targetUserId,
          payload: { newRole },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message || `Role updated to ${newRole}`);
      fetchUsers();
    } catch (err: any) {
      showToast(err.message || "Failed to update role", "error");
    }
  };

  const handleBanUser = async (targetUserId: string, isBanned: boolean) => {
    try {
      const token = await getAuthToken();
      const reason = isBanned ? null : prompt("Reason for suspending this account:", "Violation of MangaPulse Community Guidelines");
      if (!isBanned && reason === null) return; // user cancelled prompt

      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: isBanned ? "unban" : "ban",
          targetUserId,
          payload: { reason },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message || (isBanned ? "User unbanned" : "User suspended"));
      fetchUsers();
    } catch (err: any) {
      showToast(err.message || "Action failed", "error");
    }
  };

  const handleShadowbanUser = async (targetUserId: string, isShadowBanned: boolean) => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "shadowban",
          targetUserId,
          payload: { isShadowBanned: !isShadowBanned },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      fetchUsers();
    } catch (err: any) {
      showToast(err.message || "Shadowban action failed", "error");
    }
  };

  const handlePurgeUser = async (targetUserId: string, username: string) => {
    const confirmed = confirm(
      `⚠️ GDPR PURGE WARNING:\nAre you sure you want to permanently delete user @${username}? This will irreversibly erase all their reading history, collections, comments, and profile data.`
    );
    if (!confirmed) return;

    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "purge",
          targetUserId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      setSelectedUser(null);
      fetchUsers();
    } catch (err: any) {
      showToast(err.message || "Purge failed", "error");
    }
  };

  // ── Actions: Forum Moderation ──
  const handleForumAction = async (action: string, targetId: string, payload?: any) => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/forum", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action, targetId, payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      fetchForum();
    } catch (err: any) {
      showToast(err.message || "Forum moderation failed", "error");
    }
  };

  // ── Actions: Countdown Override & Bot Trigger ──
  const handleSaveCountdownOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!overrideSlug.trim()) {
      showToast("Manga slug is required.", "error");
      return;
    }

    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/countdowns", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "override",
          mangaSlug: overrideSlug.trim(),
          payload: {
            statusOverride: overrideStatus,
            nextChapterOverride: overrideChapter ? parseInt(overrideChapter, 10) : null,
            reason: overrideReason.trim(),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      setOverrideSlug("");
      setOverrideChapter("");
      setOverrideReason("");
      fetchOverridesAndDmca();
    } catch (err: any) {
      showToast(err.message || "Failed to save countdown override", "error");
    }
  };

  const handleTriggerReleaseBot = async () => {
    setBotRunning(true);
    setBotResult(null);
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/countdowns", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "trigger_bot" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setBotResult(data.botResponse);
      showToast("Release Bot executed successfully!");
      fetchMetrics();
    } catch (err: any) {
      showToast(err.message || "Release Bot execution failed", "error");
    } finally {
      setBotRunning(false);
    }
  };

  // ── Actions: DMCA Killswitch ──
  const handleDelistManga = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dmcaSlug.trim()) {
      showToast("Manga slug is required.", "error");
      return;
    }

    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/dmca", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "delist",
          mangaSlug: dmcaSlug.trim(),
          reason: dmcaReason.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      setDmcaSlug("");
      fetchOverridesAndDmca();
      fetchMetrics();
    } catch (err: any) {
      showToast(err.message || "DMCA Delist action failed", "error");
    }
  };

  const handleRestoreManga = async (slug: string) => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/dmca", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "restore",
          mangaSlug: slug,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      fetchOverridesAndDmca();
      fetchMetrics();
    } catch (err: any) {
      showToast(err.message || "Restore action failed", "error");
    }
  };

  // ── Actions: Broadcast ──
  const handleSaveBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "update",
          message: broadcastMessage,
          level: broadcastLevel,
          is_active: broadcastActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      fetchMetrics();
    } catch (err: any) {
      showToast(err.message || "Failed to update broadcast", "error");
    }
  };

  const handleClearBroadcast = async () => {
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "clear" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(data.message);
      setBroadcastActive(false);
      setActiveBroadcast(null);
      fetchMetrics();
    } catch (err: any) {
      showToast(err.message || "Failed to clear broadcast", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Toast Notification ── */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs font-semibold flex items-center gap-2.5 transition-all ${
            toastType === "success"
              ? "bg-[#13171f] text-emerald-400 border-emerald-500/30"
              : "bg-[#13171f] text-red-400 border-red-500/30"
          }`}
        >
          {toastType === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-red-400" />
          )}
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Quick Metrics Bar ── */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#13171f] border border-[#2a3344] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-[#94a1b5]">Total Users</p>
            <h3 className="text-xl font-bold text-white mt-0.5">
              {metrics.totalUsers.toLocaleString()}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#13171f] border border-[#2a3344] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-[#94a1b5]">Active Today</p>
            <h3 className="text-xl font-bold text-emerald-400 mt-0.5">
              {metrics.todayActive.toLocaleString()}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Flame className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#13171f] border border-[#2a3344] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-[#94a1b5]">Active Countdowns</p>
            <h3 className="text-xl font-bold text-white mt-0.5">
              {metrics.activeCountdowns.toLocaleString()}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#13171f] border border-[#2a3344] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-[#94a1b5]">Delisted / Flagged</p>
            <h3 className="text-xl font-bold text-amber-400 mt-0.5">
              {metrics.delistedCount + metrics.pendingReports}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* ── Main Navigation Tabs & Action Bar ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-[#2a3344] pb-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: "users", label: "Users & Telemetry", icon: Users },
            { id: "forum", label: "Forum Moderation", icon: MessageSquare },
            {
              id: "contact",
              label: unreadContactCount > 0 ? `Contact Inbox (${unreadContactCount})` : "Contact Inbox",
              icon: Mail,
            },
            {
              id: "descriptions",
              label: pendingDescCount > 0 ? `Description Edits (${pendingDescCount})` : "Description Edits",
              icon: Pencil,
            },
            {
              id: "guides",
              label: pendingGuidesCount > 0 ? `Pending Guides (${pendingGuidesCount})` : "Pending Guides",
              icon: BookOpen,
            },
            { id: "countdowns", label: "Countdown Bot", icon: Clock },
            { id: "dmca", label: "DMCA Killswitch", icon: ShieldAlert },
            { id: "broadcast", label: "Broadcast Alert", icon: Radio },
            { id: "audit", label: "Audit Logs", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as AdminTab)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-[#13171f] text-[#94a1b5] hover:text-white hover:bg-[#1a1f2a] border border-[#2a3344]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#13171f] hover:bg-[#1e2430] text-[#94a1b5] hover:text-white border border-[#2a3344] text-xs font-semibold transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin text-blue-400" : ""}`} />
          <span className="hidden sm:inline">Refresh Data</span>
        </button>
      </div>

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 1: USER MANAGEMENT & TELEMETRY ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "users" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#13171f] p-3 rounded-xl border border-[#2a3344]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e6b82]" />
              <input
                type="text"
                placeholder="Search by username, email, or IP address..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchUsers()}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#5e6b82]" />
              <select
                value={userFilter}
                onChange={(e) => {
                  setUserFilter(e.target.value);
                }}
                className="px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="all">Filter: All Users</option>
                <option value="staff">Staff Only (Admin / Mod)</option>
                <option value="supporter">Supporters Only</option>
                <option value="banned">Suspended / Banned</option>
              </select>
              <button
                onClick={fetchUsers}
                className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Search
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* User List Table */}
            <div className="lg:col-span-2 overflow-x-auto rounded-xl bg-[#13171f] border border-[#2a3344]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3">User & Email</th>
                    <th className="px-4 py-3">Telemetry / IP</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3344]">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[#5e6b82]">
                        No users matching search criteria.
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => {
                      const isSelected = selectedUser?.id === u.id;
                      return (
                        <tr
                          key={u.id}
                          onClick={() => setSelectedUser(u)}
                          className={`hover:bg-[#1a1f2a] transition-colors cursor-pointer ${
                            isSelected ? "bg-blue-500/10 border-l-2 border-blue-500" : ""
                          }`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-[#1e2430] border border-[#2a3344] flex items-center justify-center font-bold text-white text-[11px]">
                                {u.username.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-semibold text-white flex items-center gap-1.5">
                                  <span>@{u.username}</span>
                                  {u.is_banned && (
                                    <span className="px-1.5 py-0.2 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">
                                      BANNED
                                    </span>
                                  )}
                                  {u.is_shadow_banned && (
                                    <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                      SHADOW
                                    </span>
                                  )}
                                </p>
                                <p className="text-[11px] text-[#5e6b82] font-mono">{u.email}</p>
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-3 text-[#94a1b5] font-mono text-[11px]">
                            <div>
                              <span>{u.last_login_at ? new Date(u.last_login_at).toLocaleDateString() : "Never"}</span>
                              {u.last_login_ip && (
                                <span className="block text-[10px] text-[#5e6b82] truncate max-w-[140px]">
                                  {u.last_login_ip}
                                </span>
                              )}
                            </div>
                          </td>

                          <td className="px-4 py-3">
                            <select
                              value={u.role}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                              className={`px-2 py-1 rounded text-[11px] font-semibold border focus:outline-none cursor-pointer ${
                                u.role === "ADMIN"
                                  ? "bg-blue-600/20 text-blue-400 border-blue-500/30"
                                  : u.role === "MODERATOR"
                                  ? "bg-emerald-600/20 text-emerald-400 border-emerald-500/30"
                                  : u.role === "SUPPORTER"
                                  ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                                  : "bg-[#0c0e12] text-[#94a1b5] border-[#2a3344]"
                              }`}
                            >
                              <option value="USER">USER</option>
                              <option value="SUPPORTER">SUPPORTER</option>
                              <option value="MODERATOR">MODERATOR</option>
                              <option value="ADMIN">ADMIN</option>
                            </select>
                          </td>

                          <td className="px-4 py-3 text-right">
                            <div
                              className="flex items-center justify-end gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                onClick={() => handleBanUser(u.id, u.is_banned)}
                                title={u.is_banned ? "Unban user" : "Hard-ban user"}
                                className={`p-1.5 rounded transition-colors ${
                                  u.is_banned
                                    ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                                    : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                                }`}
                              >
                                {u.is_banned ? <UserCheck className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                              </button>

                              <button
                                onClick={() => handleShadowbanUser(u.id, u.is_shadow_banned)}
                                title={u.is_shadow_banned ? "Remove shadowban" : "Shadowban user"}
                                className={`p-1.5 rounded transition-colors ${
                                  u.is_shadow_banned
                                    ? "bg-amber-500/30 text-amber-300"
                                    : "bg-[#0c0e12] text-[#5e6b82] hover:text-amber-400"
                                }`}
                              >
                                <Ghost className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Selected User Telemetry Card */}
            <div className="rounded-xl bg-[#13171f] border border-[#2a3344] p-5 space-y-4">
              <h4 className="text-xs font-mono uppercase text-[#94a1b5] flex items-center justify-between border-b border-[#2a3344] pb-2">
                <span>User Telemetry Details</span>
                {selectedUser && (
                  <span className="text-[10px] font-bold text-blue-400">ID: {selectedUser.id.substring(0, 8)}...</span>
                )}
              </h4>

              {selectedUser ? (
                <div className="space-y-4 text-xs">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <span>@{selectedUser.username}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0c0e12] text-blue-400 border border-blue-500/30">
                        {selectedUser.role}
                      </span>
                    </h3>
                    <p className="text-xs text-[#94a1b5] font-mono mt-0.5">{selectedUser.email}</p>
                  </div>

                  <div className="space-y-2 p-3 rounded-lg bg-[#0c0e12] border border-[#2a3344] font-mono text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#5e6b82]">Registered:</span>
                      <span className="text-white">{new Date(selectedUser.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5e6b82]">Signup IP:</span>
                      <span className="text-white">{selectedUser.signup_ip || "Unknown"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5e6b82]">Last Login:</span>
                      <span className="text-white">
                        {selectedUser.last_login_at
                          ? new Date(selectedUser.last_login_at).toLocaleString()
                          : "Never"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5e6b82]">Last IP:</span>
                      <span className="text-white">{selectedUser.last_login_ip || "None recorded"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5e6b82]">Auth Provider:</span>
                      <span className="text-blue-400">{selectedUser.auth_provider || "email"}</span>
                    </div>
                  </div>

                  {selectedUser.is_banned && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300 space-y-1">
                      <p className="font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Account Suspended</span>
                      </p>
                      <p className="text-[11px] text-red-400">
                        Reason: {selectedUser.ban_reason || "Violation of Community Guidelines"}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#2a3344] space-y-2">
                    <p className="text-[11px] text-[#5e6b82]">Sensitive Actions Tray:</p>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleBanUser(selectedUser.id, selectedUser.is_banned)}
                        className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                          selectedUser.is_banned
                            ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                            : "bg-red-600 hover:bg-red-500 text-white"
                        }`}
                      >
                        {selectedUser.is_banned ? <UserCheck className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                        <span>{selectedUser.is_banned ? "Lift Suspension (Unban)" : "Suspend User (Hard Ban)"}</span>
                      </button>

                      <button
                        onClick={() => handleShadowbanUser(selectedUser.id, selectedUser.is_shadow_banned)}
                        className={`w-full py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                          selectedUser.is_shadow_banned
                            ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                            : "bg-[#0c0e12] border-[#2a3344] text-[#94a1b5] hover:text-white"
                        }`}
                      >
                        <Ghost className="w-3.5 h-3.5" />
                        <span>{selectedUser.is_shadow_banned ? "Disable Shadowban" : "Enable Shadowban"}</span>
                      </button>

                      <button
                        onClick={() => handlePurgeUser(selectedUser.id, selectedUser.username)}
                        className="w-full py-2 rounded-lg text-xs font-semibold bg-red-950/40 border border-red-500/30 text-red-400 hover:bg-red-900/60 transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>GDPR Account Purge</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-[#5e6b82] space-y-2">
                  <Info className="w-8 h-8 mx-auto opacity-40" />
                  <p>Click on any user row in the table to inspect their telemetry, IP history, and administrative tray.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 2: FORUM & COMMUNITY MODERATION ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "forum" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#2a3344] pb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setForumSubTab("threads");
                  fetchForum();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  forumSubTab === "threads"
                    ? "bg-blue-600 text-white"
                    : "bg-[#13171f] text-[#94a1b5] border border-[#2a3344]"
                }`}
              >
                Discussions ({forumThreads.length})
              </button>
              <button
                onClick={() => {
                  setForumSubTab("posts");
                  fetchForum();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  forumSubTab === "posts"
                    ? "bg-blue-600 text-white"
                    : "bg-[#13171f] text-[#94a1b5] border border-[#2a3344]"
                }`}
              >
                Replies / Posts ({forumPosts.length})
              </button>
            </div>
          </div>

          {forumSubTab === "threads" ? (
            <div className="overflow-x-auto rounded-xl bg-[#13171f] border border-[#2a3344]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Thread Title & Author</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Stats</th>
                    <th className="px-4 py-3 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3344]">
                  {forumThreads.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[#5e6b82]">
                        No forum threads recorded.
                      </td>
                    </tr>
                  ) : (
                    forumThreads.map((t) => (
                      <tr key={t.id} className="hover:bg-[#1a1f2a] transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-white truncate max-w-md">{t.title}</p>
                          <p className="text-[11px] text-[#5e6b82] mt-0.5">
                            Author: <span className="text-blue-400">@{t.author_username}</span> • {new Date(t.created_at).toLocaleDateString()}
                          </p>
                        </td>

                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {t.is_pinned && (
                              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-bold">
                                PINNED
                              </span>
                            )}
                            {t.is_locked && (
                              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                LOCKED
                              </span>
                            )}
                            {t.is_deleted && (
                              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">
                                DELETED
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-[#94a1b5] font-mono text-[11px]">
                          <span>{t.replies_count || 0} replies</span>
                          <span className="text-[#5e6b82] block">{t.views_count || 0} views</span>
                        </td>

                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() =>
                                handleForumAction("pin_thread", t.id, { isPinned: !t.is_pinned })
                              }
                              title={t.is_pinned ? "Unpin thread" : "Pin thread to top"}
                              className={`p-1.5 rounded transition-colors ${
                                t.is_pinned ? "bg-blue-600 text-white" : "bg-[#0c0e12] text-[#94a1b5] hover:text-white"
                              }`}
                            >
                              <Pin className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() =>
                                handleForumAction("lock_thread", t.id, { isLocked: !t.is_locked })
                              }
                              title={t.is_locked ? "Unlock thread" : "Lock thread"}
                              className={`p-1.5 rounded transition-colors ${
                                t.is_locked ? "bg-amber-600 text-white" : "bg-[#0c0e12] text-[#94a1b5] hover:text-white"
                              }`}
                            >
                              {t.is_locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                            </button>

                            <button
                              onClick={() => handleForumAction("delete_thread", t.id)}
                              title="Soft-delete thread"
                              className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => handleForumAction("purge_user_posts", t.author_id)}
                              title="Purge ALL posts by this user (Spammer cleanup)"
                              className="px-2 py-1 rounded bg-red-950/40 border border-red-500/30 text-[10px] font-bold text-red-400 hover:bg-red-900/60 transition-colors"
                            >
                              Purge User
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl bg-[#13171f] border border-[#2a3344]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Reply Content & Thread</th>
                    <th className="px-4 py-3">Author</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3344]">
                  {forumPosts.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[#5e6b82]">
                        No individual posts found.
                      </td>
                    </tr>
                  ) : (
                    forumPosts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#1a1f2a] transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-mono text-white text-xs truncate max-w-md">{p.content}</p>
                          <p className="text-[11px] text-[#5e6b82] mt-0.5">Thread: {p.thread_title}</p>
                        </td>

                        <td className="px-4 py-3">
                          <span className="text-blue-400 font-semibold">@{p.author_username}</span>
                          <span className="block text-[10px] text-[#5e6b82] font-mono">
                            {new Date(p.created_at).toLocaleDateString()}
                          </span>
                        </td>

                        <td className="px-4 py-3">
                          {p.is_deleted ? (
                            <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold">
                              DELETED
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                              ACTIVE
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleForumAction("delete_post", p.id)}
                            className="px-2 py-1 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                          >
                            Delete Reply
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 3: COUNTDOWN BOT & OVERRIDES ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "countdowns" && (
        <section className="space-y-6">
          {/* Release Bot Heartbeat Controller */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-blue-950/40 via-[#13171f] to-purple-950/40 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                <span>MangaPulse Release Bot (Platform Heartbeat)</span>
              </h3>
              <p className="text-xs text-[#94a1b5] max-w-xl">
                Automatic bot runs daily at 15:00 UTC (Shonen Jump drop hour) to sync upcoming chapters, prune expired supporter tiers, and dispatch notifications.
              </p>
            </div>

            <button
              onClick={handleTriggerReleaseBot}
              disabled={botRunning}
              className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              {botRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{botRunning ? "Running Release Bot..." : "Run Release Bot Now"}</span>
            </button>
          </div>

          {botResult && (
            <div className="p-4 rounded-xl bg-[#13171f] border border-emerald-500/30 text-xs font-mono text-emerald-300 space-y-1">
              <p className="font-bold">Bot Execution Response:</p>
              <pre className="text-[11px] overflow-x-auto text-[#94a1b5]">
                {JSON.stringify(botResult, null, 2)}
              </pre>
            </div>
          )}

          {/* Manual Countdown Overrides Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleSaveCountdownOverride}
              className="rounded-xl bg-[#13171f] border border-[#2a3344] p-5 space-y-4"
            >
              <h4 className="text-xs font-mono uppercase text-[#94a1b5] border-b border-[#2a3344] pb-2">
                Override Schedule / Chapter
              </h4>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">Manga Slug</label>
                <input
                  type="text"
                  placeholder="e.g. one-piece, solo-leveling"
                  value={overrideSlug}
                  onChange={(e) => setOverrideSlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">Status</label>
                <select
                  value={overrideStatus}
                  onChange={(e) => setOverrideStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="ONGOING">ONGOING (Standard drop)</option>
                  <option value="DELAYED">DELAYED (Author postponed release)</option>
                  <option value="HIATUS">HIATUS (Indefinite break)</option>
                  <option value="COMPLETED">COMPLETED (Final chapter published)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">Next Chapter Number (Optional)</label>
                <input
                  type="number"
                  placeholder="e.g. 1115"
                  value={overrideChapter}
                  onChange={(e) => setOverrideChapter(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">Reason / Note</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Oda health break announced on Twitter"
                  value={overrideReason}
                  onChange={(e) => setOverrideReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Save Override
              </button>
            </form>

            {/* Current Active Overrides Table */}
            <div className="lg:col-span-2 rounded-xl bg-[#13171f] border border-[#2a3344] overflow-hidden">
              <div className="p-4 border-b border-[#2a3344]">
                <h4 className="text-xs font-mono uppercase text-[#94a1b5]">
                  Active Countdown Overrides ({overrides.length})
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                    <tr>
                      <th className="px-4 py-3">Slug</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Chapter</th>
                      <th className="px-4 py-3">Reason</th>
                      <th className="px-4 py-3 text-right">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a3344]">
                    {overrides.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-[#5e6b82]">
                          No manual overrides active. All countdowns follow automated provider schedule.
                        </td>
                      </tr>
                    ) : (
                      overrides.map((o) => (
                        <tr key={o.manga_slug} className="hover:bg-[#1a1f2a]">
                          <td className="px-4 py-3 font-semibold text-white font-mono">{o.manga_slug}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300">
                              {o.status_override || "DEFAULT"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-[#94a1b5] font-mono">
                            {o.next_chapter_override ? `Ch. ${o.next_chapter_override}` : "—"}
                          </td>
                          <td className="px-4 py-3 text-[#5e6b82] truncate max-w-xs">{o.reason || "—"}</td>
                          <td className="px-4 py-3 text-right text-[10px] text-[#5e6b82] font-mono">
                            {new Date(o.updated_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 4: DMCA & TAKEDOWN KILLSWITCH ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "dmca" && (
        <section className="space-y-6">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-300">
            <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-sm text-white">DMCA & Takedown Killswitch</p>
              <p className="text-[#94a1b5] leading-relaxed">
                When a formal DMCA or publisher notice is received, entering the title slug here delists the manga completely from <strong>/browse</strong>, the live search bar <strong>(/api/search)</strong>, and the search engine index <strong>(/sitemap.xml)</strong>. Direct visits return an immediate HTTP 404/410 response.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleDelistManga}
              className="rounded-xl bg-[#13171f] border border-[#2a3344] p-5 space-y-4"
            >
              <h4 className="text-xs font-mono uppercase text-[#94a1b5] border-b border-[#2a3344] pb-2">
                Delist Manga from Index
              </h4>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">Manga Slug to Delist</label>
                <input
                  type="text"
                  placeholder="e.g. solo-leveling"
                  value={dmcaSlug}
                  onChange={(e) => setDmcaSlug(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white">DMCA Reference / Reason</label>
                <textarea
                  rows={3}
                  value={dmcaReason}
                  onChange={(e) => setDmcaReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Activate Delist Killswitch</span>
              </button>
            </form>

            <div className="lg:col-span-2 rounded-xl bg-[#13171f] border border-[#2a3344] overflow-hidden">
              <div className="p-4 border-b border-[#2a3344]">
                <h4 className="text-xs font-mono uppercase text-[#94a1b5]">
                  Currently Delisted Titles ({delistedList.length})
                </h4>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                    <tr>
                      <th className="px-4 py-3">Slug</th>
                      <th className="px-4 py-3">Reason</th>
                      <th className="px-4 py-3">Delisted Date</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a3344]">
                    {delistedList.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-[#5e6b82]">
                          Zero titles currently delisted. 100% of the index is live and legal.
                        </td>
                      </tr>
                    ) : (
                      delistedList.map((d) => (
                        <tr key={d.manga_slug} className="hover:bg-[#1a1f2a]">
                          <td className="px-4 py-3 font-semibold text-red-400 font-mono">
                            {d.manga_slug}
                          </td>
                          <td className="px-4 py-3 text-[#94a1b5] truncate max-w-sm">{d.reason}</td>
                          <td className="px-4 py-3 text-[10px] text-[#5e6b82] font-mono">
                            {new Date(d.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleRestoreManga(d.manga_slug)}
                              className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 font-semibold text-xs transition-colors"
                            >
                              Restore
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 5: SITEWIDE BROADCAST ALERTS ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "broadcast" && (
        <section className="space-y-6">
          <form
            onSubmit={handleSaveBroadcast}
            className="max-w-2xl rounded-xl bg-[#13171f] border border-[#2a3344] p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#2a3344] pb-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-blue-400" />
                  <span>Sitewide Broadcast Alert</span>
                </h3>
                <p className="text-xs text-[#94a1b5] mt-0.5">
                  Displays an immediate top-of-site announcement bar across all pages for every visitor.
                </p>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <span className="text-xs font-semibold text-white">Active Banner:</span>
                <input
                  type="checkbox"
                  checked={broadcastActive}
                  onChange={(e) => setBroadcastActive(e.target.checked)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white">Announcement Message</label>
              <textarea
                rows={3}
                placeholder="e.g. ⚠️ AniList API experiencing latency — countdowns may take a moment to refresh."
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white">Alert Level</label>
              <div className="flex items-center gap-3">
                {[
                  { id: "info", label: "Info (Blue)", color: "text-blue-400" },
                  { id: "warning", label: "Warning (Amber)", color: "text-amber-400" },
                  { id: "critical", label: "Critical (Red)", color: "text-red-400" },
                ].map((lvl) => (
                  <label key={lvl.id} className="flex items-center gap-1.5 cursor-pointer text-xs">
                    <input
                      type="radio"
                      name="broadcastLevel"
                      checked={broadcastLevel === lvl.id}
                      onChange={() => setBroadcastLevel(lvl.id as any)}
                      className="accent-blue-600"
                    />
                    <span className={lvl.color}>{lvl.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Live Preview */}
            {broadcastMessage && (
              <div className="space-y-1.5 pt-2 border-t border-[#2a3344]">
                <label className="text-[10px] font-mono uppercase text-[#94a1b5]">Live Preview:</label>
                <div
                  className={`p-2.5 rounded-lg text-xs font-semibold flex items-center justify-center text-center ${
                    broadcastLevel === "critical"
                      ? "bg-red-500/20 text-red-300 border border-red-500/30"
                      : broadcastLevel === "warning"
                      ? "bg-amber-500/20 text-amber-200 border border-amber-500/30"
                      : "bg-blue-600/20 text-blue-200 border border-blue-500/30"
                  }`}
                >
                  <span>{broadcastMessage}</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Publish Broadcast
              </button>
              <button
                type="button"
                onClick={handleClearBroadcast}
                className="px-4 py-2 rounded-lg bg-[#0c0e12] hover:bg-[#1a1f2a] text-[#94a1b5] hover:text-white border border-[#2a3344] text-xs font-semibold transition-colors cursor-pointer"
              >
                Clear Sitewide Banner
              </button>
            </div>
          </form>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB: CONTACT INBOX & MESSAGE VIEWER ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "contact" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#13171f] p-3 rounded-xl border border-[#2a3344]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e6b82]" />
              <input
                type="text"
                placeholder="Search contact messages by sender name, email, or subject..."
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchContactMessages()}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {(["all", "unread", "read", "resolved"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setContactStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    contactStatusFilter === st
                      ? "bg-blue-600 text-white"
                      : "bg-[#0c0e12] text-[#94a1b5] hover:text-white border border-[#2a3344]"
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                onClick={fetchContactMessages}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Messages List */}
            <div className="lg:col-span-5 rounded-xl bg-[#13171f] border border-[#2a3344] overflow-hidden divide-y divide-[#2a3344] max-h-[600px] overflow-y-auto">
              {contactMessages.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5e6b82]">
                  No contact submissions match your filter yet.
                </div>
              ) : (
                contactMessages.map((msg) => {
                  const isSelected = selectedMessage?.id === msg.id;
                  const isUnread = msg.status === "unread";
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => handleOpenMessage(msg)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                        isSelected ? "bg-blue-600/15 border-l-2 border-l-blue-500" : "hover:bg-[#1a1f2a]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {isUnread ? (
                            <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" title="Unread" />
                          ) : (
                            <MailOpen className="w-3.5 h-3.5 text-[#5e6b82] shrink-0" />
                          )}
                          <span className={`text-xs truncate ${isUnread ? "font-bold text-white" : "font-semibold text-[#cbd5e1]"}`}>
                            {msg.name}
                          </span>
                          <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#0c0e12] text-[#94a1b5] border border-[#2a3344]">
                            {msg.category}
                          </span>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold shrink-0 ${
                            msg.status === "unread"
                              ? "bg-blue-500/20 text-blue-400"
                              : msg.status === "resolved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-slate-500/20 text-[#94a1b5]"
                          }`}
                        >
                          {msg.status}
                        </span>
                      </div>

                      <div className={`text-xs truncate ${isUnread ? "font-bold text-white" : "font-medium text-white"}`}>
                        {msg.subject}
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#5e6b82]">
                        <span className="truncate">{msg.message}</span>
                        <span className="font-mono shrink-0">
                          {new Date(msg.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Open Message Viewer */}
            <div className="lg:col-span-7 rounded-xl bg-[#13171f] border border-[#2a3344] p-5 flex flex-col justify-between min-h-[360px]">
              {selectedMessage ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 border-b border-[#2a3344] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          {selectedMessage.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                            selectedMessage.status === "resolved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : selectedMessage.status === "unread"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-slate-500/20 text-[#94a1b5]"
                          }`}
                        >
                          {selectedMessage.status}
                        </span>
                        <span className="text-[11px] font-mono text-[#5e6b82]">
                          {new Date(selectedMessage.created_at).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug pt-1">
                        {selectedMessage.subject}
                      </h3>
                      <p className="text-xs text-[#94a1b5]">
                        From <strong className="text-white">{selectedMessage.name}</strong> &lt;
                        <a href={`mailto:${selectedMessage.email}`} className="text-blue-400 hover:underline font-mono">
                          {selectedMessage.email}
                        </a>
                        &gt;
                        {selectedMessage.ip_address ? (
                          <span className="ml-2 font-mono text-[10px] text-[#5e6b82]">
                            • IP: {selectedMessage.ip_address}
                          </span>
                        ) : null}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedMessage(null)}
                      title="Close message"
                      className="p-1.5 rounded-lg bg-[#0c0e12] text-[#94a1b5] hover:text-white border border-[#2a3344] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0c0e12] border border-[#2a3344] text-xs sm:text-sm text-[#e2e8f0] leading-relaxed whitespace-pre-wrap min-h-[160px]">
                    {selectedMessage.message}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2a3344]">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${encodeURIComponent(selectedMessage.email)}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject}`)}`}
                        className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Reply via Email</span>
                      </a>

                      {selectedMessage.status !== "resolved" ? (
                        <button
                          type="button"
                          onClick={() => handleUpdateContactStatus(selectedMessage.id, "resolved")}
                          className="px-3.5 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark Resolved</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleUpdateContactStatus(selectedMessage.id, "unread")}
                          className="px-3.5 py-2 rounded-lg bg-[#0c0e12] hover:bg-[#1a1f2a] text-[#94a1b5] hover:text-white border border-[#2a3344] text-xs font-semibold cursor-pointer"
                        >
                          Reopen as Unread
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteContactMessage(selectedMessage.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2 text-[#5e6b82]">
                  <Mail className="w-9 h-9 text-[#3d4960]" />
                  <p className="text-sm font-semibold text-[#94a1b5]">Select a message to open it</p>
                  <p className="text-xs max-w-xs">
                    Click any contact submission on the left to read the full inquiry, reply by email, or mark it resolved.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB: DESCRIPTION EDITS QUEUE ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "descriptions" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#13171f] p-3 rounded-xl border border-[#2a3344]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e6b82]" />
              <input
                type="text"
                placeholder="Search by series title, slug, contributor, or description..."
                value={descSearch}
                onChange={(e) => setDescSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchDescriptionSubmissions()}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {(["pending", "approved", "declined", "all"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setDescStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    descStatusFilter === st
                      ? "bg-blue-600 text-white"
                      : "bg-[#0c0e12] text-[#94a1b5] hover:text-white border border-[#2a3344]"
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                onClick={fetchDescriptionSubmissions}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Queue List */}
            <div className="lg:col-span-5 rounded-xl bg-[#13171f] border border-[#2a3344] overflow-hidden divide-y divide-[#2a3344] max-h-[620px] overflow-y-auto">
              {descSubmissions.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5e6b82]">
                  No description edits match this filter.
                </div>
              ) : (
                descSubmissions.map((item) => {
                  const isSelected = selectedDesc?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectDescriptionSubmission(item)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                        isSelected ? "bg-blue-600/15 border-l-2 border-l-blue-500" : "hover:bg-[#1a1f2a]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white truncate">
                          {item.manga_title}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold shrink-0 ${
                            item.status === "pending"
                              ? "bg-amber-500/20 text-amber-400"
                              : item.status === "approved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-[#5e6b82] truncate">
                        /manga/{item.manga_slug} • by {item.submitted_by_name}
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#94a1b5]">
                        <span className="truncate">{item.proposed_description}</span>
                        <span className="font-mono shrink-0 text-[#5e6b82]">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Review & Accept/Decline Panel */}
            <div className="lg:col-span-7 rounded-xl bg-[#13171f] border border-[#2a3344] p-5 flex flex-col justify-between min-h-[420px]">
              {selectedDesc ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-[#2a3344] pb-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                            selectedDesc.status === "pending"
                              ? "bg-amber-500/20 text-amber-400"
                              : selectedDesc.status === "approved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {selectedDesc.status}
                        </span>
                        <span className="text-[11px] font-mono text-[#5e6b82]">
                          {new Date(selectedDesc.created_at).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug pt-1">
                        {selectedDesc.manga_title}
                      </h3>
                      <p className="text-xs text-[#94a1b5]">
                        Suggested by <strong className="text-white">{selectedDesc.submitted_by_name}</strong>
                        {" • "}
                        <a
                          href={`/manga/${selectedDesc.manga_slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline font-mono inline-flex items-center gap-1"
                        >
                          <span>/manga/{selectedDesc.manga_slug}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        {selectedDesc.ip_address ? (
                          <span className="ml-2 font-mono text-[10px] text-[#5e6b82]">
                            • IP: {selectedDesc.ip_address}
                          </span>
                        ) : null}
                      </p>
                      {selectedDesc.edit_reason && (
                        <p className="text-xs text-amber-300/90 pt-1">
                          Reason: {selectedDesc.edit_reason}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedDesc(null)}
                      title="Close review"
                      className="p-1.5 rounded-lg bg-[#0c0e12] text-[#94a1b5] hover:text-white border border-[#2a3344] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {selectedDesc.current_description && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono uppercase text-[#5e6b82]">
                        Previous Description
                      </div>
                      <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-[#94a1b5] leading-relaxed whitespace-pre-wrap max-h-36 overflow-y-auto">
                        {selectedDesc.current_description}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono uppercase text-blue-400 font-bold">
                        Proposed Description (editable before Accept)
                      </span>
                      <span className="text-[11px] font-mono text-[#5e6b82]">
                        {adminEditedDescText.trim().length} / 2500
                      </span>
                    </div>
                    <textarea
                      value={adminEditedDescText}
                      onChange={(e) => setAdminEditedDescText(e.target.value)}
                      rows={5}
                      maxLength={2500}
                      className="w-full p-3 rounded-xl bg-[#0c0e12] border border-[#2a3344] text-xs sm:text-sm text-white leading-relaxed focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <input
                    type="text"
                    value={adminReviewNote}
                    onChange={(e) => setAdminReviewNote(e.target.value)}
                    maxLength={300}
                    placeholder="Optional internal moderator note..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2a3344]">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={moderatingDescId === selectedDesc.id}
                        onClick={() =>
                          handleModerateDescription(selectedDesc.id, "approve", adminEditedDescText)
                        }
                        className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {moderatingDescId === selectedDesc.id ? "Saving..." : "Accept & Publish"}
                        </span>
                      </button>

                      {selectedDesc.status !== "declined" && (
                        <button
                          type="button"
                          disabled={moderatingDescId === selectedDesc.id}
                          onClick={() => handleModerateDescription(selectedDesc.id, "decline")}
                          className="px-3.5 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 disabled:opacity-50 text-amber-300 border border-amber-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteDescriptionSubmission(selectedDesc.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2 text-[#5e6b82]">
                  <Pencil className="w-9 h-9 text-[#3d4960]" />
                  <p className="text-sm font-semibold text-[#94a1b5]">
                    Select a description submission to review
                  </p>
                  <p className="text-xs max-w-xs">
                    Compare the previous vs. suggested description, make any quick fixes, and click Accept to publish live or Decline.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB: PENDING GUIDES (n8n & EDITORIAL QUEUE) ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "guides" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#13171f] p-3 rounded-xl border border-[#2a3344]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e6b82]" />
              <input
                type="text"
                placeholder="Search guides by title, slug, summary, or source..."
                value={guideSearch}
                onChange={(e) => setGuideSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchGuideSubmissions()}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {(["pending", "approved", "declined", "all"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setGuideStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    guideStatusFilter === st
                      ? "bg-blue-600 text-white"
                      : "bg-[#0c0e12] text-[#94a1b5] hover:text-white border border-[#2a3344]"
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                onClick={fetchGuideSubmissions}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Guide Queue List */}
            <div className="lg:col-span-5 rounded-xl bg-[#13171f] border border-[#2a3344] overflow-hidden divide-y divide-[#2a3344] max-h-[680px] overflow-y-auto">
              {guideSubmissions.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5e6b82]">
                  No guide drafts match this filter. POST drafts from n8n to /api/admin/guides.
                </div>
              ) : (
                guideSubmissions.map((item) => {
                  const isSelected = selectedGuide?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectGuideSubmission(item)}
                      className={`w-full text-left p-4 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                        isSelected ? "bg-blue-600/15 border-l-2 border-l-blue-500" : "hover:bg-[#1a1f2a]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white truncate">
                          {item.title}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold shrink-0 ${
                            item.status === "pending"
                              ? "bg-amber-500/20 text-amber-400"
                              : item.status === "approved"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-[#5e6b82] truncate">
                        /guides/{item.slug} • {item.category} • {item.submitted_by}
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#94a1b5]">
                        <span className="truncate">{item.summary}</span>
                        <span className="font-mono shrink-0 text-[#5e6b82]">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Guide Inspection & Approval Panel */}
            <div className="lg:col-span-7 rounded-xl bg-[#13171f] border border-[#2a3344] p-5 flex flex-col justify-between min-h-[480px]">
              {selectedGuide ? (
                (() => {
                  const { guide: previewGuide, jsonError } = buildPreviewGuide(selectedGuide);
                  return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#2a3344] pb-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono text-blue-400">
                          /guides/{selectedGuide.slug}
                        </span>
                        {selectedGuide.status === "approved" && (
                          <a
                            href={`/guides/${selectedGuide.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-mono text-emerald-400 hover:underline inline-flex items-center gap-1"
                          >
                            <span>View Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-[#94a1b5]">
                        By <strong className="text-white">{selectedGuide.author}</strong> •{" "}
                        {selectedGuide.read_time} • {previewGuide.sections?.length || 0} sections
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex rounded-lg bg-[#0c0e12] border border-[#2a3344] p-0.5">
                        <button
                          type="button"
                          onClick={() => setGuideViewMode("edit")}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            guideViewMode === "edit"
                              ? "bg-blue-600 text-white"
                              : "text-[#94a1b5] hover:text-white"
                          }`}
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setGuideViewMode("preview")}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            guideViewMode === "preview"
                              ? "bg-blue-600 text-white"
                              : "text-[#94a1b5] hover:text-white"
                          }`}
                        >
                          <Eye className="w-3 h-3" />
                          <span>Preview</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setGuideFullPreviewOpen(true)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#0c0e12] hover:bg-[#1a1f2a] text-[#cbd5e1] border border-[#2a3344] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        <span>Full Screen</span>
                      </button>
                    </div>
                  </div>

                  {selectedGuide.source_urls && selectedGuide.source_urls.length > 0 && (
                    <div className="p-3 rounded-lg bg-[#0c0e12] border border-[#1e2430] space-y-1">
                      <div className="text-[10px] font-mono uppercase text-[#5e6b82]">
                        Verified Sources Provided ({selectedGuide.source_urls.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedGuide.source_urls.map((srcUrl, idx) => (
                          <a
                            key={idx}
                            href={srcUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-blue-400 hover:underline inline-flex items-center gap-1 max-w-xs truncate"
                          >
                            <span>{srcUrl}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {jsonError && (
                    <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[11px] text-red-300 font-mono">
                      JSON notice: {jsonError}
                    </div>
                  )}

                  {guideViewMode === "preview" ? (
                    <div className="rounded-xl bg-[#0c0e12] border border-[#2a3344] p-5 sm:p-6 max-h-[680px] overflow-y-auto">
                      <GuideArticleView guide={previewGuide} preview />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono text-[#94a1b5]">
                          <label>SEO Title (max 55 chars)</label>
                          <span className={guideTitleEdit.length > 55 ? "text-red-400" : "text-emerald-400"}>
                            {guideTitleEdit.length} / 55
                          </span>
                        </div>
                        <input
                          type="text"
                          value={guideTitleEdit}
                          onChange={(e) => setGuideTitleEdit(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono text-[#94a1b5]">
                          <label>Meta Summary (20–155 chars)</label>
                          <span className={guideSummaryEdit.length > 155 ? "text-red-400" : "text-emerald-400"}>
                            {guideSummaryEdit.length} / 155
                          </span>
                        </div>
                        <textarea
                          rows={2}
                          value={guideSummaryEdit}
                          onChange={(e) => setGuideSummaryEdit(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      {previewGuide.sections?.some((s) => s.image) && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-mono text-[#94a1b5]">
                            Embedded Section Covers (click Remove to drop any unwanted cover)
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {previewGuide.sections.map((sec, idx) =>
                              sec.image ? (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 p-1.5 pr-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] max-w-xs"
                                >
                                  <img
                                    src={sec.image.src}
                                    alt={sec.image.alt}
                                    referrerPolicy="no-referrer"
                                    className="w-8 h-10 object-cover rounded shrink-0"
                                  />
                                  <div className="min-w-0 text-[10px]">
                                    <div className="font-mono text-[#5e6b82]">Section {idx + 1}</div>
                                    <div className="text-white truncate max-w-[140px]">
                                      {sec.image.caption || sec.image.alt}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveSectionImage(idx)}
                                    title={`Remove cover from Section ${idx + 1}`}
                                    className="p-1 rounded bg-red-500/15 hover:bg-red-500/30 text-red-400 cursor-pointer shrink-0"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              ) : null
                            )}
                          </div>
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#94a1b5]">
                          Sections JSON (edit copy or use **bold** / ==highlight key facts== before publishing)
                        </label>
                        <textarea
                          rows={12}
                          value={guideSectionsEdit}
                          onChange={(e) => setGuideSectionsEdit(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] font-mono text-[11px] text-[#cbd5e1] focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  <input
                    type="text"
                    value={guideReviewNote}
                    onChange={(e) => setGuideReviewNote(e.target.value)}
                    maxLength={300}
                    placeholder="Optional internal review note..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0c0e12] border border-[#2a3344] text-xs text-white placeholder-[#5e6b82] focus:outline-none focus:border-blue-500"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#2a3344]">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={moderatingGuideId === selectedGuide.id}
                        onClick={() => handleModerateGuide(selectedGuide.id, "approve")}
                        className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {moderatingGuideId === selectedGuide.id ? "Publishing..." : "Approve & Publish"}
                        </span>
                      </button>

                      {selectedGuide.status !== "declined" && (
                        <button
                          type="button"
                          disabled={moderatingGuideId === selectedGuide.id}
                          onClick={() => handleModerateGuide(selectedGuide.id, "decline")}
                          className="px-3.5 py-2 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 disabled:opacity-50 text-amber-300 border border-amber-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteGuideSubmission(selectedGuide.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                  {guideFullPreviewOpen && (
                    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
                      <div className="w-full max-w-5xl rounded-2xl bg-[#0c0e12] border border-[#2a3344] shadow-2xl overflow-hidden my-4">
                        <div className="flex items-center justify-between px-5 py-3.5 bg-[#13171f] border-b border-[#2a3344]">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#94a1b5]">
                            <Eye className="w-4 h-4 text-blue-400" />
                            <span>Live Blog Preview — /guides/{selectedGuide.slug}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setGuideFullPreviewOpen(false)}
                            className="p-1.5 rounded-lg text-[#94a1b5] hover:text-white hover:bg-[#1a1f2a] cursor-pointer"
                            aria-label="Close preview"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8">
                          <GuideArticleView guide={previewGuide} preview />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                  );
                })()
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2 text-[#5e6b82]">
                  <BookOpen className="w-9 h-9 text-[#3d4960]" />
                  <p className="text-sm font-semibold text-[#94a1b5]">
                    Select a pending guide submission to review
                  </p>
                  <p className="text-xs max-w-xs">
                    Verify sources, edit title/summary/sections JSON, and click Approve &amp; Publish to push live to /guides and sitemap.xml.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {/* ── TAB 6: AUDIT LOGS ── */}
      {/* ──────────────────────────────────────────────────────────────────────────── */}
      {activeTab === "audit" && (
        <section className="space-y-4">
          <div className="overflow-x-auto rounded-xl bg-[#13171f] border border-[#2a3344]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0c0e12] text-[#94a1b5] border-b border-[#2a3344] font-mono uppercase text-[10px]">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Staff Admin</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Target</th>
                  <th className="px-4 py-3">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a3344]">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-[#5e6b82]">
                      No audit log entries recorded yet.
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#1a1f2a]">
                      <td className="px-4 py-3 text-[11px] font-mono text-[#5e6b82]">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 font-semibold text-white">
                        @{log.admin_username || "Admin"}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/20 text-blue-400">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[#94a1b5]">{log.target_id || "—"}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#5e6b82]">{log.ip_address || "127.0.0.1"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
