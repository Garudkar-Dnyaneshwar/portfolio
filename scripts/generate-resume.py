"""Typeset a selectable, one-page professional resume from the shared profile."""
import json
import sys
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle

profile = json.load(sys.stdin)
destination = Path(sys.argv[1])
destination.parent.mkdir(parents=True, exist_ok=True)
font_dir = Path(__file__).resolve().parent.parent / 'assets' / 'fonts'
pdfmetrics.registerFont(TTFont('Inter', str(font_dir / 'Inter-Regular.ttf')))
pdfmetrics.registerFont(TTFont('Inter-SemiBold', str(font_dir / 'Inter-SemiBold.ttf')))
pdfmetrics.registerFontFamily('Inter', normal='Inter', bold='Inter-SemiBold')
ink = colors.HexColor('#202723')
muted = colors.HexColor('#59615c')
accent = colors.HexColor('#356044')
styles = {
    'name': ParagraphStyle('Name', fontName='Inter-SemiBold', fontSize=25, leading=30, textColor=ink),
    'role': ParagraphStyle('Role', fontName='Inter', fontSize=13, leading=18, textColor=ink),
    'focus': ParagraphStyle('Focus', fontName='Inter', fontSize=10, leading=14, textColor=accent),
    'body': ParagraphStyle('Body', fontName='Inter', fontSize=10, leading=14, textColor=ink),
    'muted': ParagraphStyle('Muted', fontName='Inter', fontSize=9, leading=12.5, textColor=muted),
    'label': ParagraphStyle('Label', fontName='Inter-SemiBold', fontSize=9, leading=13, textColor=accent),
    'job': ParagraphStyle('Job', fontName='Inter-SemiBold', fontSize=10, leading=14, textColor=ink),
    'current': ParagraphStyle('Current', fontName='Inter-SemiBold', fontSize=10, leading=14, textColor=accent),
    'date': ParagraphStyle('Date', fontName='Inter', fontSize=9, leading=14, textColor=muted, alignment=TA_RIGHT),
}

def p(text, style='body'):
    return Paragraph(text, styles[style])

def clean(text):
    return escape(text)

# SimpleDocTemplate's default Frame adds 6pt of padding inside each margin.
# Match its actual text width so nested tables cannot overrun the right edge.
frame_padding = 6
horizontal_margin = 42
width = A4[0] - 2 * (horizontal_margin + frame_padding)
rail = 85
content_width = width - rail

def table(rows, widths):
    result = Table(rows, colWidths=widths, hAlign='LEFT')
    result.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))
    return result

def section(label, content):
    # Each logical section stays together; text remains in natural extraction order.
    return [Spacer(1, 11), table([[p(label, 'label'), content]], [rail, content_width])]

story = [
    p(clean(profile['name']), 'name'), Spacer(1, 5),
    p(clean(profile['role']), 'role'), Spacer(1, 2),
    p(clean(' '.join(profile['focus'])), 'focus'), Spacer(1, 10),
    p(clean(profile['employer'] + ' / ' + profile['location']), 'muted'),
    Spacer(1, 3),
    p('<link href="mailto:' + escape(profile['email'], quote=True) + '">' + clean(profile['email']) + '</link> · '
      + '<link href="' + escape(profile['linkedin'], quote=True) + '">linkedin.com/in/dnyaneshwar-garudkar</link>', 'muted'),
]
story += section('Profile', [p(clean(profile['summary']))])

career = [p(clean(profile['employer']), 'job'),
          p(clean(profile['experience'][-1]['from'] + ' - ' + profile['experience'][0]['to'] + ' · ' + profile['location']), 'muted'), Spacer(1, 9)]
for index, job in enumerate(profile['experience']):
    row = table([[
        p(clean(job['title']), 'current' if index == 0 else 'body'),
        p(clean(job['from'] + ' - ' + job['to']), 'date'),
    ]], [content_width - 145, 145])
    # 9pt dates and 10pt titles share a baseline, not merely a cell top.
    row.setStyle(TableStyle([('TOPPADDING', (1, 0), (1, 0), 1)]))
    career.append(row)
    if index < len(profile['experience']) - 1:
        career.append(Spacer(1, 3))
story += section('Experience', career)

work = []
for index, item in enumerate([
    profile['frontendWork'],
    {'title': profile['appliedAIWork']['resumeTitle'], 'description': profile['appliedAIWork']['resumeDescription']},
]):
    if index:
        work.append(Spacer(1, 7))
    work += [p(clean(item['title']), 'job'), p(clean(item['description']), 'muted')]
story += section('Selected work', work)

skills = []
for group in profile['expertise']:
    if skills:
        skills.append(Spacer(1, 4))
    skills += [p(clean(group['label']), 'job'), p(clean(' · '.join(group['tools'])), 'muted')]
story += section('Expertise', skills)

education = []
for index, entry in enumerate(profile['education']):
    if index:
        education.append(Spacer(1, 6))
    education += [p(clean(entry['subject']), 'job'),
                  p(clean(entry['award']), 'body'),
                  p(clean(entry['institution']), 'muted'),
                  p(clean(entry['period']), 'muted')]
story += section('Education', education)

doc = SimpleDocTemplate(str(destination), pagesize=A4, topMargin=42, bottomMargin=38,
                        leftMargin=horizontal_margin, rightMargin=horizontal_margin, title=profile['name'] + ' | Resume',
                        author=profile['name'], subject='Engineering management, applied AI, professional experience and education')
doc.build(story)
print(destination)
