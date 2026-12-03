"""Build Moryn's public PDF resources using the installed Geist fonts.

Use the bundled Python runtime with reportlab and pypdf. Pass a JSON export of
lib/architectures.ts as --architectures. Generated files are public reference
materials, not customer work or pre-agreed legal/commercial terms.
"""
from pathlib import Path
import argparse
import json
from textwrap import wrap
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
    c.setSubject("Technical delivery for project-based consultancies")
    return c


def field(c, name, label, y, height=32, x=M, width=W-2*M, multiline=False, maxlen=1500):
    text(c, label, x, y, width, size=10, font="GeistMedium")
    c.acroForm.textfield(name=name, tooltip=label, x=x, y=y-height-12,
        width=width, height=height, borderWidth=0.7, borderStyle="solid",
        borderColor=RULE, fillColor=SOFT, textColor=INK, forceBorder=True,
        fontName="Helvetica", fontSize=10, maxlen=maxlen,
        fieldFlags="multiline" if multiline else "")
    return y-height-43


def make_brief():
    path = OUT / "delivery-brief.pdf"
    c = new_pdf(path, "Scope a Delivery Brief")
    header(c, "Scope a delivery brief", "Fillable project worksheet")
    text(c, "Use this form to outline the requirement before a scoping conversation. Leave out confidential client records, credentials and personal data.", M, 650)
    col = (W-2*M-18)/2
    field(c, "name", "Your name", 592, x=M, width=col, maxlen=120)
    field(c, "email", "Work email", 592, x=M+col+18, width=col, maxlen=254)
    field(c, "company", "Company and your role", 514, maxlen=220)
    field(c, "problem", "What is happening today, and where does the process break down?", 437, 75, multiline=True)
    field(c, "outcome", "What would a useful result look like?", 310, 75, multiline=True)
    field(c, "users", "Who will use or approve the result?", 184, 48, multiline=True, maxlen=600)
    footer(c, 1, 2)
    c.showPage()
    header(c, "Implementation context", "Delivery brief / continued")
    field(c, "systems", "Which tools, files or systems are involved?", 640, 60, multiline=True)
    field(c, "sources", "What representative sources or sample records are available?", 535, 60, multiline=True)
    field(c, "access", "What access, confidentiality or security requirements apply?", 430, 60, multiline=True)
    field(c, "dates", "Are there target dates, dependencies or review constraints?", 325, 55, multiline=True)
    field(c, "budget", "Indicative budget or commercial constraints (optional)", 225, 30, maxlen=300)
    c.acroForm.checkbox(name="nda_requested", tooltip="Discuss confidentiality before sharing client information", x=M, y=140, size=13, checked=False, buttonStyle="check", borderColor=RULE, fillColor=white, textColor=INK, forceBorder=True)
    text(c, "Discuss confidentiality before sharing client information.", M+23, 142, size=10)
    text(c, "Save a copy and email it to hello@morynnetwork.com. This worksheet is not a quotation or agreement. Scope, fees, dates and ownership are confirmed for the engagement.", M, 111, size=9.5, leading=14, color=MUTED)
    footer(c, 2, 2)
    c.save()
    fields = PdfReader(path).get_fields() or {}
    expected = {"name","email","company","problem","outcome","users","systems","sources","access","dates","budget","nda_requested"}
    assert set(fields) == expected, set(fields)
    return path


def make_standard():
    path = OUT / "partner-delivery-standard.pdf"
    c = new_pdf(path, "Partner Delivery Standard")
    header(c, "Partner delivery standard", "Working arrangements to establish together")
    y = text(c, "A practical framework for consultancy engagements. This describes the decisions to agree before implementation; it is not a signed NDA, legal opinion or service-level agreement.", M, 650) - 25
    for title, body in [
        ("Define the delivery boundary", "Record the business outcome, intended users, deliverables, exclusions, required client inputs and acceptance criteria. Fees, dates, milestones and review rounds follow that agreed scope."),
        ("Protect information and relationships", "Agree confidentiality, authorised access and any subcontracting requirements before sensitive files are shared. Establish client-facing communication and any non-solicitation requirements in the engagement documents."),
        ("Make branding explicit", "Agree the name, domain, presentation and repository conventions for the engagement. Confirm how technical team members are introduced and whether they join end-client meetings."),
        ("Keep decisions visible", "Identify the delivery contact, business reviewer and escalation contacts. Agree review points, response expectations and how decisions are recorded. Assess changes before extending scope, timing or fees."),
    ]:
        y = section(c, title, body, y)
    assert y > 70, y
    footer(c, 1, 2); c.showPage()
    header(c, "Acceptance and handover", "Partner delivery standard / continued")
    y = 650
    for title, body in [
        ("Review the result against the scope", "Use the acceptance criteria agreed for the project. Where data is involved, establish definitions, source mappings, reconciliation and exception handling. AI-derived results need review appropriate to their use."),
        ("Transfer usable implementation assets", "Agree source repositories, editable files, deployment configuration, schema or transformations, operating notes and acceptance evidence. Record IP assignment, third-party licences and any retained components in the contract."),
        ("Name the operating owner", "Confirm who owns hosting, accounts, credentials, refreshes, monitoring and source corrections after handover. Define support, warranty and change arrangements for the engagement rather than assuming ongoing cover."),
        ("Agree publication permission separately", "Client names, logos, materials and results require authorisation before public use. Reference designs on the website use fictional data and are not evidence of a completed client engagement."),
    ]:
        y = section(c, title, body, y)
    text(c, "To begin: send a non-confidential brief to hello@morynnetwork.com.", M, y, size=10.5, font="GeistMedium")
    footer(c, 2, 2); c.save()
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
    parser.add_argument("--architectures",type=Path,required=True)
    args=parser.parse_args()
    paths=[make_brief(),make_standard()]
    paths.extend(make_reference(a) for a in json.loads(args.architectures.read_text()))
    for path in paths:
        r=PdfReader(path)
        print(path.name, len(r.pages), "pages", len(r.get_fields() or {}), "fields")
