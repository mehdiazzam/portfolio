"""Build an ATS-friendly CV (DOCX + PDF) into public/.

Usage: python3 cv/build_cv.py
Requires: python-docx, LibreOffice (soffice) for the PDF export.
"""

import subprocess
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

OUT_DIR = Path(__file__).resolve().parents[1] / "public"
DOCX_NAME = "Mehdi_Azzam_CV.docx"
PDF_NAME = "Mehdi_Azzam.pdf"

FONT = "Arial"
TEXT = RGBColor(0x1A, 0x1A, 0x1A)
ACCENT = RGBColor(0x1F, 0x3A, 0x5F)

CONTACT = [
    ("Syria (Open to Remote)", None),
    ("+963 945 279 568", None),
    ("mehdiazzam81@gmail.com", "mailto:mehdiazzam81@gmail.com"),
]
LINKS = [
    ("linkedin.com/in/mehdi-azzam-eng", "https://www.linkedin.com/in/mehdi-azzam-eng/"),
    ("github.com/mehdiazzam", "https://github.com/mehdiazzam"),
    ("mehdiazzam.github.io/portfolio", "https://mehdiazzam.github.io/portfolio/"),
]

SUMMARY = (
    "Frontend Developer with 2+ years of experience building responsive, accessible web "
    "applications with React, TypeScript, and Tailwind CSS. Built the frontend of a role-based, "
    "bilingual (English/Arabic, RTL) B2B supply platform, and delivered client websites, an "
    "e-commerce storefront, and a finance dashboard. Skilled in REST API integration, server-state "
    "management with TanStack Query, real-time features with Socket.IO, and Firebase. Focused on "
    "clean, maintainable code and interfaces that hold up in production."
)

SKILLS = [
    ("Languages", "JavaScript (ES6+), TypeScript, HTML5, CSS3, Python"),
    ("Frameworks & Libraries", "React, Next.js, React Native, React Router, TanStack Router, "
     "Framer Motion, Recharts, Radix UI, Leaflet"),
    ("State & Data", "TanStack Query (React Query), Zustand, Redux, Axios, REST APIs, Socket.IO"),
    ("Styling & UI", "Tailwind CSS, daisyUI, Responsive Design, Web Accessibility, "
     "Internationalization (i18next), RTL Layouts, Dark/Light Theming"),
    ("Backend & Databases", "Node.js, Firebase, PostgreSQL, Authentication"),
    ("Tools", "Git, GitHub, GitLab, Vite, WordPress, Linux, Notion"),
]

EXPERIENCE = [
    {
        "title": "Frontend Developer",
        "org": "PharmaLink (B2B Pharmaceutical Supply Platform)",
        "location": "Remote",
        "dates": "2025 – Present",
        "bullets": [
            "Build the React and TypeScript frontend for a platform where pharmacies order stock "
            "from warehouses, covering ordering, fulfillment, offers, invoicing, and chat.",
            "Designed role-based routing for pharmacy, warehouse, and admin workspaces with "
            "lazy-loaded pages.",
            "Manage server data with TanStack Query and session/UI state with Zustand, keeping "
            "orders, offers, and invoices consistent across views.",
            "Implemented full English/Arabic localization with i18next and a true right-to-left "
            "(RTL) layout.",
            "Integrated Socket.IO for real-time chat and notifications, Leaflet maps for partner "
            "locations, and admin tools for partner verification and user management.",
        ],
    },
    {
        "title": "Intern",
        "org": "ZOVU (Restaurant Operating System)",
        "location": "Remote",
        "dates": "Jan 2025 – Jun 2025",
        "bullets": [
            "Completed a six-month remote internship on ZOVU, one system restaurants use for "
            "point of sale, table reservations, online orders, loyalty, and payments, with no "
            "monthly subscription fee.",
            "Worked on the service flow used on the floor: reservations placed on tables, guest "
            "notes such as allergies and deposits, courses and item modifiers on the POS, and "
            "live capacity by time slot.",
            "Supported the operator tools in the ZOVU hub, where restaurants update the menu, "
            "sign guests up for loyalty by phone number, take tap-to-pay, and close the day "
            "from one dashboard.",
        ],
    },
    {
        "title": "Freelance Frontend Developer",
        "org": "Self-employed",
        "location": "Remote",
        "dates": "Nov 2023 – Present",
        "bullets": [
            "Deliver responsive landing pages and web apps for clients using React, TypeScript, "
            "and Tailwind CSS.",
            "Convert UI/UX designs into mobile-first, component-based interfaces that work "
            "across browsers.",
            "Integrate REST APIs and Firebase for authentication, real-time data, and cloud "
            "storage, while improving performance and accessibility.",
            "Own projects end to end: requirements, development, testing, deployment, and "
            "ongoing maintenance.",
        ],
    },
    {
        "title": "Independent Distributor",
        "org": "QNET (Direct Selling)",
        "location": "Syria",
        "dates": "2021 – 2023",
        "bullets": [
            "Marketed QNET products directly to customers, outside retail stores, across "
            "wellness, personal care, home and living, watches, and jewellery.",
            "Introduced prospects to the catalogue and the distributor opportunity through "
            "presentations and follow-up, then registered people who wanted to buy or sell.",
            "Promoted products with QNET's own product information and marketing material, "
            "including social channels, and always presented the relationship as an independent "
            "distributor.",
            "Kept repeat customers active and explained that commissions come from product "
            "sales, not from sign-ups alone, in line with QNET's selling rules.",
        ],
    },
]

EDUCATION = {
    "degree": "B.Sc. in Information Technology Engineering",
    "school": "Syrian Virtual University (SVU)",
    "dates": "2022 – Present",
}

LANGUAGES = "Arabic (Native), English (Professional Working Proficiency)"


def style_run(run, size=10, bold=False, italic=False, color=TEXT):
    run.font.name = FONT
    run._element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return run


def spacing(paragraph, before=0, after=0, line=1.0):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.line_spacing = line


def add_hyperlink(paragraph, text, url, size=10):
    part = paragraph.part
    r_id = part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), r_id)
    run = OxmlElement("w:r")
    rpr = OxmlElement("w:rPr")
    fonts = OxmlElement("w:rFonts")
    for attr in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        fonts.set(qn(attr), FONT)
    rpr.append(fonts)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(size * 2))
    rpr.append(sz)
    color = OxmlElement("w:color")
    color.set(qn("w:val"), str(TEXT))
    rpr.append(color)
    run.append(rpr)
    t = OxmlElement("w:t")
    t.text = text
    t.set(qn("xml:space"), "preserve")
    run.append(t)
    link.append(run)
    paragraph._p.append(link)


def add_bottom_border(paragraph):
    ppr = paragraph._p.get_or_add_pPr()
    borders = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), "6")
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), str(ACCENT))
    borders.append(bottom)
    ppr.append(borders)


def section_heading(doc, title):
    p = doc.add_paragraph()
    spacing(p, before=5, after=2)
    style_run(p.add_run(title.upper()), size=11, bold=True, color=ACCENT)
    add_bottom_border(p)


def right_tab(paragraph, doc):
    section = doc.sections[0]
    width = section.page_width - section.left_margin - section.right_margin
    paragraph.paragraph_format.tab_stops.add_tab_stop(width, WD_TAB_ALIGNMENT.RIGHT)


def bullet(doc, text):
    p = doc.add_paragraph(style="List Bullet")
    spacing(p, after=1, line=1.02)
    p.paragraph_format.left_indent = Cm(0.55)
    p.paragraph_format.first_line_indent = Cm(-0.4)
    style_run(p.add_run(text))


def contact_line(doc, items):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    spacing(p, after=1)
    for i, (text, url) in enumerate(items):
        if i:
            style_run(p.add_run("  |  "), color=ACCENT)
        if url:
            add_hyperlink(p, text, url)
        else:
            style_run(p.add_run(text))


def build_docx(path):
    doc = Document()

    section = doc.sections[0]
    section.page_width, section.page_height = Cm(21), Cm(29.7)
    section.top_margin = section.bottom_margin = Cm(1.05)
    section.left_margin = section.right_margin = Cm(1.7)

    normal = doc.styles["Normal"]
    normal.font.name = FONT
    normal.font.size = Pt(10)
    normal.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)

    core = doc.core_properties
    core.title = "Mehdi Azzam - Frontend Developer CV"
    core.author = "Mehdi Azzam"
    core.subject = "Frontend Developer Resume"
    core.keywords = "Frontend Developer, React, TypeScript, JavaScript, Tailwind CSS, Next.js"

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    spacing(p, after=0)
    style_run(p.add_run("MEHDI AZZAM"), size=20, bold=True, color=ACCENT)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    spacing(p, after=4)
    style_run(p.add_run("Frontend Developer | React | TypeScript"), size=11.5, bold=True)

    contact_line(doc, CONTACT)
    contact_line(doc, LINKS)

    section_heading(doc, "Professional Summary")
    p = doc.add_paragraph()
    spacing(p, line=1.08)
    style_run(p.add_run(SUMMARY))

    section_heading(doc, "Technical Skills")
    for label, values in SKILLS:
        p = doc.add_paragraph()
        spacing(p, after=1)
        style_run(p.add_run(f"{label}: "), bold=True)
        style_run(p.add_run(values))

    section_heading(doc, "Professional Experience")
    for i, job in enumerate(EXPERIENCE):
        p = doc.add_paragraph()
        right_tab(p, doc)
        spacing(p, before=3 if i else 0)
        style_run(p.add_run(job["title"]), size=10.5, bold=True)
        style_run(p.add_run(f"\t{job['dates']}"), bold=True)
        p = doc.add_paragraph()
        right_tab(p, doc)
        spacing(p, after=1)
        style_run(p.add_run(job["org"]), italic=True)
        style_run(p.add_run(f"\t{job['location']}"), italic=True)
        for b in job["bullets"]:
            bullet(doc, b)

    section_heading(doc, "Education")
    p = doc.add_paragraph()
    right_tab(p, doc)
    spacing(p)
    style_run(p.add_run(EDUCATION["degree"]), size=10.5, bold=True)
    style_run(p.add_run(f" – {EDUCATION['school']}"))
    style_run(p.add_run(f"\t{EDUCATION['dates']}"), bold=True)

    section_heading(doc, "Languages")
    p = doc.add_paragraph()
    spacing(p)
    style_run(p.add_run(LANGUAGES))

    doc.save(path)


def export_pdf(docx_path):
    subprocess.run(
        ["soffice", "--headless", "--convert-to", "pdf", "--outdir", str(OUT_DIR), str(docx_path)],
        check=True,
        capture_output=True,
    )


if __name__ == "__main__":
    docx_path = OUT_DIR / DOCX_NAME
    build_docx(docx_path)
    export_pdf(docx_path)
    generated_pdf = docx_path.with_suffix(".pdf")
    pdf_path = OUT_DIR / PDF_NAME
    if generated_pdf != pdf_path:
        generated_pdf.replace(pdf_path)
    print(f"Wrote {docx_path} and {pdf_path}")
