import accessibleCover from '../assets/editions/accessible.jpg';
import classicCover from '../assets/editions/classic.jpg';
import fixedLayoutCover from '../assets/editions/fixed-layout.jpg';
import reflowableCover from '../assets/editions/reflowable.jpg';

export const NAV_LINKS = [
  { id: 'workbench', label: 'Workbench' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'engine', label: 'Engine' },
  { id: 'editions', label: 'Editions' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'faq', label: 'FAQ' },
];

export const TRUST_PILLARS = [
  { id: 'local', label: '100% Local Processing' },
  { id: 'uploads', label: 'Zero Cloud Uploads' },
  { id: 'editions', label: '4 EPUB Output Editions' },
  { id: 'epubcheck', label: 'EPUBCheck 5.3.0 Ready' },
];

export const SIMULATOR_TABS = [
  {
    id: 'reflowable',
    label: 'Reflowable',
    spec: 'EPUB 3.0',
    status: 'PASS · Adaptive layout',
    summary: 'Dynamic text reflow across phone, tablet, and e-ink screens.',
  },
  {
    id: 'fixed',
    label: 'Fixed Layout',
    spec: 'EPUB 3.0 FXL',
    status: 'PASS · Locked geometry',
    summary: 'Exact spread placement for illustrated books and portfolios.',
  },
  {
    id: 'accessible',
    label: 'Accessible',
    spec: 'EPUB 3.0 + ARIA',
    status: 'PASS · Semantic tree',
    summary: 'Structured headings, reading landmarks, and screen-reader order.',
  },
  {
    id: 'epub2',
    label: 'EPUB 2',
    spec: 'EPUB 2.0.1',
    status: 'PASS · Legacy NCX',
    summary: 'Classic OPF + NCX packaging for older dedicated e-readers.',
  },
];

export const ACCESSIBLE_NODES = [
  {
    level: 'H1',
    tag: 'Chapter Title',
    element: '<h1 epub:type="title">',
    role: 'doc-chapter · epub:type="bodymatter"',
    announcement: 'Screen reader: "Heading level 1, The art of the next page."',
    detail: 'Root chapter heading bound to spine navigation and logical reading order.',
  },
  {
    level: 'H2',
    tag: 'Section Heading',
    element: '<h2 id="sec-01">',
    role: 'Nested semantic landmark',
    announcement: 'Screen reader: "Heading level 2, Adaptive typography."',
    detail: 'Maintains unbroken H1 → H2 heading hierarchy without skipped levels.',
  },
  {
    level: 'FIG',
    tag: 'Figure & Alt Text',
    element: '<figure role="group">',
    role: 'alt + aria-describedby',
    announcement: 'Screen reader: "Graphic, Diagram of multi-column reading flow."',
    detail: 'Pairs extracted figures with descriptive alt text for non-visual readers.',
  },
  {
    level: 'NAV',
    tag: 'TOC Landmark',
    element: '<nav epub:type="toc">',
    role: 'role="doc-toc" · WCAG landmark',
    announcement: 'Screen reader: "Table of contents navigation landmark, 4 chapters."',
    detail: 'Allows instant jump navigation across chapters on Braille and voice readers.',
  },
];

export const EPUB2_TREE = [
  {
    path: 'mimetype',
    badge: 'STORED',
    note: 'Uncompressed 20-byte header placed at offset 0 of the ZIP container.',
    lines: [
      'application/epub+zip',
      '# Compression: ZIP_STORED (no extra field)',
    ],
  },
  {
    path: 'META-INF/container.xml',
    badge: 'XML 1.0',
    note: 'Root container pointer directing legacy readers to content.opf.',
    lines: [
      '<container version="1.0" xmlns="urn:oasis:names:...">',
      '  <rootfile full-path="OEBPS/content.opf"',
      '    media-type="application/oebps-package+xml"/>',
      '</container>',
    ],
  },
  {
    path: 'OEBPS/content.opf',
    badge: 'OPF 2.0',
    note: 'Dublin Core metadata, manifest inventory, and linear reading spine.',
    lines: [
      '<package version="2.0" unique-identifier="bookid">',
      '  <metadata><dc:title>Gentize Sample</dc:title></metadata>',
      '  <spine toc="ncx"><itemref idref="ch01"/></spine>',
      '</package>',
    ],
  },
  {
    path: 'OEBPS/toc.ncx',
    badge: 'NCX',
    note: 'Legacy hierarchical navigation map required by EPUB 2 reading systems.',
    lines: [
      '<navMap>',
      '  <navPoint id="nav-1" playOrder="1"><navLabel><text>Chapter 01</text></navLabel>',
      '    <content src="chapter-01.xhtml"/></navPoint>',
      '</navMap>',
    ],
  },
  {
    path: 'OEBPS/chapter-01.xhtml',
    badge: 'XHTML 1.1',
    note: 'Strict XHTML 1.1 chapter document validated for older e-ink hardware.',
    lines: [
      '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "...">',
      '<html xmlns="http://www.w3.org/1999/xhtml">',
      '  <body><h1>Chapter 01</h1><p>Clean legacy-ready prose.</p></body>',
      '</html>',
    ],
  },
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Validate signature',
    shortDesc: 'Inspect magic bytes, format integrity, and local file permissions.',
    input: 'PDF / DOCX',
    output: 'Verified Stream',
    detail:
      'Every manuscript is inspected locally before parsing begins—verifying file headers, page count, and embedded resource integrity without touching any network.',
    checks: ['Magic-byte header verification', 'Encrypted/corrupt stream guard', 'Zero telemetry or upload'],
  },
  {
    step: '02',
    title: 'Extract AST & assets',
    shortDesc: 'Separate headings, paragraphs, reading columns, and vector/raster media.',
    input: 'Raw Document',
    output: 'Unified AST',
    detail:
      'PyMuPDF and OOXML parsers build a clean Abstract Syntax Tree—resolving multi-column layouts, footnotes, and high-resolution figures into deterministic blocks.',
    checks: ['Multi-column bounding-box sort', 'Heading level inference', 'Embedded image deduplication'],
  },
  {
    step: '03',
    title: 'Configure metadata & cover',
    shortDesc: 'Attach title, author, language, ISBN identifier, and cover artwork.',
    input: 'Unified AST',
    output: 'Book Manifest',
    detail:
      'Define Dublin Core metadata, language tags, publication identifiers, and cover dimensions so every store and reader catalogs the book accurately.',
    checks: ['Dublin Core metadata schema', 'Cover aspect & DPI check', 'Spine reading direction'],
  },
  {
    step: '04',
    title: 'Edition factory build',
    shortDesc: 'Compile into Reflowable, Fixed Layout, Accessible, or Classic EPUB 2.',
    input: 'Book Manifest',
    output: 'XHTML + OPF',
    detail:
      'Dedicated generators tailor CSS, viewport rules, ARIA landmarks, or NCX tables depending on the target edition—ensuring clean output without bloat.',
    checks: ['Edition-specific CSS template', 'Nav.xhtml / toc.ncx synthesis', 'Clean semantic markup'],
  },
  {
    step: '05',
    title: 'Package & EPUBCheck audit',
    shortDesc: 'Assemble the ZIP archive and verify compliance against EPUB standards.',
    input: 'XHTML + OPF',
    output: 'Shelf-Ready .epub',
    detail:
      'Packages mimetype as the first uncompressed entry, validates internal href links, and runs EPUBCheck 5.3.0 rules for immediate store or device readiness.',
    checks: ['ZIP_STORED mimetype first', 'Internal link integrity pass', 'EPUBCheck 5.3.0 rule check'],
  },
];

export const WORKFLOW_STATS = [
  { value: 4, suffix: '', label: 'Purpose-built EPUB editions' },
  { value: 5, suffix: '', label: 'Deterministic pipeline stages' },
  { value: 0, suffix: '', label: 'Document uploads by design' },
];

export const EDITIONS = [
  {
    id: 'reflowable',
    num: '01',
    format: 'EPUB 3',
    title: 'Reflowable',
    image: reflowableCover,
    recommended: true,
    summary: 'Adaptive typography and fluid margins engineered for text-led publications.',
    bestFor: 'Novels, essays, documentation, and technical guides',
    devices: ['Phones', 'E-readers', 'Tablets'],
    highlights: ['Reader font & margin scaling', 'Responsive chapter breaks', 'Clean nav.xhtml TOC'],
  },
  {
    id: 'fixed',
    num: '02',
    format: 'EPUB 3',
    title: 'Fixed Layout',
    image: fixedLayoutCover,
    recommended: false,
    summary: 'Pixel-accurate viewport spreads that preserve illustrations and graphic balance.',
    bestFor: 'Art books, magazines, children’s titles, and brochures',
    devices: ['Tablets', 'Desktop', 'Large Readers'],
    highlights: ['Pre-paginated spread geometry', 'Locked typography placement', 'High-DPI asset preservation'],
  },
  {
    id: 'accessible',
    num: '03',
    format: 'EPUB 3',
    title: 'Accessible',
    image: accessibleCover,
    recommended: false,
    summary: 'Semantic structure and ARIA landmarks built for inclusive reading systems.',
    bestFor: 'Academic texts, textbooks, and compliance-focused publishing',
    devices: ['Screen readers', 'Braille displays', 'Accessible apps'],
    highlights: ['Strict H1–H6 hierarchy', 'epub:type & ARIA landmarks', 'Logical reading-order tags'],
  },
  {
    id: 'classic',
    num: '04',
    format: 'EPUB 2',
    title: 'Classic EPUB 2',
    image: classicCover,
    recommended: false,
    summary: 'Legacy-compatible packaging crafted for older hardware and institutional archives.',
    bestFor: 'Older e-ink hardware, institutional catalogs, and broad compatibility',
    devices: ['Legacy e-readers', 'Desktop', 'Archival viewers'],
    highlights: ['XHTML 1.1 strict markup', 'Hierarchical toc.ncx map', 'Universal OPF 2.0 manifest'],
  },
];

export const COMPATIBILITY_MATRIX = [
  {
    source: 'Editable PDF',
    cells: ['Supported', 'Supported', 'Review structure', 'Supported'],
  },
  {
    source: 'Scanned PDF',
    cells: ['OCR required', 'Image-based', 'OCR + review', 'OCR required'],
  },
  {
    source: 'Word (.docx)',
    cells: ['Supported', 'Supported', 'Review structure', 'Supported'],
  },
];

export const FAQS = [
  {
    q: 'Does this landing page convert documents directly?',
    a: 'No. This site is a standalone interactive product showcase for Gentize EPUB Studio. The workbench simulator lets you preview how the four output editions behave without uploading or processing real files.',
  },
  {
    q: 'What is the difference between Reflowable and Fixed Layout EPUB?',
    a: 'Reflowable EPUB dynamically adapts text size, line wrapping, and margins to fit any phone, tablet, or e-reader. Fixed Layout locks exact page coordinates and visual spreads, making it ideal for design-heavy or illustrated publications.',
  },
  {
    q: 'Can scanned PDF files be converted into reflowable text?',
    a: 'Scanned pages are raster images and require an OCR step to extract selectable text for Reflowable or Accessible editions. Image-based Fixed Layout can preserve their visual pages directly, depending on the converter configuration.',
  },
  {
    q: 'Does Accessible EPUB automatically guarantee WCAG 2.1 AA compliance?',
    a: 'Semantic headings, reading order, and ARIA landmarks strongly support accessible reading, but full WCAG or EPUB Accessibility conformance still requires author-supplied image descriptions and content-level review.',
  },
  {
    q: 'Does Gentize upload my manuscripts to a cloud server?',
    a: 'Never. Gentize is architected as a 100% offline-first studio for Windows Desktop and Native Android—keeping your source PDFs, Word documents, and generated EPUB packages strictly on your own device.',
  },
];
