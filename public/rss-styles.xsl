<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> (RSS Feed)</title>
        <style type="text/css">
          :root {
            --bg: #fafaf8;
            --bg-elevated: #ffffff;
            --bg-subtle: #f3f3ef;
            --ink: #16161a;
            --ink-secondary: #4a4a55;
            --ink-muted: #767684;
            --border: #e6e6e0;
            --accent: #1d4ed8;
            --accent-hover: #1e40af;
            --callout-bg: rgba(59, 130, 246, 0.06);
            --callout-border: #3b82f6;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #111216;
              --bg-elevated: #171920;
              --bg-subtle: #1d2028;
              --ink: #eef0f4;
              --ink-secondary: #a8b0bf;
              --ink-muted: #767f92;
              --border: #252834;
              --accent: #6b9bff;
              --accent-hover: #93b7ff;
              --callout-bg: rgba(96, 165, 250, 0.09);
              --callout-border: #60a5fa;
            }
          }
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            background: var(--bg);
            color: var(--ink);
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 16px;
            line-height: 1.65;
            -webkit-font-smoothing: antialiased;
          }
          .wrap {
            max-width: 760px;
            margin: 0 auto;
            padding: 2.5rem 1.5rem 4rem;
          }
          .banner {
            padding: 0.95rem 1.15rem;
            border: 1px solid var(--border);
            border-left: 3.5px solid var(--callout-border);
            border-radius: 8px;
            background: var(--callout-bg);
            margin-bottom: 2rem;
            font-size: 0.92rem;
            color: var(--ink-secondary);
          }
          .banner strong {
            display: block;
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: var(--ink);
            margin-bottom: 0.3rem;
          }
          .banner p {
            margin: 0 0 0.5rem;
          }
          .banner-links {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.78rem;
          }
          a {
            color: var(--accent);
            text-decoration: none;
          }
          a:hover {
            color: var(--accent-hover);
            text-decoration: underline;
          }
          header {
            padding-bottom: 1.25rem;
            border-bottom: 1px solid var(--border);
            margin-bottom: 1.75rem;
          }
          .kicker {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--accent);
            margin: 0 0 0.35rem;
          }
          h1 {
            font-size: 1.8rem;
            font-weight: 700;
            letter-spacing: -0.025em;
            margin: 0 0 0.45rem;
            line-height: 1.2;
          }
          .desc {
            margin: 0;
            color: var(--ink-secondary);
            font-size: 0.98rem;
          }
          .items {
            list-style: none;
            margin: 0;
            padding: 0;
          }
          .item {
            padding: 1.1rem 0;
            border-bottom: 1px solid var(--border);
          }
          .item:last-child {
            border-bottom: none;
          }
          .item-date {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 0.75rem;
            color: var(--ink-muted);
            margin-bottom: 0.25rem;
          }
          .item-title {
            font-size: 1.05rem;
            font-weight: 600;
            margin: 0 0 0.35rem;
            line-height: 1.35;
          }
          .item-title a {
            color: var(--ink);
          }
          .item-title a:hover {
            color: var(--accent);
          }
          .item-desc {
            margin: 0;
            font-size: 0.9rem;
            color: var(--ink-secondary);
            line-height: 1.55;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="banner">
            <strong>RSS Feed</strong>
            <p>This is an RSS feed for prabha.dev. Copy this URL into your feed reader to subscribe.</p>
            <div class="banner-links">
              <a href="https://prabha.dev/">Visit prabha.dev</a>
              <xsl:text> · </xsl:text>
              <a href="https://prabha.dev/writing/">All writing</a>
            </div>
          </div>

          <header>
            <p class="kicker">Web Feed</p>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="desc"><xsl:value-of select="/rss/channel/description" /></p>
          </header>

          <ul class="items">
            <xsl:for-each select="/rss/channel/item">
              <li class="item">
                <div class="item-date">
                  <xsl:value-of select="pubDate" />
                </div>
                <h2 class="item-title">
                  <a>
                    <xsl:attribute name="href">
                      <xsl:value-of select="link" />
                    </xsl:attribute>
                    <xsl:value-of select="title" />
                  </a>
                </h2>
                <p class="item-desc">
                  <xsl:value-of select="description" />
                </p>
              </li>
            </xsl:for-each>
          </ul>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
