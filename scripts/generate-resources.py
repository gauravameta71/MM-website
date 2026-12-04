"""Build Moryn's public PDF resources using the installed Geist fonts.

Use the bundled Python runtime with reportlab and pypdf. Use --core-only for the
two core documents; pass --architectures with a JSON export of lib/architectures.ts
to regenerate those documents and the reference scopes. Generated files are public reference
materials, not customer work or pre-agreed legal/commercial terms.
"""
from pathlib import Path
import argparse
import json
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/resources"
OUT.mkdir(parents=True, exist_ok=True)
FONT_DIR = ROOT / "node_modules/geist/dist/fonts/geist-sans"
pdfmetrics.registerFont(TTFont("Geist", str(FONT_DIR / "Geist-Regular.ttf")))
pdfmetrics.registerFont(TTFont("GeistMedium", str(FONT_DIR / "Geist-Medium.ttf")))
W, H = 595.28, 841.89
M = 42
INK, MUTED, RULE, SOFT = map(HexColor, ["#111318", "#56606f", "#cdd3dc", "#f3f5f7"])


def clean(text):
    return str(text).replace("’", "'").replace("‘", "'").replace("–", "-").replace("—", "-").replace("→", ">")


def text(c, value, x, y, width=W - 2*M, size=10.5, leading=16, font="Geist", color=INK):
    c.setFillColor(color)
    c.setFont(font, size)
    for line in simpleSplit(clean(value), font, size, width):
        c.drawString(x, y, line)
        y -= leading
    return y


def header(c, title, label):
    c.setFillColor(INK)
    c.rect(0, H - 174, W, 174, fill=1, stroke=0)
    text(c, "Moryn", M, H-43, size=22, font="GeistMedium", color=white)
    text(c, "Network", M, H-66, size=21, color=white)
    text(c, label.upper(), M, H-100, size=9, color=HexColor("#b7c0cc"))
    title_size = 25 if len(title) < 40 else 23
    text(c, title, M, H-126, size=title_size, leading=25, font="GeistMedium", color=white)


def footer(c, page, total):
    c.setStrokeColor(RULE)
    c.line(M, 54, W-M, 54)
    text(c, "Moryn Network Private Limited", M, 38, size=8, color=MUTED)
    text(c, "hello@morynnetwork.com", M, 25, size=8, color=MUTED)
    c.linkURL("mailto:hello@morynnetwork.com", (M, 21, M+150, 34), relative=0)
    text(c, f"{page} / {total}", W-M-35, 33, width=40, size=9, color=MUTED)


def section(c, title, body, y):
    y = text(c, title, M, y, size=16, leading=20, font="GeistMedium") - 9
    return text(c, body, M, y, size=10.5, leading=16) - 25


def bullets(c, title, items, x, y, width):
    y = text(c, title, x, y, width, size=15, leading=20, font="GeistMedium") - 14
    for item in items:
        c.setFillColor(MUTED)
        c.rect(x, y-1, 3, 3, fill=1, stroke=0)
        y = text(c, item, x+13, y, width-13, size=10.5, leading=16) - 12
    return y


def new_pdf(path, title):
    c = canvas.Canvas(str(path), pagesize=(W,H))
    c.setTitle(title)
    c.setAuthor("Moryn Network Private Limited")
    c.setCreator("Moryn Network")
    c.setSubject("Technical delivery for project-based consultancies")
    return c


# The two core client documents use a quiet editorial layout. Reference scopes
# retain their own generator so a core-document refresh cannot overwrite them.
DOC_M = 54
DOC_WIDTH = W - 2 * DOC_M
DOC_MUTED = HexColor("#666963")
DOC_RULE = HexColor("#d7d7d1")
DOC_ACCENT = HexColor("#9a654e")
pdfmetrics.registerFont(TTFont("GeistMono", str(ROOT / "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")))


def doc_text(c, value, x, y, width=DOC_WIDTH, size=10.5, leading=16, font="Geist", color=INK):
    return text(c, value, x, y, width, size, leading, font, color)


def doc_rule(c, y, x=DOC_M, width=DOC_WIDTH):
    c.setStrokeColor(DOC_RULE)
    c.setLineWidth(0.55)
    c.line(x, y, x + width, y)


def doc_header(c, label):
    # Original, approved artwork; no substitute wordmark or generated logo.
    c.drawImage(str(ROOT / "public/moryn-wordmark.png"), DOC_M - 6, H - 94,
                width=151, height=52, mask="auto", preserveAspectRatio=True)
    c.setFillColor(DOC_MUTED)
    c.setFont("GeistMono", 8)
    c.drawRightString(W - DOC_M, H - 66, label.upper())
    doc_rule(c, H - 112)


def doc_footer(c, page, total):
    doc_rule(c, 63)
    doc_text(c, "Moryn Network Private Limited", DOC_M, 44, size=8, color=DOC_MUTED)
    doc_text(c, "hello@morynnetwork.com", DOC_M, 31, size=8, color=DOC_MUTED)
    c.linkURL("mailto:hello@morynnetwork.com", (DOC_M, 27, DOC_M + 144, 40), relative=0)
    c.setFont("GeistMono", 8)
    c.drawRightString(W - DOC_M, 38, f"{page:02d} / {total:02d}")


def doc_title(c, lines, subtitle, y=694):
    for line in lines:
        doc_text(c, line, DOC_M, y, size=34, leading=38, font="GeistMedium")
        y -= 38
    return doc_text(c, subtitle, DOC_M, y - 8, size=11, leading=17, color=DOC_MUTED)


def doc_kicker(c, number, title, y):
    doc_text(c, number, DOC_M, y, size=9, font="GeistMono", color=DOC_ACCENT)
    doc_text(c, title.upper(), DOC_M + 28, y, size=9, font="GeistMono", color=DOC_MUTED)


def doc_field(c, name, label, y, height=32, x=DOC_M, width=DOC_WIDTH, multiline=False, maxlen=1500):
    label_bottom = doc_text(c, label, x, y, width=width, size=10, leading=14, font="GeistMedium")
    # Single underline, near-white fill, generous writing space. Keep AcroForms live.
    top = label_bottom + 3
    bottom = top - height
    assert bottom > 80, (name, bottom)
    c.acroForm.textfield(name=name, tooltip=label, x=x, y=bottom,
        width=width, height=height, borderWidth=0.6, borderStyle="underlined",
        borderColor=DOC_RULE, fillColor=HexColor("#fafaf8"), textColor=INK,
        forceBorder=True, fontName="Helvetica", fontSize=10, maxlen=maxlen,
        fieldFlags="multiline" if multiline else "")
    return bottom


def make_brief():
    path = OUT / "delivery-brief.pdf"
    c = new_pdf(path, "Delivery Brief | Moryn Network")
    doc_header(c, "Project intake")
    doc_title(c, ["Delivery brief"], "Define the work. Align the outcome.")
    doc_text(c, "Outline the requirement, the people involved and the result you need. Use non-confidential examples; detailed access and confidentiality can be agreed separately.", DOC_M, 628, size=10, leading=15, color=DOC_MUTED)
    doc_kicker(c, "01", "Engagement", 576)
    col = (DOC_WIDTH - 24) / 2
    doc_field(c, "name", "Your name", 551, height=29, width=col, maxlen=120)
    doc_field(c, "email", "Work email", 551, height=29, x=DOC_M + col + 24, width=col, maxlen=254)
    doc_field(c, "company", "Company and your role", 486, height=29, maxlen=220)
    doc_rule(c, 425)
    doc_kicker(c, "02", "Requirement", 403)
    doc_field(c, "problem", "Current process and the problem to resolve", 377, height=63, multiline=True)
    doc_field(c, "outcome", "Required outcome and how you will assess it", 278, height=63, multiline=True)
    doc_field(c, "users", "Users, reviewers and decision-makers", 179, height=45, multiline=True, maxlen=600)
    doc_footer(c, 1, 2)
    c.showPage()
    doc_header(c, "Project intake / continued")
    doc_title(c, ["Implementation context"], "Identify the systems, access and constraints that shape delivery.")
    doc_kicker(c, "03", "Implementation", 610)
    doc_field(c, "systems", "Existing tools, files and systems", 581, height=54, multiline=True)
    doc_field(c, "sources", "Available source data or representative samples", 487, height=54, multiline=True)
    doc_field(c, "access", "Access, security and confidentiality requirements", 393, height=54, multiline=True)
    doc_field(c, "dates", "Target dates, dependencies and review constraints", 299, height=49, multiline=True)
    doc_field(c, "budget", "Indicative budget or commercial constraints (optional)", 210, height=29, maxlen=300)
    c.acroForm.checkbox(name="nda_requested", tooltip="Discuss confidentiality before sharing client information", x=DOC_M, y=137, size=11, checked=False, buttonStyle="check", borderWidth=0.6, borderColor=DOC_RULE, fillColor=white, textColor=INK, forceBorder=True)
    doc_text(c, "Discuss confidentiality before sharing client information.", DOC_M + 20, 140, size=9.5)
    doc_text(c, "Save a copy and email it to hello@morynnetwork.com.", DOC_M, 111, size=10, font="GeistMedium")
    doc_text(c, "The brief informs scoping. Scope, fees, dates and ownership are confirmed in the engagement agreement.", DOC_M, 91, size=8.5, leading=12, color=DOC_MUTED)
    doc_footer(c, 2, 2)
    c.save()
    fields = PdfReader(path).get_fields() or {}
    expected = {"name","email","company","problem","outcome","users","systems","sources","access","dates","budget","nda_requested"}
    assert set(fields) == expected, set(fields)
    return path


def standard_row(c, number, title, body, y):
    doc_text(c, f"{number:02d}", DOC_M, y, size=9, font="GeistMono", color=DOC_ACCENT)
    doc_text(c, title, DOC_M + 32, y, width=DOC_WIDTH - 32, size=14, leading=18, font="GeistMedium")
    bottom = doc_text(c, body, DOC_M + 32, y - 26, width=DOC_WIDTH - 32, size=10.5, leading=16)
    assert bottom >= y - 96, (title, bottom, y)
    return bottom


def make_standard():
    path = OUT / "partner-delivery-standard.pdf"
    c = new_pdf(path, "Partner Delivery Standard | Moryn Network")
    doc_header(c, "Delivery framework")
    doc_title(c, ["Partner delivery", "standard"], "A consistent framework for direct and white-label technical delivery.")
    doc_text(c, "Delivery begins with a shared understanding of the work, the responsibilities and the standard for acceptance. These are the operating decisions established for each engagement.", DOC_M, 582, size=10.5, leading=16, color=DOC_MUTED)
    doc_rule(c, 529)
    rows = [
        (1, "Scope and accountability", "Define the business outcome, intended users, deliverables, exclusions and acceptance criteria. Confirm the delivery contact, client inputs, milestones, fees and dates against that scope."),
        (2, "Confidentiality and access", "Agree confidentiality and authorised access before sensitive material is shared. Record security requirements, subcontracting permissions and any restrictions on client-facing communication."),
        (3, "Branding and client communication", "For white-label work, establish branding, domain and repository conventions. Agree how delivery team members are introduced, who attends client meetings and who owns the client relationship."),
        (4, "Reviews and change control", "Set review points, decision owners and escalation contacts. Record decisions and assess the effect of requested changes on scope, timing and fees before extending the commitment."),
    ]
    for index, row in enumerate(rows):
        y = 501 - index * 106
        standard_row(c, *row, y)
        if index < 3: doc_rule(c, y - 82)
    doc_footer(c, 1, 2)
    c.showPage()
    doc_header(c, "Delivery framework / continued")
    doc_title(c, ["Acceptance &", "handover"], "A reviewed deliverable, with the assets and responsibilities to operate it.")
    doc_rule(c, 567)
    rows = [
        (5, "Validation and acceptance", "Review the deliverable against the agreed criteria. For reporting, establish definitions, source mappings, reconciliation and exception handling. AI-assisted outputs receive review appropriate to their use."),
        (6, "Implementation assets and ownership", "Identify the source files, repositories, deployment configuration, operating notes and acceptance evidence to transfer. Confirm IP assignment, third-party licences and retained components in the agreement."),
        (7, "Operating responsibilities", "Name the owners of hosting, accounts, credentials, refreshes, monitoring and source corrections. Define the scope and duration of support, warranty and further changes for the engagement."),
        (8, "Publication and references", "Client names, logos, materials and results remain private unless publication is authorised. Illustrative website examples use fictional data and are separate from approved client references."),
    ]
    for index, row in enumerate(rows):
        y = 539 - index * 106
        standard_row(c, *row, y)
        if index < 3: doc_rule(c, y - 82)
    doc_text(c, "Discuss a requirement", DOC_M, 110, size=10, font="GeistMedium")
    doc_text(c, "hello@morynnetwork.com", DOC_M + 144, 110, size=10, color=DOC_MUTED)
    c.linkURL("mailto:hello@morynnetwork.com", (DOC_M + 144, 106, W - DOC_M, 120), relative=0)
    doc_text(c, "This framework supports scoping. Project-specific terms are confirmed in the engagement agreement.", DOC_M, 89, size=8.5, leading=12, color=DOC_MUTED)
    doc_footer(c, 2, 2)
    c.save()
    return path


def make_reference(a):
    path = OUT / Path(a["pdf"]).name
    c = new_pdf(path, a["title"])
    header(c, a["title"], "Reference delivery scope")
    y = text(c, a["subtitle"], M, 650, size=12, leading=18) - 20
    y = section(c, "Consultancy use case", a["useCase"], y)
    y = text(c, "Illustrative technology choices", M, y, size=15, leading=20, font="GeistMedium") - 10
    y = text(c, "; ".join(a["stack"]), M, y) - 26
    y = text(c, "Proposed data flow", M, y, size=15, leading=20, font="GeistMedium") - 15
    col=(W-2*M-24)/4
    for i,node in enumerate(a["flow"]):
        x=M+i*(col+8)
        c.setFillColor(SOFT); c.setStrokeColor(RULE); c.rect(x,y-142,col,142,fill=1,stroke=1)
        text(c, node["title"], x+10, y-24, col-20, size=13, font="GeistMedium")
        text(c, node["detail"], x+10,y-49,col-20,size=9,leading=13)
    y -= 175
    y = text(c, "Logical data model", M, y, size=15, leading=20, font="GeistMedium") - 10
    y = text(c, a["model"], M, y, size=10, leading=16) - 20
    text(c, "Reference design only. The interactive demo uses fictional data and does not connect to production systems. Technology and controls are selected and validated for the actual project.", M, y, size=9.5, leading=14, color=MUTED)
    footer(c, 1, 2); c.showPage()
    header(c, "Controls and handover", "Reference delivery scope / continued")
    col=(W-2*M-30)/2
    y1=bullets(c,"Access and failure controls",a["controls"],M,650,col)
    y2=bullets(c,"Acceptance checks",a["acceptance"],M+col+30,650,col)
    y=min(y1,y2)-28
    y=bullets(c,"Handover artifacts",a["handover"],M,y,W-2*M)-20
    y=section(c,"Delivery sequence",a["sequence"],y)
    text(c, "This is a scoping reference, not a fixed-price offer or a statement of completed client work. Deliverables, security, fees, timing, dependencies and ownership are agreed in writing for the engagement.",M,y,size=9.5,leading=14,color=MUTED)
    footer(c,2,2);c.save()
    return path


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--architectures",type=Path)
    parser.add_argument("--core-only", action="store_true", help="Regenerate only the delivery brief and partner standard")
    args=parser.parse_args()
    if not args.core_only and args.architectures is None:
        parser.error("--architectures is required unless --core-only is set")
    paths=[make_brief(),make_standard()]
    if not args.core_only:
        paths.extend(make_reference(a) for a in json.loads(args.architectures.read_text()))
    for path in paths:
        r=PdfReader(path)
        print(path.name, len(r.pages), "pages", len(r.get_fields() or {}), "fields")
