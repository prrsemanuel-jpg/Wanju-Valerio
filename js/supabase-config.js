/**
 * ============================================================================
 * CONFIGURACIÓN Y ADAPTADOR DE BASE DE DATOS (LOCAL / SUPABASE)
 * ============================================================================
 * Por ahora el sitio trabaja en modo "local" (usando js/products.js + localStorage).
 * Cuando crees tu proyecto en Supabase:
 *   1. Ejecuta supabase/schema.sql y supabase/seed.sql en el SQL Editor de Supabase.
 *   2. Pega tu URL y tu Publishable Key (NUNCA la service_role key) abajo.
 *   3. Cambia mode de "local" a "supabase".
 */

window.WANJU_DB_CONFIG = {
  // "local" = funciona 100% en tu computadora | "supabase" = conectado a Supabase
  mode: "local",
  supabaseUrl: "",
  supabasePublishableKey: "",
  storageBucket: "catalog-media"
};

window.WANJU_DB = (function () {
  "use strict";

  function isSupabaseReady() {
    const cfg = window.WANJU_DB_CONFIG || {};
    return (
      cfg.mode === "supabase" &&
      Boolean(cfg.supabaseUrl) &&
      Boolean(cfg.supabasePublishableKey)
    );
  }

  function getHeaders(accessToken) {
    const cfg = window.WANJU_DB_CONFIG;
    const headers = {
      apikey: cfg.supabasePublishableKey,
      "Content-Type": "application/json"
    };
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    } else {
      headers.Authorization = `Bearer ${cfg.supabasePublishableKey}`;
    }
    return headers;
  }

  async function restRequest(path, options = {}, accessToken = null) {
    const cfg = window.WANJU_DB_CONFIG;
    const url = `${cfg.supabaseUrl.replace(/\/$/, "")}/rest/v1/${path}`;
    const res = await fetch(url, {
      ...options,
      headers: {
        ...getHeaders(accessToken),
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase REST error (${res.status}): ${errText}`);
    }
    if (res.status === 204) return null;
    return res.json();
  }

  return {
    getMode() {
      return isSupabaseReady() ? "supabase" : "local";
    },
    isSupabaseReady,

    // Lecturas públicas preparadas para Supabase REST API
    async fetchProducts() {
      if (!isSupabaseReady()) return null;
      return restRequest("products?select=*&is_active=eq.true&order=created_at.desc");
    },

    async fetchCategories() {
      if (!isSupabaseReady()) return null;
      return restRequest("categories?select=*&is_active=eq.true&order=sort_order.asc");
    },

    async fetchDeliveryLocations() {
      if (!isSupabaseReady()) return null;
      return restRequest("delivery_locations?select=*&is_active=eq.true&order=is_fixed_top.desc,zone.asc,name.asc");
    },

    async fetchReviews() {
      if (!isSupabaseReady()) return null;
      return restRequest("reviews?select=*&order=created_at.desc");
    },

    async fetchQuestions() {
      if (!isSupabaseReady()) return null;
      return restRequest("customer_questions?select=*&order=created_at.desc");
    },

    // Escrituras públicas preparadas para Supabase REST API
    async insertSale(saleRecord) {
      if (!isSupabaseReady()) return null;
      return restRequest("sales", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(saleRecord)
      });
    },

    async insertReview(reviewRecord) {
      if (!isSupabaseReady()) return null;
      return restRequest("reviews", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(reviewRecord)
      });
    },

    async insertQuestion(questionRecord) {
      if (!isSupabaseReady()) return null;
      return restRequest("customer_questions", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(questionRecord)
      });
    },

    async insertSurveyVote(source) {
      if (!isSupabaseReady()) return null;
      return restRequest("exit_survey_votes", {
        method: "POST",
        body: JSON.stringify({ source })
      });
    }
  };
})();
