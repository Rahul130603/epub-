import React, { useRef, useState } from 'react';
import fixedComicPanel from '../assets/editions/fixed-comic-panel.jpg';
import {
  ACCESSIBLE_NODES,
  EPUB2_TREE,
  SIMULATOR_TABS,
} from '../data/landingData.js';
import { CheckIcon } from '../components/Icons.jsx';

const READER_THEMES = [
  { id: 'paper', label: 'Paper' },
  { id: 'sepia', label: 'Sepia' },
  { id: 'night', label: 'Night' },
];

const REFLOW_WIDTHS = [
  { id: 'tablet', label: 'Full' },
  { id: 'phone', label: 'Mobile' },
];

export default function WorkbenchSimulator() {
  const [activeTab, setActiveTab] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const [readerTheme, setReaderTheme] = useState('paper');
  const [reflowWidth, setReflowWidth] = useState('tablet');
  const [showGrid, setShowGrid] = useState(true);
  const [selectedAccessIdx, setSelectedAccessIdx] = useState(0);
  const [selectedTreeIdx, setSelectedTreeIdx] = useState(2);

  const tabRefs = useRef([]);
  const currentTab = SIMULATOR_TABS[activeTab];
  const currentAccess = ACCESSIBLE_NODES[selectedAccessIdx];
  const currentFile = EPUB2_TREE[selectedTreeIdx];

  function handleTabKeyDown(e) {
    let next = activeTab;
    if (e.key === 'ArrowRight') next = (activeTab + 1) % SIMULATOR_TABS.length;
    else if (e.key === 'ArrowLeft')
      next = (activeTab + SIMULATOR_TABS.length - 1) % SIMULATOR_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SIMULATOR_TABS.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="workbench" aria-label="Interactive EPUB format workbench">
      <div className="work-topbar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="work-title mono">GENTIZE / FORMAT WORKBENCH</span>
        <span className="work-badge mono">
          <span className="work-badge-dot" aria-hidden="true" />
          OFFLINE DEMO
        </span>
      </div>

      <div className="work-body">
        <div className="work-meta mono">
          <span>OUTPUT EDITION PREVIEW</span>
          <span>{currentTab.spec}</span>
        </div>

        <div
          className="work-tabs"
          role="tablist"
          aria-label="EPUB output edition"
          onKeyDown={handleTabKeyDown}
        >
          <span
            className="work-tab-indicator"
            aria-hidden="true"
            style={{ transform: `translateX(${activeTab * 100}%)` }}
          />
          {SIMULATOR_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              id={`workbench-tab-${tab.id}`}
              role="tab"
              aria-controls="workbench-panel"
              aria-selected={activeTab === idx}
              tabIndex={activeTab === idx ? 0 : -1}
              onClick={() => setActiveTab(idx)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="work-summary">{currentTab.summary}</p>

        <div
          id="workbench-panel"
          className="work-panel"
          role="tabpanel"
          aria-labelledby={`workbench-tab-${currentTab.id}`}
        >
          <div className="work-panel-inner" key={currentTab.id}>
            {activeTab === 0 && (
              <div className="sim-reflow">
                <div className="reader-stage">
                  <div
                    className={`reader-page theme-${readerTheme} width-${reflowWidth}`}
                  >
                    <div className="reader-page-head mono">
                      <span>CHAPTER 01 · REFLOWABLE</span>
                      <span>{reflowWidth === 'phone' ? 'MOBILE' : 'PAGE 01 / 04'}</span>
                    </div>
                    <h3>The art of the next page.</h3>
                    <div className="reader-rule" />
                    <p style={{ fontSize: `${fontSize}px` }}>
                      Every great manuscript deserves a format that adapts cleanly
                      to its reader—from a pocket screen to an e-ink display, text
                      reflows naturally without breaking structure.
                    </p>
                  </div>
                </div>

                <div className="reader-controls">
                  <div className="reader-slider">
                    <label htmlFor="workbench-font-size" className="mono">
                      Aa {fontSize}px
                    </label>
                    <input
                      id="workbench-font-size"
                      type="range"
                      min="13"
                      max="20"
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                    />
                  </div>

                  <div className="control-groups">
                    <div className="theme-pills" role="group" aria-label="Viewport width">
                      {REFLOW_WIDTHS.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          className={reflowWidth === mode.id ? 'active' : ''}
                          aria-pressed={reflowWidth === mode.id}
                          onClick={() => setReflowWidth(mode.id)}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>

                    <div className="theme-pills" role="group" aria-label="Reader theme">
                      {READER_THEMES.map((theme) => (
                        <button
                          key={theme.id}
                          type="button"
                          className={readerTheme === theme.id ? 'active' : ''}
                          aria-pressed={readerTheme === theme.id}
                          onClick={() => setReaderTheme(theme.id)}
                        >
                          {theme.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="sim-fixed">
                <div className={`spread-preview ${showGrid ? 'with-grid' : ''}`}>
                  <div className="spread-sheet">
                    <div className="spread-head mono">
                      <span>01 / COMIC SPREAD</span>
                      <span>P. 02</span>
                    </div>
                    <div className="spread-body">
                      <h3>Form follows the story.</h3>
                      <p>
                        Comic panel coordinates, bleed margins, and graphic
                        composition stay locked across every screen.
                      </p>
                    </div>
                    <div className="spread-meta mono">EPUB 3.0 · FXL</div>
                  </div>

                  <div className="spread-sheet spread-sheet-right">
                    <div className="spread-head mono">
                      <span>02 / COMIC PLATE</span>
                      <span>P. 03</span>
                    </div>
                    <img
                      className="spread-comic-img"
                      src={fixedComicPanel}
                      alt="Three-panel graphic novel spread preserved in fixed layout"
                    />
                    <p className="spread-caption">
                      Panel 01–03 — Pre-paginated comic spread locked at authored
                      aspect ratio.
                    </p>
                  </div>
                </div>

                <div className="fixed-toolbar">
                  <span className="mono">SPREAD · 1200 × 1600 PX</span>
                  <button
                    type="button"
                    className={`mini-toggle ${showGrid ? 'active' : ''}`}
                    aria-pressed={showGrid}
                    onClick={() => setShowGrid((prev) => !prev)}
                  >
                    {showGrid ? 'Hide layout grid' : 'Show layout grid'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 2 && (
              <div className="sim-accessible">
                <div className="access-grid" role="list" aria-label="Semantic document nodes">
                  {ACCESSIBLE_NODES.map((node, idx) => (
                    <button
                      key={node.level}
                      type="button"
                      className={`access-row ${selectedAccessIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedAccessIdx(idx)}
                    >
                      <span className="access-num mono">{node.level}</span>
                      <span className="access-info">
                        <span className="access-tag">{node.tag}</span>
                        <code className="access-el mono">{node.element}</code>
                      </span>
                      <span className="access-ok" aria-label="Valid">
                        <CheckIcon size={13} />
                      </span>
                    </button>
                  ))}
                </div>

                <div className="access-inspector">
                  <div className="access-inspector-top">
                    <span className="mono access-role">{currentAccess.role}</span>
                    <span className="mono access-pass">ARIA OK</span>
                  </div>
                  <div className="access-announce">{currentAccess.announcement}</div>
                  <p>{currentAccess.detail}</p>
                </div>
              </div>
            )}

            {activeTab === 3 && (
              <div className="sim-tree">
                <div className="tree-list" role="list" aria-label="EPUB 2 package structure">
                  {EPUB2_TREE.map((item, idx) => (
                    <button
                      key={item.path}
                      type="button"
                      className={`tree-row mono ${selectedTreeIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedTreeIdx(idx)}
                    >
                      <span className="tree-path">{item.path}</span>
                      <span className="tree-badge">{item.badge}</span>
                    </button>
                  ))}
                </div>

                <div className="tree-inspector">
                  <div className="tree-note">{currentFile.note}</div>
                  <pre className="tree-code mono">
                    <code>{currentFile.lines.join('\n')}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="work-footer mono">
        <span className="work-status">
          <CheckIcon size={13} />
          <span>{currentTab.status}</span>
        </span>
        <span>LOCAL SESSION · NO UPLOADS</span>
      </div>
    </div>
  );
}
