// content/blogPosts.json → public/blog/ 정적 페이지 생성
// 사용: node scripts/gen-blog-pages.mjs  (블로그 글 추가/수정 후 실행)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const posts = JSON.parse(readFileSync(join(root, 'content/blogPosts.json'), 'utf8'));
const outDir = join(root, 'public', 'blog');
mkdirSync(outDir, { recursive: true });
mkdirSync(join(outDir, 'category'), { recursive: true });

const SITE = 'https://lovetype.tossquiz.com';
const SITE_NAME = '내 연애 유형은?';

const CSS = `
  body { font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif; background:#fdf6f9; color:#2b2126; margin:0; padding:24px 16px 64px; line-height:1.8; }
  .wrap { max-width:720px; margin:0 auto; background:#fff; border-radius:12px; padding:32px 26px; box-shadow:0 1px 2px rgba(120,40,70,.06),0 8px 24px rgba(120,40,70,.10); }
  h1 { font-size:28px; letter-spacing:1px; font-weight:800; color:#2b2126; margin:0 0 8px; }
  h2 { font-size:19px; letter-spacing:1px; font-weight:700; color:#2b2126; margin:32px 0 8px; padding-bottom:6px; border-bottom:1px solid #f0dfe8; }
  h3 { font-size:17px; font-weight:700; color:#2b2126; margin:24px 0 8px; }
  p, li { font-size:16px; }
  .lead { color:#6b5a63; }
  .date { color:#9a8b93; font-size:14px; }
  .back { margin:0 0 20px; }
  .back a { color:#c2185b; text-decoration:none; font-size:14px; font-weight:600; }
  a { color:#c2185b; }
  .foot { margin-top:40px; padding-top:16px; border-top:1px solid #f3e3ec; font-size:13px; color:#8a7a83; }
  .foot a { margin-right:14px; }
  .post { display:block; background:#fff; border:1px solid #f0dfe8; border-radius:10px; padding:18px 20px; margin-bottom:14px; text-decoration:none; color:inherit; }
  .post:hover { border-color:#e5b8cf; }
  .post h3 { margin:0 0 6px; font-size:17px; }
  .post .d { color:#9a8b93; font-size:13px; }
  .post .e { color:#6b5a63; font-size:15px; margin-top:6px; }
  .cat { display:inline-block; font-size:12px; font-weight:700; color:#c2185b; background:#fdeef5; border-radius:999px; padding:2px 10px; margin-bottom:8px; }
  .cats { display:flex; flex-wrap:wrap; gap:8px; margin:14px 0 22px; }
  .cats a { display:inline-block; font-size:14px; font-weight:600; color:#4a3a44; background:#fff; border:1px solid #e8d3df; border-radius:999px; padding:6px 14px; text-decoration:none; }
  .cats a.on, .cats a:hover { color:#c2185b; border-color:#c2185b; background:#fdeef5; }
  .post .cat { margin-bottom:6px; }
  .cta { display:block; margin-top:28px; padding:18px 20px; background:linear-gradient(135deg,#c2185b,#e91e8c); color:#fff; border-radius:10px; text-decoration:none; text-align:center; font-weight:700; }
  .cta small { display:block; font-weight:400; opacity:.85; margin-top:4px; }
`;

const FOOT = `<div class="foot">
    <a href="/blog/index.html">블로그</a><a href="/${''}">홈(테스트)</a><a href="/#/terms">이용약관</a><a href="/#/privacy">개인정보처리방침</a><a href="/#/refund">환불정책</a><a href="/#/support">고객센터</a>
    <div style="margin-top:8px;">© 2026 내 연애 유형은? · 16가지 성격 연애 심리 테스트 · 문의: kimfaraim@gmail.com</div>
  </div>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmtDate = (iso) => { const [y, m, d] = iso.split('-'); return `${y}년 ${Number(m)}월 ${Number(d)}일`; };

// 카테고리 목록 (등장 순서 유지)
const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];

function head(title, desc, canonical, jsonLd, keywords) {
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '';
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} - ${SITE_NAME}</title>
<meta name="description" content="${esc(desc)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">` : ''}
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${jsonLd && jsonLd['@type'] === 'Article' ? 'article' : 'website'}">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
${ld}
<style>${CSS}</style>`;
}

function page(title, desc, canonical, body, jsonLd, keywords) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head(title, desc, canonical, jsonLd, keywords)}
</head>
<body>
<div class="wrap">
  <p class="back"><a href="/blog/index.html">← 블로그 목록</a></p>
  ${body}
  ${FOOT}
</div>
</body>
</html>
`;
}

const catChip = (c) => (c ? `<span class="cat">${esc(c)}</span>` : '');
const CTA = `<a class="cta" href="/">지금 무료로 내 연애 유형 알아보기<small>12문항 · 약 2분 · 16가지 유형 분석</small></a>`;

// index — 카테고리 필터 링크 + 전체 글 목록
const indexBody = `<h1>${SITE_NAME} 블로그</h1>
  <p class="lead">MBTI 기반 16가지 연애 유형과 궁합, 연애 심리에 관한 실용 가이드를 연재합니다.</p>
  <div class="cats"><a href="/blog/index.html" class="on">전체</a>${categories.map((c) => `<a href="/blog/category/${encodeURIComponent(c)}.html">${esc(c)}</a>`).join('')}</div>
  ${posts.map((p) => `<a class="post" href="/blog/${p.slug}.html">${catChip(p.category)}<h3>${esc(p.title)}</h3><div class="d">${fmtDate(p.date)}</div><div class="e">${esc(p.excerpt)}</div></a>`).join('\n  ')}`;
writeFileSync(join(outDir, 'index.html'), page('블로그', 'MBTI 16가지 연애 유형, 유형별 연애 스타일, 잘 맞는 커플 조합 등 연애 심리 가이드 모음.', `${SITE}/blog/index.html`, indexBody, {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `${SITE_NAME} 블로그`,
  url: `${SITE}/blog/index.html`,
  inLanguage: 'ko',
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
}));

// 카테고리별 목록 페이지
for (const c of categories) {
  const list = posts.filter((p) => p.category === c);
  const body = `<h1>${esc(c)}</h1>
  <p class="lead">${esc(c)} 카테고리의 글 ${list.length}편입니다.</p>
  <div class="cats"><a href="/blog/index.html">전체</a>${categories.map((x) => `<a href="/blog/category/${encodeURIComponent(x)}.html"${x === c ? ' class="on"' : ''}>${esc(x)}</a>`).join('')}</div>
  ${list.map((p) => `<a class="post" href="/blog/${p.slug}.html">${catChip(p.category)}<h3>${esc(p.title)}</h3><div class="d">${fmtDate(p.date)}</div><div class="e">${esc(p.excerpt)}</div></a>`).join('\n  ')}`;
  writeFileSync(join(outDir, 'category', `${encodeURIComponent(c)}.html`), page(`${c} | 블로그`, `${c} 카테고리 글 모음 - ${SITE_NAME} 블로그`, `${SITE}/blog/category/${encodeURIComponent(c)}.html`, body));
}

// posts
for (const p of posts) {
  const url = `${SITE}/blog/${p.slug}.html`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    inLanguage: 'ko',
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    mainEntityOfPage: url,
  };
  const body = `<h1>${esc(p.title)}</h1>
  <p class="date">${fmtDate(p.date)}${p.category ? ` · ${esc(p.category)}` : ''}</p>
  <p class="lead">${esc(p.excerpt)}</p>
  ${p.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.ps.map((t) => `<p>${esc(t)}</p>`).join('\n')}`).join('\n')}
  ${CTA}`;
  writeFileSync(join(outDir, `${p.slug}.html`), page(p.title, p.excerpt, url, body, jsonLd, p.keywords || 'MBTI, 연애 유형, 연애 심리, 궁합, 연애 테스트'));
}

// sitemap.xml — 모든 정적 페이지 + 블로그 글/카테고리
const staticPages = ['', 'blog/index.html'];
const urls = [
  ...staticPages.map((s) => ({ loc: `${SITE}/${s}`, pri: s === '' ? '1.0' : '0.8' })),
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}.html`, pri: '0.7' })),
  ...categories.map((c) => ({ loc: `${SITE}/blog/category/${encodeURIComponent(c)}.html`, pri: '0.5' })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.pri}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap);

// llms.txt — LLM 인용/학습용 사이트 요약 (글 추가 시 자동 갱신)
const catOrder = ['MBTI 연애', '유형별 분석', '궁합 가이드'];
const llmsLines = [
  '# 내 연애 유형은? (Love Type 16)',
  '',
  '> MBTI 16가지 성격으로 나의 연애 성향을 분석하는 무료 심리 테스트. 12문항 2지선다로 에너지(E/I), 정보인식(S/N), 판단(T/F), 생활방식(J/P) 4개 축을 측정해 16가지 연애 유형으로 분류하며, 유형별 특징·궁합·연애 조언을 리포트로 제공한다. 토스 미니앱(앱인토스)으로도 서비스되며, AI 심층 분석과 1:1 연애 상담을 지원한다.',
  '',
  '## 주요 페이지',
  '',
  `- 홈(MBTI 연애 테스트): ${SITE}/`,
  `- 블로그: ${SITE}/blog/index.html`,
  `- 사이트맵: ${SITE}/sitemap.xml`,
  '',
  '## 테스트 방식',
  '',
  '- 12개 상황 질문에 2지선다로 답하면 MBTI 4축(E/I, S/N, T/F, J/P) 점수를 집계해 16가지 유형(예: ENFP, INFJ, ISTJ) 중 하나로 분류한다.',
  '- 결과에는 유형명, 연애 강점·약점, 잘 맞는 상대 유형(베스트/굿/보통/도전) 궁합 리포트, 4축 백분율 분석이 포함된다.',
  '',
];
for (const c of catOrder.filter((c) => categories.includes(c)).concat(categories.filter((c) => !catOrder.includes(c)))) {
  const list = posts.filter((p) => p.category === c);
  if (!list.length) continue;
  llmsLines.push(`### ${c}`, '');
  for (const p of list) llmsLines.push(`- ${p.title}: ${SITE}/blog/${p.slug}`);
  llmsLines.push('');
}
llmsLines.push('## 참고', '', '- 테스트 결과는 참고용 성향 분석이며 실제 연애 결과를 보장하지 않는다.', '- 문의: kimfaraim@gmail.com', '');
writeFileSync(join(root, 'public', 'llms.txt'), llmsLines.join('\n'));

console.log(`blog pages generated: ${posts.length + 1 + categories.length} (index + ${categories.length} categories + ${posts.length} posts)`);
