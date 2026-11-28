#!/usr/bin/env python3
"""Import the supplied bilingual SEO Markdown collections into site content JSON."""

from __future__ import annotations

import argparse
import json
import re
import unicodedata
from pathlib import Path


FILES = [
    ("TechParadice_B2B_SEO_Blogs_11-20_EN_AR.md", "b2b-seo", "B2B Marketing", r"^## Article (\d+)\s*[—–-].*$"),
    ("TechParadice_B2B_SEO_Blogs_21-31_EN_AR.md", "b2b-seo", "B2B Marketing", r"^# Article (\d+)\s*[—–-].*$"),
    ("TechParadice_Software_Development_SEO_Batch_01_EN_AR.md", "software-development", "Software Development", r"^# Article (\d+)\s*[—–-].*$"),
    ("TechParadice_Software_Development_SEO_Batch_02_EN_AR.md", "software-development", "Software Development", r"^# Article (\d+)\s*[—–-].*$"),
    ("TechParadice_Software_Development_SEO_Batch_03_EN_AR.md", "software-development", "Software Development", r"^## (\d+)\. .*$"),
]

AR_RE = re.compile(r"[\u0600-\u06ff]")
SECTION_RE = re.compile(
    r"(?m)^#{2,3}\s+(?:English(?: article)?|المقال العربي|المقال باللغة العربية|العربية)\s*$"
)
INLINE_META_RE = re.compile(r"^\s*(?:[-*]\s*)?\*\*([^*]+):\*\*\s*(.*?)\s*$")
META_LABELS = {
    "seoTitle": {"seo title", "english seo title", "source seo metadata — english"},
    "metaDescription": {"meta description", "english meta description"},
    "primaryKeyword": {"primary keyword", "primary keyword (en)"},
    "secondaryKeywords": {"related keywords", "related keywords (en)", "secondary keywords"},
    "slug": {"slug", "suggested slug", "suggested url slug", "suggested url"},
    "arSeoTitle": {"arabic seo title", "عنوان seo"},
    "arMetaDescription": {"arabic meta description", "الوصف التعريفي"},
    "arPrimaryKeyword": {"arabic primary keyword", "primary keyword (ar)", "الكلمة المفتاحية الرئيسية", "الكلمة المفتاحية"},
    "arSecondaryKeywords": {"arabic related keywords", "related keywords (ar)", "الكلمات المفتاحية ذات الصلة", "الكلمات ذات الصلة", "كلمات مرتبطة"},
}


def clean_value(value: str) -> str:
    return re.sub(r"[`*_]", "", value).strip().strip("\"")


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", value).strip("-")[:110].strip("-")


def split_articles(text: str, header_pattern: str) -> list[tuple[str, str]]:
    matches = list(re.finditer(header_pattern, text, re.M))
    return [
        (match.group(1), text[match.start() : matches[index + 1].start() if index + 1 < len(matches) else len(text)])
        for index, match in enumerate(matches)
    ]


def section_ranges(block: str) -> tuple[str, str]:
    matches = list(SECTION_RE.finditer(block))
    if len(matches) < 2:
        raise ValueError("Article does not have English and Arabic section headings")
    return (
        block[matches[0].end() : matches[1].start()],
        block[matches[1].end() :],
    )


def metadata(block: str) -> dict[str, str | list[str]]:
    result: dict[str, str | list[str]] = {}
    for line in block.splitlines():
        match = INLINE_META_RE.match(line)
        if not match:
            continue
        label = match.group(1).strip().lower()
        value = clean_value(match.group(2))
        for key, aliases in META_LABELS.items():
            if label in aliases:
                if key in {"secondaryKeywords", "arSecondaryKeywords"}:
                    result[key] = [part.strip() for part in re.split(r"[;,؛]", value) if part.strip()]
                else:
                    result[key] = value
                break
    return result


def frontmatter_free(section: str) -> str:
    lines = section.replace("\r", "").strip().splitlines()
    while lines:
        line = lines[0].strip()
        match = INLINE_META_RE.match(line)
        if match or line in {"---", "***"}:
            lines.pop(0)
            continue
        break
    value = "\n".join(lines).strip()
    value = re.sub(
        r"(?im)^\s*(?:[-*]\s*)?\*\*(?:seo title|meta description|primary keyword(?: \((?:en|ar)\))?|related keywords(?: \((?:en|ar)\))?|arabic title|arabic primary keyword|arabic related keywords|search intent|content cluster|priority|target audience|suggested url(?: slug)?|slug|عنوان seo|الوصف التعريفي|الكلمة المفتاحية(?: الرئيسية)?|الكلمات المفتاحية ذات الصلة|كلمات مرتبطة|الرابط المقترح|الرابط):\*\*.*$",
        "",
        value,
    )
    value = re.sub(r"(?im)^\s*\*\*(?:suggested image|alt text|suggested alt text):\*\*.*$", "", value)
    # The source bundles include publishing prompts and image briefs after some
    # articles. Those are editorial instructions, not article copy.
    value = re.split(
        r"(?im)^#{1,3}\s+(?:suggested internal links|internal linking recommendations|image brief|codex implementation (?:brief|prompt|instructions)|technical seo publishing checklist|cross-article seo and publishing notes|article inventory|validation checklist)\b.*$",
        value,
        maxsplit=1,
    )[0].strip()
    return value


def first_heading(markdown: str) -> str:
    for line in markdown.splitlines():
        match = re.match(r"^#{1,6}\s+(.+?)\s*#*\s*$", line.strip())
        if match:
            return match.group(1).strip()
    return ""


def article_heading(block: str) -> str:
    match = re.match(r"(?m)^# Article\s+\d+\s*[—–-]\s*(.+?)\s*$", block)
    if match:
        title = match.group(1).strip()
        # In the B2B 11–20 batch the article heading is a category label;
        # the actual title is the first H1 in its language section.
        if "(" not in title:
            return title
    match = re.match(r"(?m)^##\s+\d+\.\s+(.+?)\s*$", block)
    return match.group(1).strip() if match else ""


def normalize_body_headings(markdown: str, title: str) -> str:
    # Some collections place the article title outside its English/Arabic
    # section and consequently start body headings at H3. Promote that set by
    # one level so the rendered page moves from its H1 to article H2s.
    if first_heading(markdown) == title:
        return markdown
    return re.sub(r"(?m)^(#{3,6})\s+", lambda m: m.group(1)[:-1] + " ", markdown)


def first_sentence(markdown: str) -> str:
    text = re.sub(r"(?m)^#{1,6}\s+.*$", "", markdown)
    text = re.sub(r"(?m)^\s*[-*+]\s+", "", text)
    text = re.sub(r"[`*_>|]", "", text)
    paragraphs = [re.sub(r"\s+", " ", part).strip() for part in re.split(r"\n\s*\n", text) if part.strip()]
    candidates = [p for p in paragraphs if not p.startswith("[") and not p.startswith("**") and not p.startswith("|")]
    return candidates[0] if candidates else ""


def description(title: str, supplied: str | None, markdown: str) -> str:
    value = supplied or first_sentence(markdown)
    if not value:
        value = title
    value = re.sub(r"\s+", " ", value).strip()
    if len(value) > 157:
        value = value[:157].rsplit(" ", 1)[0].rstrip(" .,:;—-")
    return value


def category_for(prefix: str, block: str) -> str:
    low = block.lower()
    if prefix == "b2b-seo":
        if any(x in low for x in ("google ads", "paid advertising", "ppc", "linkedin ads")):
            return "B2B Paid Advertising"
        if any(x in low for x in ("content marketing", "blog article", "case stud")):
            return "B2B Content Marketing"
        if any(x in low for x in ("website", "conversion", "trust online")):
            return "B2B Website Marketing"
        return "B2B Marketing"
    return "Software Development"


def services_for(block: str) -> list[str]:
    low = block.lower()
    services = ["services"]
    if any(x in low for x in ("seo", "search engine", "organic search", "keyword")):
        services.append("seo")
    if any(x in low for x in ("website", "web app", "web development", "ux design", "user experience")):
        services.append("web-development")
    if any(x in low for x in ("content", "blog", "case stud")):
        services.append("content-creation")
    if any(x in low for x in ("google ads", "paid advertising", "linkedin ads", "ppc")):
        services.append("paid-advertising")
    if len(services) == 1:
        services.append("web-development")
    return list(dict.fromkeys(services))


def make_records(path: Path, prefix: str, base_category: str, pattern: str) -> list[dict]:
    text = path.read_text(encoding="utf-8")
    records = []
    for number, block in split_articles(text, pattern):
        en_section, ar_section = section_ranges(block)
        en = frontmatter_free(en_section)
        ar = frontmatter_free(ar_section)
        en_meta = metadata(block)
        title = article_heading(block) or first_heading(en)
        title_ar = first_heading(ar)
        if prefix == "b2b-seo" and "21-31" in path.name:
            title_ar = {
                "21": "كيفية تحسين معدلات التحويل في موقع B2B دون زيادة الإنفاق الإعلاني",
                "22": "مواءمة التسويق والمبيعات: تسليم أفضل للعملاء المحتملين في فرق B2B",
                "23": "كيف تساعد أتمتة CRM شركات B2B على متابعة العملاء المحتملين بسرعة؟",
                "24": "التسويق عبر LinkedIn للمصنّعين: دليل عملي للشركات",
                "25": "ماذا تنشر الشركات الصناعية على LinkedIn؟",
                "26": "التسويق الرقمي للمصدّرين: الوصول إلى المشترين الدوليين في B2B",
                "27": "كيف تسوّق المنتجات الصناعية في الإمارات ودول الخليج؟",
                "28": "مؤشرات أداء التسويق B2B: ما الذي ينبغي للمصنّعين قياسه؟",
                "29": "كيف تقيس عائد الاستثمار في SEO وتسويق المحتوى B2B؟",
                "30": "لماذا يبحث مشترو B2B عن الموردين عبر الإنترنت قبل التواصل مع المبيعات؟",
                "31": "بناء الثقة عبر الإنترنت: ما الذي يتوقعه مشترو B2B من موقع المورد؟",
            }[number]
        if not title or not title_ar:
            raise ValueError(f"Missing bilingual title in {path.name}, article {number}")
        en = normalize_body_headings(en, title)
        ar = normalize_body_headings(ar, title_ar)
        slug = str(en_meta.get("slug") or slugify(title))
        slug = slug.removeprefix("/").split("/")[-1]
        if "11-20" in path.name:
            translation_id = f"b2b-seo-11-{int(number):02d}"
        elif "21-31" in path.name:
            translation_id = f"b2b-seo-21-{int(number):02d}"
        else:
            batch = re.search(r"Batch_(\d+)", path.name)
            translation_id = f"software-development-{batch.group(1)}-{int(number):02d}" if batch else f"{prefix}-{int(number):02d}"
        category = category_for(prefix, block) if prefix == "b2b-seo" else base_category
        services = services_for(block)
        en_seo_title = str(en_meta.get("seoTitle") or title)
        en_description = description(title, en_meta.get("metaDescription"), en)
        en_primary = str(en_meta.get("primaryKeyword") or title)
        en_secondary = en_meta.get("secondaryKeywords", [])

        ar_seo_title = str(en_meta.get("arSeoTitle") or title_ar)
        ar_description = description(title_ar, en_meta.get("arMetaDescription"), ar)
        ar_primary = str(en_meta.get("arPrimaryKeyword") or title_ar)
        ar_secondary = en_meta.get("arSecondaryKeywords", [])
        if not ar_secondary:
            ar_secondary = [f"{ar_primary} للشركات", f"أفضل ممارسات {ar_primary}"]

        common = {"translationId": translation_id, "slug": slug, "category": category, "services": services, "status": "published", "publishedAt": None, "updatedAt": None}
        records.extend([
            {**common, "locale": "en", "title": title, "seoTitle": en_seo_title, "metaDescription": en_description, "primaryKeyword": en_primary, "secondaryKeywords": en_secondary, "markdown": en, "canonicalPath": f"/blog/{slug}"},
            {**common, "locale": "ar", "title": title_ar, "seoTitle": ar_seo_title, "metaDescription": ar_description, "primaryKeyword": ar_primary, "secondaryKeywords": ar_secondary, "markdown": ar, "canonicalPath": f"/ar/blog/{slug}"},
        ])
    return records


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source-dir", type=Path, default=Path(r"D:\techparadice\seo\blogs"))
    parser.add_argument("--output", type=Path, default=Path("src/content/b2b-seo-articles.json"))
    args = parser.parse_args()

    existing = json.loads(args.output.read_text(encoding="utf-8"))
    imported = []
    for filename, prefix, category, pattern in FILES:
        imported.extend(make_records(args.source_dir / filename, prefix, category, pattern))

    replace_ids = {item["translationId"] for item in imported}
    combined = [item for item in existing if item.get("translationId") not in replace_ids]
    combined.extend(imported)
    ids = [item["translationId"] for item in imported]
    for translation_id in set(ids):
        pair = [item for item in imported if item["translationId"] == translation_id]
        if {item["locale"] for item in pair} != {"en", "ar"}:
            raise ValueError(f"Incomplete translation pair: {translation_id}")
    slugs = [(item["locale"], item["slug"]) for item in combined]
    if len(slugs) != len(set(slugs)):
        raise ValueError("Duplicate locale/slug pairs in combined dataset")
    args.output.write_text(json.dumps(combined, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Imported {len(imported) // 2} bilingual topics ({len(imported)} locale records); total dataset {len(combined)} locale records")


if __name__ == "__main__":
    main()
