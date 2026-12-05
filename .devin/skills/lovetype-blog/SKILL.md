---
name: lovetype-blog
description: lovetype.tossquiz.com(내 연애 유형은? 블로그) 글 작성·발행 전용 런북. 사용자가 "블로그 글 써줘", "연애 테스트 블로그에 ~ 올려줘", "lovetype 블로그"라고 하면 이 스킬을 먼저 따른다. blogPosts.json 편집 → 정적 페이지 생성 → 빌드 → Cloudflare Pages 배포 → 검증까지의 전체 경로와 인프라 연결 구조, 글쓰기(SEO·LLM 인용) 가이드라인을 담고 있다.
---

# lovetype.tossquiz.com 블로그 발행 런북

MBTI 연애 테스트 서비스(lovetype.tossquiz.com)의 블로그에 글을 쓰고 발행하는 전체 절차.
Google/네이버 검색 노출 + LLM(GPT·Gemini 등) 인용을 목표로 한다.

## 0. 한눈에 보는 흐름

```
content/blogPosts.json 편집 (글 추가/수정)
        │
        ▼
node scripts/gen-blog-pages.mjs   (또는 npm run blog)
        │  → public/blog/*.html, public/blog/category/*.html
        │  → public/sitemap.xml, public/llms.txt 자동 갱신
        ▼
npm run build                     (blog 생성 + vite build → dist/)
        │
        ▼
dist-deploy.zip 만들기 → Cloudflare Pages 직접 업로드 배포
        │
        ▼
https://lovetype.tossquiz.com/blog/<slug>.html  검증 (curl 200)
```

## 1. 인프라 지도

| 항목 | 값 |
|---|---|
| 저장소 | `C:\Users\김태광\Downloads\zip-unleash-run` (GitHub: `parkgolf09-crypto/lovetype`, 구 `kimfaraim-crypto/zip-unleash-run`) |
| 글 데이터 | `content/blogPosts.json` — 모든 글의 원본 (slug/title/date/category/excerpt/sections/keywords) |
| 페이지 생성기 | `scripts/gen-blog-pages.mjs` — JSON → `public/blog/` 정적 HTML + sitemap + llms.txt |
| 생성 출력 | `public/blog/index.html`, `public/blog/<slug>.html`, `public/blog/category/<카테고리>.html` |
| 빌드 | `npm run build` = `node scripts/gen-blog-pages.mjs && vite build` → `dist/` |
| 배포 | Cloudflare Pages 프로젝트 `lovetype` (account `2637a2532c253207c173db56941957f2`) |
| 운영 도메인 | `https://lovetype.tossquiz.com` (+ `lovetype-79k.pages.dev`) |
| Pages 프로젝트 | `https://dash.cloudflare.com/2637a2532c253207c173db56941957f2/pages/view/lovetype` |
| 새 배포 | `.../pages/view/lovetype/deployments/new` |
| 커스텀 도메인 | `.../pages/view/lovetype/domains` (lovetype.tossquiz.com 등록 완료) |

주의: 앱 본체는 해시 라우터 SPA(`/#/...`)라 `/blog/*.html` 정적 페이지와 충돌하지 않는다.
블로그 글은 반드시 `.html` 확장자 URL로 생성된다 (`/blog/slug.html`).

## 2. 글 쓰는 법 (blogPosts.json 포맷)

```json
{
  "slug": "영문-소문자-하이픈",
  "title": "검색에 걸리는 구체적 제목 (20~40자)",
  "date": "YYYY-MM-DD",
  "category": "카테고리명 (기존 카테고리 재사용 권장)",
  "excerpt": "목록·메타 설명에 쓰이는 1~2문장 요약 (80자 내외)",
  "keywords": "MBTI, 연애 유형, ... (선택)",
  "sections": [
    { "h": "소제목 h2", "ps": ["문단1", "문단2"] }
  ]
}
```

### SEO/LLM 인용을 위한 글쓰기 규칙

- **키워드**: 제목·첫 문단·소제목에 "MBTI 연애 유형", "ENFP 연애", "궁합" 등 실제 검색어를 자연스럽게 포함. 억지 키워드 나열 금지.
- **구조**: 소제목(h2) 2~4개 + 문단 2~3개씩. 각 문단은 2~3문장, 결론을 앞에 쓰는 역피라미드.
- **사실성**: MBTI 근거는 일반론 수준으로. "연구에 따르면" 같은 표현은 출처가 불분명하면 쓰지 말 것.
- **내부 링크/CTA**: 생성기가 글 끝에 "지금 무료로 내 연애 유형 알아보기" CTA를 자동 삽입 — 본문에 억지로 넣지 말 것.
- **카테고리**: 기존 카테고리 우선 — `MBTI 연애`, `유형별 분석`, `궁합 가이드`. 새 카테고리는 정말 필요할 때만.
- **날짜**: `date`는 발행일. 과거 날짜로 쓰지 말 것.
- **llms.txt**: 생성기가 자동 갱신 — 서비스 설명/테스트 방식을 바꾸면 스크립트 상단 `llmsLines`도 같이 수정.

## 3. 발행 절차 (실행 명령)

```bash
cd C:/Users/김태광/Downloads/zip-unleash-run
# 1) content/blogPosts.json 에 글 추가/수정
# 2) 페이지 생성 + 빌드
npm run build
# 3) 배포용 zip — 반드시 python zipfile 사용 (PowerShell Compress-Archive는 백슬래시 엔트리명 → Pages 장애)
python -c "import zipfile,os;z=zipfile.ZipFile('dist-deploy.zip','w',zipfile.ZIP_DEFLATED);[z.write(os.path.join(r,f),os.path.relpath(os.path.join(r,f),'dist').replace(os.sep,'/')) for r,d,fs in os.walk('dist') for f in fs];z.close()"
# 4) Cloudflare Pages 대시보드 → lovetype → deployments/new → "file" 버튼으로 dist-deploy.zip 업로드 → Deploy
# 5) 검증
curl -sL -o /dev/null -w "%{http_code}\n" "https://lovetype.tossquiz.com/blog/<slug>.html"
curl -sL "https://lovetype.tossquiz.com/blog/" | grep -o '<h3>[^<]*' | head
curl -s "https://lovetype.tossquiz.com/llms.txt" | head -10
```

### 배포 자동화 팁 (브라우저)

ego-browser taskSpace에서 대시보드 로그인 세션을 재사용한다:

1. `page.goto("https://dash.cloudflare.com/2637a2532c253207c173db56941957f2/pages/view/lovetype/deployments/new")`
2. 스냅샷에서 `button "file"` ref를 찾아 `page.click("@<ref>")` → `waitForFileChooser` → `setFiles([dist-deploy.zip 절대경로])`
3. 업로드 완료("N/N files uploaded") 후 `button "Deploy site"` 클릭
4. 성공 문구 "Your project is deployed to" 확인

주의: dropzone 중앙을 `mouse.click`으로 찍으면 file chooser가 안 잡힐 수 있다 — 반드시 스냅샷의 `file` 버튼 ref로 클릭할 것. `input[type=file]`에 `DOM.setFileInputFiles`(CDP)로 직접 넣으면 "Preparing upload"에서 멈춘 전례가 있으니 쓰지 말 것.

## 4. 발행 후 검증 체크리스트

- [ ] `curl https://lovetype.tossquiz.com/blog/<slug>.html` → 200
- [ ] 페이지 `<title>`이 "제목 - 내 연애 유형은?" 형식
- [ ] `/blog/index.html` 목록에 새 글 표시
- [ ] `/blog/category/<카테고리>.html` 에도 표시
- [ ] `sitemap.xml`에 새 URL 포함, `llms.txt`에 새 글 목록 반영
- [ ] git 커밋 + push (`parkgolf09-crypto/lovetype`)

## 5. 주의사항

- `dist/`는 gitignore 대상 — zip만 만들어 업로드, repo에 커밋하지 말 것.
- `public/blog/`는 생성물이다 — 손으로 수정하지 말고 `blogPosts.json`을 고칠 것.
- 블로그는 SPA와 별개 정적 페이지. 앱 기능(테스트/결제)과 무관하게 항상 공개된다.
- 네이버 검색 노출은 시간이 걸린다 — 사이트 등록(서치어드바이저/네이버 서치어드바이저)과 외부 링크가 필요하면 별도 작업.
