# Graph Report - .  (2026-12-19)

## Corpus Check
- 97 files · ~51,891 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 866 nodes · 1872 edges · 38 communities (32 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 82 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- compilerOptions
- expo
- mobile/tsconfig.json
- offline.mjs
- knowledge.ts
- layout.tsx
- Aşama 11. Cihazsız eğitim sistemi
- materials.py
- Graphify
- dependencies
- dependencies
- Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı
- scripts
- supabase/README.md
- student.tsx
- Çevrimdışı öncelikli çalışma planı
- EşitAI
- shared/package.json
- esitai-api
- Ekip yol haritası
- local-env.mjs
- materials.ts
- Temel
- evaluation.ts
- accounts.mjs
- public.create_material_course
- Aşama 10. Eğitim Erişim Asistanı
- browser-accounts.mjs
- start-supabase.mjs
- TK
- Teknoloji kararları ve paralel geliştirme
- public.courses
- skill-maps.mjs
- Aşama 15. Test ve optimizasyon
- public.my_classrooms

## God Nodes (most connected - your core abstractions)
1. `TK` - 115 edges
2. `scripts` - 27 edges
3. `Temel` - 27 edges
4. `Ekip yol haritası` - 22 edges
5. `Aşama 10. Eğitim Erişim Asistanı` - 21 edges
6. `Çevrimdışı öncelikli çalışma planı` - 20 edges
7. `useAssistant()` - 18 edges
8. `Aşama 15. Test ve optimizasyon` - 17 edges
9. `compilerOptions` - 15 edges
10. `Profile` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Assistant()` --sınar--> `iOS eğitim asistanı testi`  [EXTRACTED]
  apps/mobile/src/screens/assistant.tsx → tests/ios-assistant.yaml
- `public.my_courses()` --görünür dersleri döndürür--> `Belge servisi ve çevrimdışı kullanım`  [EXTRACTED]
  supabase/migrations/20261219160000_materials.sql → README.md
- `Form()` --sınar--> `iOS hesap testi`  [EXTRACTED]
  apps/mobile/src/screens/account.tsx → tests/ios-account.yaml
- `Assistant()` --açıklar--> `Kişiselleştirilmiş eğitim asistanı`  [EXTRACTED]
  apps/mobile/src/screens/assistant.tsx → README.md
- `KnowledgeMap()` --açıklar--> `Kişisel bilgi haritası`  [EXTRACTED]
  apps/mobile/src/screens/knowledge-map.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (38 total, 6 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, strict, target, module, moduleResolution, lib, dom, dom.iterable (+17 more)

### Community 1 - "expo"
Cohesion: 0.22
Nodes (8): expo, name, slug, scheme, version, userInterfaceStyle, plugins, expo-sqlite

### Community 2 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): extends, expo/tsconfig.base, compilerOptions, strict

### Community 3 - "offline.mjs"
Cohesion: 0.50
Nodes (3): files, hash, paths

### Community 4 - "knowledge.ts"
Cohesion: 0.07
Nodes (50): states, font(), button(), KnowledgeMap(), MapReview(), c, store, icons (+42 more)

### Community 6 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.10
Nodes (22): 7.6 Görsel bilgi haritası, Aşama 9. Eğitim materyallerinin dönüştürülmesi, 9.1 PDF ve belge yükleme, 9.2 Sunum ve ders notu analizi, 9.3 Kaynaklara dayalı ders anlatımı, 9.5 Sesli materyal oluşturma, 9.6 Görsel materyal oluşturma, 9.7 Etkileşimli sınav oluşturma (+14 more)

### Community 7 - "materials.py"
Cohesion: 0.39
Nodes (7): paragraphs(), office(), pdf(), extract(), post, convert(), Read text only. Uploaded documents are never written to a file.

### Community 8 - "Graphify"
Cohesion: 0.40
Nodes (5): Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi

### Community 9 - "dependencies"
Cohesion: 0.06
Nodes (33): name, private, version, scripts, dev, build, preview, dependencies (+25 more)

### Community 10 - "dependencies"
Cohesion: 0.06
Nodes (33): name, private, version, main, scripts, start, dependencies, @esitai/shared (+25 more)

### Community 11 - "Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı"
Cohesion: 0.12
Nodes (16): Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.4 Öğretmen ekranları, 3.7 Mobil ve masaüstü uyumluluğu, Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı, 13.1 Sınıf yönetimi, 13.2 Öğrenci gelişim raporları (+8 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (45): name, private, workspaces, apps/*, packages/*, scripts, web, mobile (+37 more)

### Community 14 - "student.tsx"
Cohesion: 0.05
Nodes (88): storage, client, Props, Account(), Form(), c, cache, Classrooms() (+80 more)

### Community 15 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (24): Ortak ders ve kayıt modeli, Servis sözleşmeleri, Aşama 2. Sistem mimarisi, 2.1 Frontend ve backend mimarisi, 2.6 Dosya depolama sistemi, Çevrimdışı öncelikli çalışma planı, Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri (+16 more)

### Community 16 - "EşitAI"
Cohesion: 0.10
Nodes (21): 2.4 İki asistan arasındaki iletişim, 2.7 Güvenlik ve kişisel verilerin korunması, Aşama 14. Sanal laboratuvar, 14.1 Deney altyapısı, 14.2 Fizik deneyleri, 14.3 Kimya deneyleri, 14.4 Biyoloji simülasyonları, 14.5 Elektrik devreleri (+13 more)

### Community 18 - "shared/package.json"
Cohesion: 0.15
Nodes (12): name, private, version, main, dependencies, @supabase/supabase-js, @supabase/supabase-js, zustand (+4 more)

### Community 22 - "Ekip yol haritası"
Cohesion: 0.25
Nodes (11): Pilot kapsamı ve roller, Ekip yol haritası, Aşama 1. Proje analizi ve planlama, 1.1 Proje kapsamını kesinleştirme, 1.2 Kullanıcı rollerini belirleme, 1.3 Kullanıcı senaryolarını hazırlama, Musa, 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme (+3 more)

### Community 24 - "materials.ts"
Cohesion: 0.05
Nodes (69): cache, Props, Courses(), Library(), s, speech, Layout, elements() (+61 more)

### Community 25 - "Temel"
Cohesion: 0.08
Nodes (37): ExampleRequest, BaseModel, post, example(), TeachingRequest, TeachingResponse, teach(), general() (+29 more)

### Community 26 - "evaluation.ts"
Cohesion: 0.08
Nodes (65): Assistant(), c, Evaluation(), c, icons, Assistant(), Evaluation(), prefs (+57 more)

### Community 27 - "accounts.mjs"
Cohesion: 0.50
Nodes (3): config, client(), signup()

### Community 28 - "public.create_material_course"
Cohesion: 0.40
Nodes (4): public.create_material_course(), seq, library, public.my_courses()

### Community 29 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.14
Nodes (25): Aşama 10. Eğitim Erişim Asistanı, 10.2 SMS üzerinden yapay zekâ ile iletişim, 10.3 Telefon görüşmesinde yapay zekânın sesli diyalog akışı ve bağlam takibi, 10.4 Konuşmayı metne dönüştürme, 10.5 Metni sese dönüştürme, 10.6 Twilio Voice ile izinli ve planlı arama prototipi, 10.7 Otomatik soru gönderimi, 10.8 Ortak öğrenme geçmişi (+17 more)

### Community 30 - "browser-accounts.mjs"
Cohesion: 0.09
Nodes (31): id, email(), tap(), see(), account(), ios(), env, id (+23 more)

### Community 33 - "TK"
Cohesion: 0.09
Nodes (40): Kurulum, Web ve iOS simülatörü arasında eşitleme, 1.4 Hackathon MVP kapsamını belirleme, Aşama 4. Temel platform, 4.1 Proje kurulumu, 4.2 Kayıt ve giriş sistemi, 4.3 Öğrenci ve öğretmen hesapları, 4.4 Sınıf oluşturma (+32 more)

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.11
Nodes (21): 1.5 Kullanılacak teknolojileri araştırma, 1.6 Ücretsiz servisleri ve maliyetleri değerlendirme, 2.3 Yapay zekâ mimarisi, 2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma, 15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme, 15.9 Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama, Teknoloji kararları ve paralel geliştirme (+13 more)

### Community 37 - "skill-maps.mjs"
Cohesion: 0.06
Nodes (35): public.profiles, auth.users, create_profile_on_signup, public.create_profile, public.lesson_scores, public.sync_scores(), public.learning_profiles, public.profiles (+27 more)

### Community 38 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.13
Nodes (16): 3.6 Erişilebilirlik tasarımları, Aşama 15. Test ve optimizasyon, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, 15.3 Erişilebilirlik testleri, 15.5 Düşük internet hızında çalışma testleri, 15.7 Performans ve maliyet optimizasyonu, Engelli Öğrenciler İçin Erişilebilir Eğitim (+8 more)

### Community 39 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.classrooms, public.profiles, public.class_members, public.create_classroom(), public.join_classroom(), public.my_classrooms()

## Knowledge Gaps
- **216 isolated node(s):** `name`, `slug`, `scheme`, `version`, `userInterfaceStyle` (+211 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `Teknoloji kararları ve paralel geliştirme`, `skill-maps.mjs`, `Aşama 15. Test ve optimizasyon`, `Aşama 11. Cihazsız eğitim sistemi`, `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `student.tsx`, `Çevrimdışı öncelikli çalışma planı`, `EşitAI`, `Ekip yol haritası`, `materials.ts`, `Temel`, `evaluation.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `browser-accounts.mjs`?**
  _High betweenness centrality (0.264) - this node is a cross-community bridge._
- **Why does `Ekip yol haritası` connect `Ekip yol haritası` to `TK`, `knowledge.ts`, `Aşama 11. Cihazsız eğitim sistemi`, `Aşama 15. Test ve optimizasyon`, `Graphify`, `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `Çevrimdışı öncelikli çalışma planı`, `EşitAI`, `Temel`, `evaluation.ts`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` connect `browser-accounts.mjs` to `TK`, `Aşama 15. Test ve optimizasyon`, `Ekip yol haritası`, `materials.ts`, `evaluation.ts`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `name`, `slug`, `scheme` to the rest of the system?**
  _216 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `knowledge.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07330827067669173 - nodes in this community are weakly interconnected._
- **Should `Aşama 11. Cihazsız eğitim sistemi` be split into smaller, more focused modules?**
  _Cohesion score 0.09956709956709957 - nodes in this community are weakly interconnected._