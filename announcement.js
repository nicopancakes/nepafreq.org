(function () {
  if (document.querySelector(".announcement-banner")) return;

  const style = document.createElement("style");
  style.textContent = `
    .announcement-banner {
      background: var(--bg-raised, #161b22);
      border-bottom: 1px solid var(--border-light, #30363d);
      color: var(--muted-light, #9ba3ad);
      font-family: var(--sans, system-ui, sans-serif);
      font-size: 0.88rem;
      line-height: 1.5;
      text-align: center;
      padding: 0.75rem 5%;
      position: relative;
      z-index: 101;
    }

    .announcement-banner::before {
      content: "";
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-right: 10px;
      border-radius: 50%;
      background: var(--accent, #3730a3);
      box-shadow: 0 0 0 3px rgba(55, 48, 163, 0.25);
      vertical-align: middle;
    }

    .announcement-banner a {
      color: var(--text, #e6edf3);
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 3px;
      margin-left: 6px;
      white-space: nowrap;
      transition: color 0.15s;
    }

    .announcement-banner a:hover {
      color: var(--muted-light, #9ba3ad);
    }

    @media (max-width: 540px) {
      .announcement-banner {
        font-size: 0.82rem;
        text-align: left;
      }
    }
  `;
  document.head.appendChild(style);

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="announcement-banner" role="region" aria-label="Announcement">
      The NEPAFreq team is mourning the loss of Aaron Bertholf. We invite you to join us in honoring his memory.
      <a href="https://www.yahoo.com/news/articles/assistant-hawley-police-chief-aaron-023445094.html" target="_blank" rel="noopener noreferrer">Learn more</a>
    </div>
  `);
})();
