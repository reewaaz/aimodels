/* ============================================================
   AI Stack Guide — data layer
   All figures verified 25 November 2026.
   Elo: Artificial Analysis blind-preference arenas.
   Prices: vendor pricing pages, USD unless noted, before tax.
   ============================================================ */

window.DATA = {
  updated: "25 November 2026",

  /* ---------- Leaderboards ---------- */
  boards: [
    {
      id: "t2i",
      label: "Text to Image",
      short: "Image",
      unit: "$ / 1k images",
      source: "AA-Image-T2I v2.1",
      blurb: "Ranked by blind human preference. Price is the creator's API rate per 1,000 images at 1024x1024.",
      models: [
        { rank: 1,  name: "GPT Image 2.6 Sunburst (max)", maker: "OpenAI",           elo: 1264, price: 210.72, tag: "Best overall" },
        { rank: 2,  name: "GPT Image 2.5 Sunburst (max)", maker: "OpenAI",           elo: 1230, price: 210.72 },
        { rank: 3,  name: "GPT Image 2.6 Flare (max)",    maker: "OpenAI",           elo: 1226, price: 210.72 },
        { rank: 4,  name: "MAI-Image-2.7",                maker: "Microsoft AI",     elo: 1216, price: 34.82, tag: "Best value flagship" },
        { rank: 5,  name: "GPT Image 2.5 Flare (max)",    maker: "OpenAI",           elo: 1212, price: 210.72 },
        { rank: 6,  name: "GPT Image 2 (high)",           maker: "OpenAI",           elo: 1196, price: 211.00 },
        { rank: 7,  name: "Kling Image 4.0",              maker: "KlingAI",          elo: 1181, price: 63.00 },
        { rank: 8,  name: "Nano Banana 2.1",              maker: "Google",           elo: 1175, price: 33.60 },
        { rank: 9,  name: "Grok Imagine Image 2.0",       maker: "SpaceXAI",         elo: 1168, price: 60.00 },
        { rank: 10, name: "MAI-Image-2.6",                maker: "Microsoft AI",     elo: 1167, price: 38.91 },
        { rank: 11, name: "MAI-Image-2.7-Flash",          maker: "Microsoft AI",     elo: 1160, price: 10.24, tag: "Cheapest near-top" },
        { rank: 12, name: "Canva Craft",                  maker: "Canva",            elo: 1158, price: 30.00 },
        { rank: 13, name: "Nano Banana 2",                maker: "Google",           elo: 1145, price: 67.00 },
        { rank: 14, name: "Seedream 5.5",                 maker: "ByteDance Seed",   elo: 1134, price: 20.00 },
        { rank: 15, name: "Muse Image",                   maker: "Meta",             elo: 1127, price: 10.00 },
        { rank: 21, name: "FLUX 3 Image",                 maker: "Black Forest Labs", elo: 1114, price: 48.00 },
        { rank: 25, name: "Qwen-Image-3.0",               maker: "Alibaba",          elo: 1075, price: 30.00 },
        { rank: 27, name: "H3-Image",                     maker: "MiniMax",          elo: 1066, price: 21.79 },
        { rank: 33, name: "Krea 2 Large",                 maker: "Krea",             elo: 1035, price: 60.00 },
        { rank: 38, name: "Ideogram 4.0 (Quality)",       maker: "Ideogram",         elo: 1026, price: 100.00 },
        { rank: 39, name: "Recraft V4.1 Utility",         maker: "Recraft",          elo: 1026, price: 35.00 },
        { rank: 41, name: "Luma UNI 1 Max",               maker: "Luma Labs",        elo: 1026, price: 100.00 },
        { rank: 56, name: "FLUX.2 [dev]",                 maker: "Black Forest Labs", elo: 1000, price: 12.00 },
        { rank: 99, name: "Lucid Origin Ultra",           maker: "Leonardo.Ai",      elo: 877,  price: 86.71 }
      ]
    },
    {
      id: "edit",
      label: "Image Editing",
      short: "Editing",
      unit: "$ / 1k edits",
      source: "AA-Image-Editing v2.1",
      blurb: "Instruction-based editing of an existing image. Same blind-preference method, different task.",
      models: [
        { rank: 1,  name: "MAI-Image-2.7",              maker: "Microsoft AI",     elo: 1217, price: 34.82, tag: "Best overall" },
        { rank: 2,  name: "GPT Image 2.6 Sunburst (max)", maker: "OpenAI",         elo: 1212, price: 210.72 },
        { rank: 3,  name: "GPT Image 2.6 Flare (max)",  maker: "OpenAI",           elo: 1204, price: 210.72 },
        { rank: 4,  name: "GPT Image 2.5 Sunburst (max)", maker: "OpenAI",         elo: 1201, price: 210.72 },
        { rank: 5,  name: "GPT Image 2.5 Flare (max)",  maker: "OpenAI",           elo: 1187, price: 210.72 },
        { rank: 6,  name: "Kling Image 4.0",            maker: "KlingAI",          elo: 1184, price: 66.00 },
        { rank: 7,  name: "MAI-Image-2.7-Flash",        maker: "Microsoft AI",     elo: 1179, price: 10.24, tag: "Best value" },
        { rank: 8,  name: "Seedream 5.5",               maker: "ByteDance Seed",   elo: 1159, price: 28.00 },
        { rank: 9,  name: "Krea 3 (Ultra)",             maker: "Krea",             elo: 1155, price: 100.00 },
        { rank: 10, name: "Nano Banana 2.1",            maker: "Google",           elo: 1152, price: 33.60 },
        { rank: 11, name: "MAI-Image-2.6",              maker: "Microsoft AI",     elo: 1152, price: 38.91 },
        { rank: 14, name: "H3-Image",                   maker: "MiniMax",          elo: 1135, price: 26.54 },
        { rank: 22, name: "FLUX 3 Image",               maker: "Black Forest Labs", elo: 1120, price: 48.00 },
        { rank: 25, name: "Nano Banana Pro",            maker: "Google",           elo: 1112, price: 134.00 },
        { rank: 26, name: "HiDream-O1-Edit-2.0",        maker: "HiDream",          elo: 1109, price: 75.00 },
        { rank: 31, name: "Ideogram 4.6 (High)",        maker: "Ideogram",         elo: 1089, price: 220.00 }
      ]
    },
    {
      id: "t2v",
      label: "Text to Video",
      short: "T2V",
      unit: "$ / minute",
      source: "AA-Video-T2V v2.1",
      blurb: "Video with audio, generated from text alone. Price is API cost per minute at benchmarked settings.",
      models: [
        { rank: 1,  name: "Wan 3.0",                    maker: "Alibaba",          elo: 1175, price: 12.00, tag: "Best overall" },
        { rank: 2,  name: "Utopai X",                   maker: "Utopai Studios",   elo: 1173, price: null, tag: "No public API" },
        { rank: 3,  name: "MiniMax H3 (768p)",          maker: "MiniMax",          elo: 1164, price: 4.80,  tag: "Best value" },
        { rank: 4,  name: "Hyperflow H3",               maker: "Video Rebirth",    elo: 1156, price: null },
        { rank: 5,  name: "Dreamina Seedance 2.5",      maker: "ByteDance Seed",   elo: 1154, price: 34.12 },
        { rank: 6,  name: "Gemini Omni Flash 1.2",      maker: "Google",           elo: 1152, price: 6.26 },
        { rank: 7,  name: "MAGI-2",                     maker: "Sand.ai",          elo: 1150, price: 4.80 },
        { rank: 8,  name: "FLUX 3 Max",                 maker: "Black Forest Labs", elo: 1150, price: 8.70 },
        { rank: 9,  name: "HeyGen Video 1",             maker: "HeyGen",           elo: 1150, price: 2.40, tag: "Cheapest top-10" },
        { rank: 10, name: "MiniMax H3 Max",             maker: "MiniMax",          elo: 1145, price: 9.60 },
        { rank: 11, name: "FLUX 3",                     maker: "Black Forest Labs", elo: 1138, price: 14.40 },
        { rank: 12, name: "SkyReels V4",                maker: "Skywork AI",       elo: 1136, price: 21.00 },
        { rank: 13, name: "Dreamina Seedance 2.0",      maker: "ByteDance Seed",   elo: 1135, price: 22.45 },
        { rank: 16, name: "Pika H3 Flex",               maker: "Pika Labs",        elo: 1123, price: 2.10 },
        { rank: 19, name: "Grok Imagine Video 1.5",     maker: "SpaceXAI",         elo: 1051, price: 15.00 },
        { rank: 25, name: "Kling 3.0 Omni 1080p",       maker: "KlingAI",          elo: 1016, price: 8.40 },
        { rank: 26, name: "Kling 3.0 1080p (Pro)",      maker: "KlingAI",          elo: 1000, price: 10.08, tag: "Elo anchor" },
        { rank: 29, name: "Veo 3.1",                    maker: "Google",           elo: 964,  price: 24.00 },
        { rank: 38, name: "Boreal",                     maker: "Creatify",         elo: 828,  price: 2.69 }
      ]
    },
    {
      id: "i2v",
      label: "Image to Video",
      short: "I2V",
      unit: "$ / minute",
      source: "AA-Video-I2V v2.1",
      blurb: "Animating a source image into video with audio. The workflow most short-form creators actually use.",
      models: [
        { rank: 1,  name: "MAGI-2",                     maker: "Sand.ai",          elo: 1163, price: 4.80, tag: "Best overall" },
        { rank: 2,  name: "Dreamina Seedance 2.5",      maker: "ByteDance Seed",   elo: 1158, price: 34.12 },
        { rank: 3,  name: "Utopai X",                   maker: "Utopai Studios",   elo: 1148, price: null },
        { rank: 4,  name: "Boreal-H3",                  maker: "Creatify",         elo: 1145, price: 2.42, tag: "Best value" },
        { rank: 5,  name: "Dreamina Seedance 2.0",      maker: "ByteDance Seed",   elo: 1140, price: 22.45 },
        { rank: 6,  name: "MiniMax H3 (768p)",          maker: "MiniMax",          elo: 1135, price: 4.80 },
        { rank: 7,  name: "Seedance 2.5 Flash (720p)",  maker: "ByteDance Seed",   elo: 1135, price: 9.00 },
        { rank: 8,  name: "SkyReels V4",                maker: "Skywork AI",       elo: 1123, price: 21.00 },
        { rank: 9,  name: "HeyGen Video 1",             maker: "HeyGen",           elo: 1123, price: 2.40 },
        { rank: 10, name: "Hyperflow H3",               maker: "Video Rebirth",    elo: 1120, price: 9.00 },
        { rank: 13, name: "Pika H3 Flex",               maker: "Pika Labs",        elo: 1116, price: 2.10 },
        { rank: 14, name: "Wan 3.0",                    maker: "Alibaba",          elo: 1110, price: 12.00 },
        { rank: 17, name: "Gemini Omni Flash 1.2",      maker: "Google",           elo: 1086, price: 6.26 },
        { rank: 26, name: "Kling 3.0 Omni 1080p",       maker: "KlingAI",          elo: 1003, price: 8.40 },
        { rank: 30, name: "Veo 3.1",                    maker: "Google",           elo: 951,  price: 24.00 }
      ]
    }
  ],

  /* ---------- Company map ---------- */
  companies: [
    { name: "OpenAI", tag: "Frontier", note: "Consumer + API. Owns the #1 image model outright.", models: ["GPT-6 Astra", "GPT-6.1 Sol", "GPT Image 2.6 Sunburst", "GPT Image 2.6 Flare", "Codex"] },
    { name: "Anthropic", tag: "Frontier", note: "Text and code only. No image or video model.", models: ["Claude Mythos", "Fable", "Opus", "Sonnet", "Haiku"] },
    { name: "Google DeepMind", tag: "Frontier", note: "Broadest model portfolio of any lab.", models: ["Gemini 4 Carbon", "Gemini 4 Neon", "Nano Banana 2.1", "Nano Banana Pro", "Veo 3.1", "Gemini Omni Flash 1.2"] },
    { name: "Microsoft AI", tag: "Frontier", note: "The quiet giant of image models — #1 in editing.", models: ["MAI-Image-2.7", "MAI-Image-2.7-Flash", "MAI-Image-2.6", "MAI-Image-2.5-Pro"] },
    { name: "Meta", tag: "Frontier", note: "Muse is a genuine value play at $10/1k.", models: ["Muse Image"] },
    { name: "xAI / SpaceXAI", tag: "Frontier", note: "Grok Imagine line. Fast, cheap, mid-pack quality.", models: ["Grok Imagine Image 2.0", "Grok Imagine Video 1.5"] },
    { name: "Midjourney", tag: "Image", note: "Not in the public arenas. Sells taste, not benchmarks.", models: ["Midjourney V8.2"] },
    { name: "Black Forest Labs", tag: "Image", note: "The open-weights standard. FLUX 3 is strong, not top.", models: ["FLUX 3", "FLUX 3 Max", "FLUX 3 Image", "FLUX.2 [dev]"] },
    { name: "Ideogram", tag: "Image", note: "Typography specialist; premium pricing.", models: ["Ideogram 4.6", "Ideogram 4.5", "Ideogram 4.0"] },
    { name: "Recraft", tag: "Image", note: "Vector and brand-consistent design work.", models: ["Recraft V4.1 Utility", "Recraft V4.1 Flash"] },
    { name: "Luma Labs", tag: "Image", note: "UNI and Photon; pivoted hard toward video.", models: ["Luma UNI 1", "Luma UNI 1 Max", "Photon"] },
    { name: "Krea", tag: "App", note: "Own models plus a very good workflow layer.", models: ["Krea 3", "Krea 2 Large", "Krea 2 Medium"] },
    { name: "Canva", tag: "App", note: "Design tool that quietly shipped a competitive model.", models: ["Canva Craft"] },
    { name: "Bria", tag: "Image", note: "Licensed-data image models for enterprise.", models: ["Fibo 2.0", "FIBO"] },
    { name: "HiDream", tag: "Image", note: "Open-weights challenger, strong editing variant.", models: ["HiDream-O1-Image", "HiDream-O1-Edit-2.0"] },
    { name: "Runway", tag: "Video", note: "Own models plus a full editing and agentic suite.", models: ["Gen-4.5", "Aleph 2.0", "Gen-4 Image"] },
    { name: "Kuaishou (KlingAI)", tag: "Video", note: "Best image model of any video company.", models: ["Kling 4.0", "Kling 3.0", "Kling Image 4.0"] },
    { name: "ByteDance Seed", tag: "Video", note: "Seedance is elite but the most expensive per minute.", models: ["Seedance 2.5", "Seedance 2.0", "Seedream 5.5", "Dreamina"] },
    { name: "Alibaba (Tongyi)", tag: "Video", note: "Wan 3.0 tops the video board; Qwen leads open images.", models: ["Wan 3.0", "Qwen-Image-3.0", "Z-Image"] },
    { name: "MiniMax", tag: "Video", note: "Best open-weights video model, and cheap.", models: ["MiniMax H3", "H3-Image", "Hailuo"] },
    { name: "Sand.ai", tag: "Video", note: "MAGI-2 is the image-to-video champion.", models: ["MAGI-2"] },
    { name: "Creatify", tag: "Video", note: "Ad-tech company with a shockingly good cheap model.", models: ["Boreal", "Boreal-H3"] },
    { name: "HeyGen", tag: "Video", note: "Avatar heritage; Video 1 is the value pick.", models: ["HeyGen Video 1"] },
    { name: "Pika Labs", tag: "Video", note: "Cheapest credible clip generator at $2.10/min.", models: ["Pika H3 Flex"] },
    { name: "Lightricks", tag: "Video", note: "LTX line — fast, open, mid-quality.", models: ["LTX-2.5", "LTX-2.3"] },
    { name: "Vidu (Shengshu)", tag: "Video", note: "Solid mid-tier, aggressive pricing.", models: ["Vidu Q4", "Vidu Q3"] },
    { name: "PixVerse", tag: "Video", note: "Consumer-friendly, strong motion.", models: ["PixVerse V6 Max", "PixVerse V6"] },
    { name: "Skywork AI", tag: "Video", note: "SkyReels — expensive for the rank.", models: ["SkyReels V4"] },
    { name: "Video Rebirth", tag: "Video", note: "Hyperflow is an H3 derivative, not a new model.", models: ["Hyperflow H3"] },
    { name: "Utopai Studios", tag: "Video", note: "#2 in text-to-video but no public API.", models: ["Utopai X"] },
    { name: "Tencent", tag: "Image", note: "HunyuanImage; strong in Chinese market.", models: ["HunyuanImage 3.5", "HunyuanImage 3.0"] },
    { name: "Baidu", tag: "Image", note: "ERNIE Image — cheap, open, mid-tier.", models: ["ERNIE Image Turbo", "ERNIE Image"] },
    { name: "Meituan", tag: "Image", note: "LongCat; research-oriented.", models: ["LongCat Image"] },
    { name: "Z AI", tag: "Image", note: "GLM-Image — capable but overpriced.", models: ["GLM-Image"] },
    { name: "NVIDIA", tag: "Image", note: "Cosmos3 for synthetic training data.", models: ["Cosmos3-Super-Text2Image"] },
    { name: "Apple", tag: "Image", note: "ADM 3 — research preview, no public API.", models: ["ADM 3 Cloud"] },
    { name: "Leonardo.Ai", tag: "App", note: "Own models rank near the bottom. Buy it for the tooling.", models: ["Lucid Origin", "Phoenix 1.0"] },
    { name: "Pruna AI", tag: "Infra", note: "Optimises other labs' models for speed and cost.", models: ["P-Video-2-Pro", "P-Image-Ideogram"] },
    { name: "Higgsfield", tag: "App", note: "Soul and Cinema are house models; the rest is licensed.", models: ["Soul V2", "Cinema", "Higgsfield Video"] },
    { name: "ElevenLabs", tag: "Audio", note: "Voice, music, SFX, dubbing — one credit pool.", models: ["Eleven v4", "Eleven Music", "Voice Design"] },
    { name: "Suno", tag: "Audio", note: "Music generation; free tier is genuinely usable.", models: ["Suno v6", "Suno Studio"] }
  ],

  /* ---------- Dedicated subscriptions ---------- */
  dedicated: [
    {
      id: "midjourney", name: "Midjourney", kind: "Image", color: "#e8e9ee",
      headline: "The aesthetic benchmark — and still the cheapest unlimited.",
      score: 8, verdict: "buy", verdictLabel: "Buy for style",
      plans: [
        { name: "Basic", monthly: 10, annual: 8, detail: "3.3h fast GPU" },
        { name: "Standard", monthly: 30, annual: 24, detail: "15h fast + unlimited relaxed images", best: true },
        { name: "Pro", monthly: 60, annual: 48, detail: "30h, stealth mode, unlimited SD video" },
        { name: "Mega", monthly: 120, annual: 96, detail: "60h fast GPU" }
      ],
      quality: "Not entered in the Artificial Analysis image arena — there is no public Elo. Its reputation rests on style and a decade of prompt culture, not measured rank.",
      elo: null,
      tp: { score: 1.6, n: 377 },
      good: ["Unlimited Relax mode on Standard and up — the only true flat-rate image tier", "Distinct house aesthetic that models trained on benchmarks rarely match", "Stealth mode on Pro for client work"],
      bad: ["No public benchmark score, so 'best' is a matter of taste", "Video is well behind dedicated video tools", "Billing reputation is poor (1.6 on Trustpilot)"]
    },
    {
      id: "runway", name: "Runway", kind: "Video", color: "#7dd3fc",
      headline: "Best editing suite, mid-pack generation.",
      score: 6, verdict: "situational", verdictLabel: "Buy for workflow",
      plans: [
        { name: "Standard", monthly: 15, annual: 12, detail: "625 credits" },
        { name: "Pro", monthly: 35, annual: 28, detail: "2,250 credits", best: true },
        { name: "Max", monthly: 95, annual: 76, detail: "9,500 credits" }
      ],
      quality: "Gen-4.5 is not on the public video board, so there is no comparable Elo. Runway competes on editing, camera control and Aleph rather than raw arena rank.",
      elo: null,
      tp: { score: 1.1, n: 412 },
      good: ["Genuinely best-in-class editing, inpainting and shot extension", "60M+ creators — the largest workflow ecosystem", "Aleph 2.0 does things no pure generator does"],
      bad: ["Generation quality no longer leads; Kling and Wan have passed it", "Credits burn fast on 4K", "Lowest review score in this entire guide (1.1)"]
    },
    {
      id: "kling", name: "Kling", kind: "Video + Image", color: "#00d4b8",
      headline: "Elite images, average video — buy it for the image side.",
      score: 7, verdict: "situational", verdictLabel: "Buy for images",
      plans: [
        { name: "Standard", monthly: 10, annual: 5, detail: "660 credits" },
        { name: "Pro", monthly: 37, annual: 18.5, detail: "3,000 credits", best: true },
        { name: "Premier", monthly: 207, annual: 103.5, detail: "18,000 credits" },
        { name: "Ultra+", monthly: 619, annual: 309.5, detail: "60,000 credits" }
      ],
      quality: "Kling Image 4.0 ranks #7 in text-to-image (1181) and #6 in editing (1184) — genuinely elite. Kling 3.0 Pro sits at #26 in video (1000), which is now mid-pack.",
      elo: 1181,
      tp: { score: 1.2, n: 461 },
      good: ["One of the best image models in the world, bundled with video", "Pro tier is priced aggressively during promos", "4K and HDR output, strong text rendering"],
      bad: ["Video rank has slipped badly — #26 while Wan and MiniMax lead", "Promo pricing hides a steep list price", "Credit costs per 4K clip are opaque"]
    },
    {
      id: "magnific", name: "Magnific (ex-Freepik)", kind: "Suite", color: "#f0abfc",
      headline: "The production suite: stock, upscale, image, video, audio.",
      score: 7, verdict: "buy", verdictLabel: "Buy for production",
      plans: [
        { name: "Premium", monthly: 15, annual: 5.25, detail: "240K credits/yr", eur: true },
        { name: "Plus", monthly: 34, annual: 25.5, detail: "600K credits/yr", eur: true, best: true },
        { name: "Pro", monthly: 83, annual: 62.25, detail: "1.5M credits/yr", eur: true }
      ],
      quality: "Aggregates Nano Banana, Kling, Seedance, Veo, Wan, Hailuo, GPT Image, Flux, Recraft and Ideogram — plus ElevenLabs and Lyria for audio. Quality is whatever model you pick.",
      elo: null,
      tp: { score: 3.9, n: 3237 },
      good: ["250M+ stock assets and 1M+ subscribers — a real production ecosystem", "Best large-sample review score of any dedicated tool here (3.9 from 3,237)", "Upscaling is still class-leading"],
      bad: ["Credit costs vary wildly by model and resolution", "The Freepik-to-Magnific transition confused a lot of customers", "Not the place to find the newest model first"]
    },
    {
      id: "google", name: "Google AI", kind: "Bundle", color: "#4285f4",
      headline: "Best breadth per dollar in the market.",
      score: 9, verdict: "buy", verdictLabel: "Best bundle",
      plans: [
        { name: "AI Plus", monthly: 4.99, annual: 4.99, detail: "Gemini 4 Hydrogen, 2x limits" },
        { name: "AI Pro", monthly: 19.99, annual: 19.99, detail: "Gemini 4 Carbon + Neon + Hydrogen, 5TB storage", best: true },
        { name: "AI Ultra", monthly: 99.99, annual: 99.99, detail: "5x Pro limits, highest video access" }
      ],
      quality: "Nano Banana 2.1 ranks #8 in text-to-image (1175) and #10 in editing (1152). Veo 3.1 is #29 in video (964) — the weak link.",
      elo: 1175,
      tp: null,
      good: ["$19.99 buys frontier text, a top-10 image model, video, storage and Workspace", "Nano Banana 2.1 is the best 'good enough for anything' image model", "No credit anxiety on the Pro tier"],
      bad: ["Veo 3.1 is now well behind the video leaders", "Video generation is capped even on Ultra", "Model naming is a maze"]
    },
    {
      id: "chatgpt", name: "ChatGPT", kind: "Bundle", color: "#19c37d",
      headline: "One subscription, the #1 image model, frontier text.",
      score: 9, verdict: "buy", verdictLabel: "Best single sub",
      plans: [
        { name: "Free", monthly: 0, annual: 0, detail: "Unlimited GPT-6 text, limited tools" },
        { name: "Plus", monthly: 20, annual: 20, detail: "GPT-6 Astra, expanded image creation", best: true },
        { name: "Pro", monthly: 200, annual: 200, detail: "Three tiers (Pro 100/200/500) with matching API credits" }
      ],
      quality: "GPT Image 2.6 Sunburst is #1 in text-to-image (1264) and #2 in editing (1212). Text is frontier. This is the highest measured quality available in a single consumer subscription.",
      elo: 1264,
      tp: null,
      good: ["Holds the #1 image model in the world right now", "Text, image, Codex, deep research and voice in one bill", "Pro tiers bundle API credits, which most people forget"],
      bad: ["$200 Pro is only worth it if you would otherwise buy API credits", "Video is not competitive with dedicated tools", "Usage caps are vague ('reasonable use')"]
    },
    {
      id: "claude", name: "Claude", kind: "Text", color: "#d97757",
      headline: "Text and code only — no media models at all.",
      score: 8, verdict: "situational", verdictLabel: "Text only",
      plans: [
        { name: "Pro", monthly: 20, annual: 17, detail: "Claude Code, Fable credits, Opus access", best: true },
        { name: "Max", monthly: 100, annual: 100, detail: "5x Pro usage, $100 API credits" },
        { name: "Ultra", monthly: 200, annual: 200, detail: "No 5-hour limit, 10x weekly usage" }
      ],
      quality: "No image, video or audio model. Purely a text and code subscription — include it only if writing or engineering is part of the job.",
      elo: null,
      tp: null,
      good: ["Best long-context writing and code review", "Claude Code is included from Pro", "Annual Pro at $17 is the cheapest frontier text plan"],
      bad: ["Zero media capability", "Max and Ultra are priced for heavy agent users only", "Fable is metered by credits even on Pro"]
    }
  ],

  /* ---------- Aggregators ---------- */
  aggregators: [
    {
      id: "higgsfield", name: "Higgsfield", kind: "Aggregator", color: "#c6f24e",
      headline: "Best-reviewed aggregator, best annual deal.",
      score: 8, verdict: "buy", verdictLabel: "Best aggregator",
      plans: [
        { name: "Starter", monthly: 19, annual: 19, detail: "270 credits" },
        { name: "Plus", monthly: 59, annual: 30, detail: "1,200 credits", best: true },
        { name: "Ultra", monthly: 129, annual: 45, detail: "3,000 credits" },
        { name: "Ultra 6K", monthly: 250, annual: 80, detail: "6,000 credits" },
        { name: "Ultra 9K", monthly: 375, annual: 115, detail: "9,000 credits" }
      ],
      models: ["Nano Banana Pro", "Seedream 5.0 Pro", "GPT Image 2.6", "Kling", "Seedance", "Soul V2", "Cinema"],
      unlimited: "Seedream 5.0 Lite, Flux.2 Pro 1K and selected others",
      quality: "Brokers Nano Banana Pro, Seedream 5.0 Pro, GPT Image 2.6, Kling and Seedance. New models arrive weeks after the labs; Soul V2 and Cinema are house models with no public rank.",
      tp: { score: 4.0, n: 5666 },
      good: ["4.0 from 5,666 reviews — the only large, genuinely positive sample in this category", "Annual Plus at $30/mo is the best visual value on the market", "Cinematic camera controls and Soul/Cinema are real differentiators"],
      bad: ["Unlimited only applies to selected models", "Monthly list price ($59) is nearly double the annual", "Model versions lag the labs by weeks"]
    },
    {
      id: "venice", name: "Venice", kind: "Aggregator", color: "#a78bfa",
      headline: "Buy it for privacy, not for polish.",
      score: 6, verdict: "situational", verdictLabel: "Privacy pick",
      plans: [
        { name: "Free", monthly: 0, annual: 0, detail: "10 text / 15 image prompts per day" },
        { name: "Pro", monthly: 21, annual: 18, detail: "Unlimited text, 1,000 images/day, 100 credits", best: true },
        { name: "Pro Plus", monthly: 75, annual: 68, detail: "7,500 credits, 2-month banking" },
        { name: "Max", monthly: 220, annual: 200, detail: "22,500 credits, 3-month banking" }
      ],
      models: ["Seedance 2.5", "Wan 3.0", "Kling V3", "Grok Imagine 2.0", "Nano Banana Pro", "GPT Image 2.5", "Flux 3"],
      unlimited: "1,000 images/day on Pro (Venice Pro models)",
      quality: "A broad licensed catalogue — Seedance 2.5, Wan 3.0, Kling V3, Grok Imagine and Nano Banana Pro. Venice's own models are not on the arena boards; buy it for access and privacy, not leadership.",
      tp: { score: 2.0, n: 79 },
      good: ["Zero data retention, local-only chat storage, no training on your data", "100 credits = $1 — the only transparent credit system here", "1,000 images/day on Pro is enormous for $18"],
      bad: ["2.0 on Trustpilot, with complaints about advertised limits vs. reality", "Small review sample (79) — treat it as a signal, not a verdict", "Interface and tooling are behind Krea and Higgsfield"]
    },
    {
      id: "pollo", name: "Pollo", kind: "Aggregator", color: "#fbbf24",
      headline: "Cheapest broad access; reviews are promo-skewed.",
      score: 7, verdict: "buy", verdictLabel: "Budget pick",
      plans: [
        { name: "Lite", monthly: 29, annual: 15, detail: "400 credits" },
        { name: "Pro", monthly: 58, annual: 29, detail: "800 credits", best: true },
        { name: "Ultra", monthly: 258, annual: 129, detail: "5,000 credits" }
      ],
      models: ["Seedance 2.5", "Kling 3.0", "Wan 3.0", "Nano Banana Pro", "GPT Image 2", "Midjourney V8.2"],
      unlimited: "Selected models on 7-10 day windows",
      quality: "Carries Seedance 2.5, Kling 3.0, Wan 3.0, Nano Banana Pro, GPT Image 2 and Midjourney V8.2 — essentially every top-10 image and video model under one subscription, at the cost of any real control.",
      tp: { score: 4.4, n: 5000 },
      good: ["10M+ users and 4.4 from 5,000+ reviews — the strongest score here", "Pro at $29/mo annual is the cheapest way to touch every major model", "Genuinely simple interface for beginners"],
      bad: ["Reviews skew short and are encouraged by promos", "Credits do not roll over", "No real workflow or editing layer"]
    },
    {
      id: "krea", name: "Krea", kind: "Aggregator", color: "#7dd3fc",
      headline: "Buy it for workflow, not raw rank.",
      score: 7, verdict: "situational", verdictLabel: "Workflow pick",
      plans: [
        { name: "Free", monthly: 0, annual: 0, detail: "100 units/day" },
        { name: "Basic", monthly: 9, annual: 5, detail: "5,000 units" },
        { name: "Pro", monthly: 42, annual: 21, detail: "20,000 units", best: true },
        { name: "Max", monthly: 140, annual: 42, detail: "60,000 units" },
        { name: "Business", monthly: 200, annual: 96, detail: "80,000 units" }
      ],
      models: ["Krea 3", "Nano Banana Pro", "GPT Image 2.6", "Seedance 2.5", "Kling 4.0", "LTX-2"],
      unlimited: "None — unit-metered",
      quality: "Krea 3 Ultra ranks #9 in editing (1155); Krea 2 Large is #33 in text-to-image (1035). The subscription's real value is the workflow around better third-party models, not its own rank.",
      tp: { score: 3.6, n: 185 },
      good: ["Real-time canvas and node workflows are genuinely best-in-class", "LoRA training and 22K upscaling in the same tool", "Krea 3 Ultra ranks #9 in editing (1155)"],
      bad: ["Own models rank mid-table for text-to-image", "Unit system is hard to forecast", "Small review sample"]
    },
    {
      id: "runway-agg", name: "Runway", kind: "Hybrid", color: "#7dd3fc",
      headline: "A dedicated tool that also brokers other models.",
      score: 6, verdict: "situational", verdictLabel: "Hybrid",
      plans: [
        { name: "Standard", monthly: 15, annual: 12, detail: "625 credits" },
        { name: "Pro", monthly: 35, annual: 28, detail: "2,250 credits", best: true },
        { name: "Max", monthly: 95, annual: 76, detail: "9,500 credits" }
      ],
      models: ["Gen-4.5", "Aleph 2.0", "Kling 4.0", "Seedance 2.0 Pro", "Nano Banana Pro"],
      unlimited: "None",
      quality: "Gen-4.5 is absent from the public video board. Third-party models (Kling 4.0, Seedance, Nano Banana Pro) are available, but marked up over buying them direct.",
      tp: { score: 1.1, n: 412 },
      good: ["Editing and shot extension are better than any pure aggregator", "One bill for own models plus third-party ones", "60M+ creator ecosystem"],
      bad: ["Third-party models are marked up", "Generation rank is mid-pack", "Worst review score in the guide"]
    },
    {
      id: "magnific-agg", name: "Magnific", kind: "Hybrid", color: "#f0abfc",
      headline: "Stock library plus every model you need.",
      score: 7, verdict: "buy", verdictLabel: "Production",
      plans: [
        { name: "Premium", monthly: 15, annual: 5.25, detail: "240K credits/yr", eur: true },
        { name: "Plus", monthly: 34, annual: 25.5, detail: "600K credits/yr", eur: true, best: true },
        { name: "Pro", monthly: 83, annual: 62.25, detail: "1.5M credits/yr", eur: true }
      ],
      models: ["Nano Banana", "Kling", "Seedance", "Veo", "Wan", "Hailuo", "GPT Image", "Flux", "ElevenLabs", "Lyria"],
      unlimited: "None",
      quality: "An enormous catalogue — Nano Banana, Kling, Seedance, Veo, Wan, Hailuo, GPT Image, Flux, plus ElevenLabs and Lyria. Same models as elsewhere; Magnific adds stock, upscaling and one bill.",
      tp: { score: 3.9, n: 3237 },
      good: ["250M+ stock assets — unique among aggregators", "Best large-sample review score outside Higgsfield", "Audio and upscaling included"],
      bad: ["Credit costs vary by model and resolution", "Brand transition from Freepik is still messy", "Rarely first to a new model"]
    }
  ],

  /* ---------- Audio ---------- */
  audio: [
    {
      id: "eleven", name: "ElevenLabs", kind: "Audio", color: "#e8e9ee",
      headline: "Voice, music, SFX and dubbing in one credit pool.",
      score: 9, verdict: "buy", verdictLabel: "Audio standard",
      plans: [
        { name: "Free", monthly: 0, annual: 0, detail: "10K credits" },
        { name: "Starter", monthly: 6, annual: 5, detail: "30K credits, commercial licence" },
        { name: "Creator", monthly: 22, annual: 18.33, detail: "121K credits", best: true },
        { name: "Pro", monthly: 99, annual: 82.5, detail: "600K credits" }
      ],
      tp: null,
      quality: "No public arena ranking — audio is not covered by the image or video boards. Eleven v4 is the de facto standard for expressive speech; music and SFX are competent but behind Suno.",
      good: ["Eleven v4 is the best expressive TTS available", "Credits are shared across voice, music, SFX and dubbing", "Unused credits roll over for two months"],
      bad: ["Music quality trails Suno", "Credit burn on dubbing is severe (5,000-13,500/min)", "Pro is a big jump from Creator"]
    },
    {
      id: "suno", name: "Suno", kind: "Audio", color: "#fbbf24",
      headline: "The music generator most people actually finish songs with.",
      score: 8, verdict: "buy", verdictLabel: "Music pick",
      plans: [
        { name: "Free", monthly: 0, annual: 0, detail: "50 credits/day, no commercial rights" },
        { name: "Pro", monthly: 10, annual: 5.6, detail: "2,500 credits, 20 downloads, commercial use", best: true },
        { name: "Premier", monthly: 30, annual: 16.8, detail: "Suno Studio, more credits" }
      ],
      tp: null,
      quality: "No comparable public Elo. Suno v6 is the most-used music generator and the one most creators actually finish tracks with; vocals still drift on long songs.",
      good: ["$10 for 2,500 credits and full commercial rights", "Stem separation and custom models on Pro", "Free tier is good enough to evaluate properly"],
      bad: ["Downloads are capped even on paid tiers", "Vocals still drift on long tracks", "No API for most users"]
    }
  ],

  /* ---------- Cost calculator ---------- */
  stackOptions: [
    { id: "mj", label: "Midjourney Standard", price: 30, cat: "Image" },
    { id: "runway", label: "Runway Pro", price: 35, cat: "Video" },
    { id: "kling", label: "Kling Pro", price: 37, cat: "Video" },
    { id: "magnific", label: "Magnific Plus", price: 37, cat: "Suite" },
    { id: "google", label: "Google AI Pro", price: 19.99, cat: "Bundle" },
    { id: "chatgpt", label: "ChatGPT Plus", price: 20, cat: "Bundle" },
    { id: "claude", label: "Claude Pro", price: 20, cat: "Text" },
    { id: "venice", label: "Venice Pro Plus", price: 68, cat: "Aggregator" },
    { id: "higgs", label: "Higgsfield Plus", price: 59, cat: "Aggregator" },
    { id: "pollo", label: "Pollo Pro (annual)", price: 29, cat: "Aggregator" },
    { id: "krea", label: "Krea Pro", price: 42, cat: "Aggregator" },
    { id: "eleven", label: "ElevenLabs Creator", price: 22, cat: "Audio" },
    { id: "suno", label: "Suno Pro", price: 10, cat: "Audio" }
  ],

  /* ---------- Quiz ---------- */
  quiz: {
    questions: [
      {
        id: "make",
        q: "What do you mostly make?",
        options: [
          { v: "video", label: "Short-form video" },
          { v: "images", label: "Images / design" },
          { v: "text", label: "Writing / code" },
          { v: "all", label: "A bit of everything" }
        ]
      },
      {
        id: "volume",
        q: "How much do you generate?",
        options: [
          { v: "low", label: "A few pieces a week" },
          { v: "mid", label: "Something most days" },
          { v: "high", label: "Daily, for clients" }
        ]
      },
      {
        id: "budget",
        q: "Monthly budget?",
        options: [
          { v: "low", label: "Under $25" },
          { v: "mid", label: "$25 - $75" },
          { v: "high", label: "$75 - $150" },
          { v: "top", label: "$150+" }
        ]
      },
      {
        id: "priority",
        q: "What matters most?",
        options: [
          { v: "quality", label: "Top-ranked output" },
          { v: "breadth", label: "Access to every model" },
          { v: "privacy", label: "Privacy / no data retention" },
          { v: "workflow", label: "Editing and workflow" }
        ]
      }
    ],
    recommend(a) {
      if (a.priority === "privacy") {
        return { name: "Venice Pro", price: "$18/mo annual", why: "The only major aggregator with zero retention, local-only chat storage and uncensored open models. Accept the weaker tooling." };
      }
      if (a.make === "text") {
        return { name: "Claude Pro", price: "$17/mo annual", why: "Best long-context writing and Claude Code included. Add Google AI Pro at $19.99 if you occasionally need images." };
      }
      if (a.priority === "workflow") {
        return { name: "Krea Pro", price: "$21/mo annual", why: "Real-time canvas, nodes, LoRA training and 22K upscale in one place. Raw model rank is mid-table, but the workflow is the best there is." };
      }
      if (a.make === "images" && a.budget !== "low") {
        return { name: "ChatGPT Plus + Midjourney Standard", price: "$50/mo", why: "GPT Image 2.6 is the measured #1; Midjourney gives you unlimited relaxed generations and a distinct look. Together they cover both 'correct' and 'beautiful'." };
      }
      if (a.make === "video" && a.budget === "low") {
        return { name: "Pollo Pro", price: "$29/mo annual", why: "Cheapest way to touch Seedance, Kling, Wan and Nano Banana in one place. Upgrade to a dedicated tool once you know which model fits." };
      }
      if (a.budget === "top") {
        return { name: "Higgsfield Plus + Magnific Plus", price: "~$67/mo annual", why: "Higgsfield for cinematic generation and unlimited select models; Magnific for stock, upscaling and the rest of the suite." };
      }
      return { name: "Higgsfield Plus", price: "$30/mo annual", why: "The best-reviewed aggregator, with unlimited generations on selected models and the strongest annual discount in the category." };
    }
  }
};
