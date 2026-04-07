# 🚀 Beloga Modernization - Official Master Plan & Architecture

This document serves as the master plan, consolidating the legacy business logic with the newly integrated Expert CV Review, ElasticSearch CDC, Real-Time (Socket/Streaming) systems, and Frontend Architecture decisions.

---

## 1. Comprehensive Feature Mindmap (Updated)

Đây là Mindmap trọn vẹn hợp nhất hệ thống (đã cập nhật đầy đủ nhánh Real-time & CDC).

```mermaid
mindmap
  root((Belooga Platform V2))
    Identity & Auth
      JWT Gateway Auth
      Social OAuth (Google, FB, LinkedIn)
    Video Resume & CV Builder
      Core Details (Location, Status)
      Media Assets (Video Resume, PDF, Covers)
      Timeline (Experience, Education, Cert)
      Metadata (Skills, Languages)
    Advanced Read/Search (CQRS)
      ElasticSearch Query Engine
      Debezium CDC (Postgres -> Kafka -> ES)
      Public View Profiles & Job Board
      Belooga Blog
    Expert CV Review System
      Find/Filter Experts
      Deposit Escrow Funds
      Expert Dashboard (Accept/Reject)
      Submit Feedback
    Real-Time Comms
      Server-Sent Events (SSE)
        Chatbot Langchain streaming
      WebSockets (Kafka Consumer)
        Notification System (Escrow alerts)
```

---

## 2. 🧠 Brainstorm: Frontend Architecture (SEO & Performance)

### Context
Legacy system của Belooga sử dụng React SPA + Express Server (`server.js`) đóng vai trò proxy nhỏ để chèn thẻ OpenGraph (Meta tags) tuỳ chỉnh khi người dùng chia sẻ link (Blog, Public Profile). Hệ thống mới yêu cầu tốc độ tải trang cực nhanh và **chuẩn SEO tuyệt đối** để ứng viên và blog dễ dàng lên top Google.

---

### Option A: ReactJS + React Router + Vite (Mô hình Single Page App)
Sử dụng mô hình SPA truyền thống (như kế hoạch ban đầu) với Vitejs thay vì Create React App.

✅ **Pros:**
- Developer Experience rất thân thuộc, build/hot-reload cực nhanh khi code.
- Deploy siêu dễ (chỉ cần quăng lên S3/Cloudfront hoặc Caddy/Nginx tĩnh).

❌ **Cons:**
- **Performance:** Initial Load (First Contentful Paint) chậm vì toàn bộ page là blank cho tới khi trình duyệt tải xong cục JS khổng lồ.
- **SEO Mù:** Google Bot hiện tại có thể crawl SPA, nhưng các social bots (Facebook, X, LinkedIn) không chạy Javascript. Nghĩa là mạng xã hội sẽ MÙ thông tin khi user share link CV (phải tự viết lại một proxy middleware trên API Gateway hệt như legacy system).

📊 **Effort:** Low

---

### Option B: Next.js (App Router / Server Components)
Framework phổ biến nhất hiện nay cho React. Dùng song song Server Components (chạy nội bộ trên backend) và Client Components.

✅ **Pros:**
- **Maximum SEO:** Data được fetch và render thẳng thành HTML trên server (SSR/SSG), bots social đọc thẻ Meta tags hoàn hảo.
- **Performance:** Rất nhẹ ở phía Client (do JS của Server Component không bị push xuống Browser). Tích hợp sẵn tối ưu hoá ảnh (`next/image`) và font.
- Ecosystem vô địch, cực kỳ dễ tuyển dụng và fix bug.

❌ **Cons:**
- Learning Curve khá cao (phân chia `use client` và `use server`).
- Setup Docker hơi phức tạp hơn, có rủi ro vendor lock-in nhẹ với hệ sinh thái Vercel.

📊 **Effort:** High

---

### Option C: Remix (Bản nâng cấp của React Router)
Remix là một framework tập trung hoàn toàn vào Web Standards. Hiện tại Remix đang dần hợp nhất thành React Router v7.

✅ **Pros:**
- **Đồng bộ với Legacy:** Do legacy cũ dùng React Router nên việc sang Remix tự nhiên hơn (nó chính là React Router có SSR).
- **Performance đỉnh cao:** Remix cho phép fetch data song song dựa trên Route ngay lập tức trên Server. Không có Waterfall data-fetching.
- **SEO Tuyệt vời:** SSR chuẩn 100%, dễ dàng gán Dynamic Meta tags theo route (thay thế hoàn toàn `server.js` proxy cũ).
- Form Actions mạnh mẽ, tự động mutate UI mà không cần complex state management (ít phụ thuộc vào Zustand/Redux quá nặng).

❌ **Cons:**
- Cộng đồng và thư viện 3rd party chưa lớn bằng Next.js.

📊 **Effort:** Medium

---

## 💡 Recommendation & Architecture Decision

**Option C (Remix) hoặc Option B (Next.js) là bắt buộc cho hệ thống này.**
- Nếu không có SSR, việc user share CV hay Blog lên LinkedIn/Facebook sẽ bị lỗi mất title/hình ảnh.
- **Đề xuất cá nhân của chuyên gia:** Nên sử dụng **Next.js (App Router)** vì lý do hệ sinh thái. Với một platform phức tạp có Chatbot Langchain, Next.js hỗ trợ streaming qua Edge Functions và Vercel AI SDK tốt hơn Remix rất nhiều.

Nếu bạn chốt, mình sẽ thiết lập Frontend Phase 5 bằng **Next.js + Tailwind + Shadcn**.

---

## 3. Directory & System Architecture Map (Final Vision)

```text
/belloga-monorepo (c:/Dev/Belloga/)
├── /frontend            (Next.js App Router, Tailwind, shadcn, Vercel AI SDK)
├── /api-gateway         (FastAPI, slowapi Rate Limit, Route Forwarding)
├── /services
│   ├── /cv-service      (FastAPI, Master Data CRUD)
│   ├── /search-service  (FastAPI, ElasticSearch querying)
│   ├── /chatbot-service (FastAPI, Langchain, OpenAI LLM Wrapper, SSE)
│   ├── /auth-service    (FastAPI, Auth JWT generation)
│   ├── /billing-service (FastAPI, Escrow Wallet, Commission Split)
│   └── /notify-service  (FastAPI, WebSockets, Kafka Consumer)
├── /k8s                 (Kubernetes manifests)
├── docker-compose.yml   (Global Orchestration, Postgres, Redis, ES, Kafka)
└── .env                 (Environment variables)
```
