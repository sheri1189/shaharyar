import type { CSSProperties } from 'react';

export default function Ai() {
  return (
    <>
    <section id="ai" className="section section-glass" data-scene="">
      <div className="section-bg bg-strong" style={{"--bg-img": "url(/bg/hex.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="ai-panel" data-reveal="">
          <div className="ai-copy">
            <span className="eyebrow">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-cpu" />
              </svg>
              03 / AI automation
            </span>
            <h2 className="section-title" data-split="">
              Agents that do the repetitive work for you.
            </h2>
            <p className="lead">
              I design automations around your real process: where the data comes from, what the model decides, and which system gets updated. Sensitive actions always keep a human approval step.
            </p>
            <a href="#contact" className="btn btn-primary magnetic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-wand-sparkles" />
              </svg>
              <span>
                Automate something
              </span>
            </a>
          </div>
          <div className="ai-visual">
            <div className="flow" aria-label="Example automation flow">
              <div className="node">
                <span className="node-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-zap" />
                  </svg>
                </span>
                <b>
                  01
                </b>
                <span>
                  Trigger
                </span>
                <small>
                  order, call or form
                </small>
              </div>
              <i className="link" />
              <div className="node hot">
                <span className="node-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-brain-circuit" />
                  </svg>
                </span>
                <b>
                  02
                </b>
                <span>
                  AI agent
                </span>
                <small>
                  classify and decide
                </small>
              </div>
              <i className="link" />
              <div className="node">
                <span className="node-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-shield-check" />
                  </svg>
                </span>
                <b>
                  03
                </b>
                <span>
                  Approval
                </span>
                <small>
                  human gate if needed
                </small>
              </div>
              <i className="link" />
              <div className="node">
                <span className="node-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-send" />
                  </svg>
                </span>
                <b>
                  04
                </b>
                <span>
                  Action
                </span>
                <small>
                  CRM, chat, store
                </small>
              </div>
            </div>
            <ul className="ai-points">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-mic" />
                </svg>
                Voice and WhatsApp agents
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-book-open" />
                </svg>
                Chat over your documents
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-shopping-cart" />
                </svg>
                Store operations and order checks
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-sparkles" />
                </svg>
                Claude, Gemini and OpenAI models
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="sub-head" data-reveal="">
        <span className="eyebrow">
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#i-layers" />
          </svg>
          Where it fits
        </span>
      </div>
      <ul className="usecases" data-stagger="">
        <li>
          <span className="uc-ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-building-2" />
            </svg>
          </span>
          <div>
            <b>
              Real estate
            </b>
            <small>
              Portal leads go to the CRM and an agent is assigned.
            </small>
          </div>
        </li>
        <li>
          <span className="uc-ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-truck" />
            </svg>
          </span>
          <div>
            <b>
              Logistics
            </b>
            <small>
              Delivery documents are read and shipment status is updated.
            </small>
          </div>
        </li>
        <li>
          <span className="uc-ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-wrench" />
            </svg>
          </span>
          <div>
            <b>
              Repair shops
            </b>
            <small>
              Job cards are created and status updates go out.
            </small>
          </div>
        </li>
        <li>
          <span className="uc-ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-shopping-cart" />
            </svg>
          </span>
          <div>
            <b>
              Ecommerce
            </b>
            <small>
              Orders, stock and customer notifications stay in sync.
            </small>
          </div>
        </li>
        <li>
          <span className="uc-ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-clapperboard" />
            </svg>
          </span>
          <div>
            <b>
              Content
            </b>
            <small>
              A topic becomes a captioned video, published to YouTube.
            </small>
          </div>
        </li>
      </ul>
      <div className="sub-head split-head" data-reveal="">
        <div>
          <span className="eyebrow">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-layout-grid" />
            </svg>
            Automation library
          </span>
          <h3 className="sub-title">
            13 automations, ready to adapt to your business.
          </h3>
        </div>
        <p className="head-note">
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#i-lightbulb" />
          </svg>
          Each one is built on n8n or a small AI workflow, with a human approval step wherever the action matters.
        </p>
      </div>
      <ul className="auto-grid" id="auto-grid" data-stagger="">
        <li className="auto-card card is-case" data-open-case="cod" role="button" tabIndex={0}>
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-workflow" />
              </svg>
            </span>
            <span className="auto-badge">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-briefcase" />
              </svg>
              Case study
            </span>
            <span className="auto-go">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </div>
          <h3>
            COD Store Autopilot
          </h3>
          <p className="auto-tag">
            Stop fake and returned cash-on-delivery orders before dispatch.
          </p>
          <p>
            A 53-step n8n system that risk-scores each order, checks the address with AI, confirms risky orders on WhatsApp and reports nightly.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              Gemini
            </li>
            <li>
              WhatsApp
            </li>
          </ul>
        </li>
        <li className="auto-card card is-case" data-open-case="prebuilt" role="button" tabIndex={0}>
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-shopping-cart" />
              </svg>
            </span>
            <span className="auto-badge">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-briefcase" />
              </svg>
              Case study
            </span>
            <span className="auto-go">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </div>
          <h3>
            PrebuiltProfit
          </h3>
          <p className="auto-tag">
            A multi-tenant Shopify automation SaaS.
          </p>
          <p>
            One dashboard for orders, inventory, tracking, support, AI SEO and profit, with order routing and a super admin panel.
          </p>
          <ul className="auto-tags">
            <li>
              Laravel
            </li>
            <li>
              Shopify
            </li>
            <li>
              AI SEO
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-calendar-clock" />
              </svg>
            </span>
          </div>
          <h3>
            Contract Renewal Trap Alert
          </h3>
          <p className="auto-tag">
            Catch auto-renewing contracts before the cancel window closes.
          </p>
          <p>
            Reads signed contract PDFs with AI, finds the real last cancellation day, tracks renewals in one sheet and sends email reminders.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              AI
            </li>
            <li>
              Email
            </li>
            <li>
              Sheets
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-receipt" />
              </svg>
            </span>
          </div>
          <h3>
            Supplier Price Alert
          </h3>
          <p className="auto-tag">
            Spot ingredient price hikes from invoices before they eat the margin.
          </p>
          <p>
            Reads supplier invoices with AI, compares prices with the previous ones, recalculates dish costs and margins and emails the owner when a price jumps.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              AI
            </li>
            <li>
              Email
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-star" />
              </svg>
            </span>
          </div>
          <h3>
            Multi-Branch Review Insights
          </h3>
          <p className="auto-tag">
            Turn hundreds of reviews into a weekly action list per branch.
          </p>
          <p>
            Tags reviews with AI, alerts branch managers to urgent ones and sends owners a weekly per-branch comparison with suggested actions.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              AI
            </li>
            <li>
              Reports
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-calendar-x" />
              </svg>
            </span>
          </div>
          <h3>
            No-Show Recovery
          </h3>
          <p className="auto-tag">
            Refill missed appointment slots from a waitlist automatically.
          </p>
          <p>
            Sends reminders, releases missed or cancelled slots and offers them to a waitlist with a one-click booking link.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              Calendar
            </li>
            <li>
              Waitlist
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-mic-vocal" />
              </svg>
            </span>
          </div>
          <h3>
            Voice Note to Report
          </h3>
          <p className="auto-tag">
            Field staff speak for 30 seconds, managers get a structured report.
          </p>
          <p>
            Turns a short voice note into a structured field report, flags urgent issues and sends managers a daily digest.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              Speech-to-text
            </li>
            <li>
              AI
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-scan-search" />
              </svg>
            </span>
          </div>
          <h3>
            Scope Creep Detector
          </h3>
          <p className="auto-tag">
            {"Turn \"small extra\" client requests into paid change orders."}
          </p>
          <p>
            Checks client emails against the signed scope, drafts change-order replies and reports out-of-scope hours every week.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              AI
            </li>
            <li>
              Email
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-shield-check" />
              </svg>
            </span>
          </div>
          <h3>
            Data Request Handler
          </h3>
          <p className="auto-tag">
            Answer customer privacy requests inside the legal deadline.
          </p>
          <p>
            Detects access, delete and opt-out requests, finds the person's data, tracks the deadline and acts only after human approval.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              AI
            </li>
            <li>
              Approval
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-activity" />
              </svg>
            </span>
          </div>
          <h3>
            Silent Lead Loss Watchdog
          </h3>
          <p className="auto-tag">
            24/7 website monitoring with instant alerts.
          </p>
          <p>
            Checks managed websites every hour and emails the team the moment a site goes down or a page breaks.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              Monitoring
            </li>
            <li>
              Email
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-list-checks" />
              </svg>
            </span>
          </div>
          <h3>
            Promise Tracker
          </h3>
          <p className="auto-tag">
            AI that remembers every commitment you make by email.
          </p>
          <p>
            Reads sent emails, finds the promises in them and reminds you each morning what is due.
          </p>
          <ul className="auto-tags">
            <li>
              AI
            </li>
            <li>
              Email
            </li>
            <li>
              Reminders
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-banknote" />
              </svg>
            </span>
          </div>
          <h3>
            Smart Invoice Chaser
          </h3>
          <p className="auto-tag">
            Payment reminders that escalate politely.
          </p>
          <p>
            Finds overdue invoices each morning and drafts reminders that move from friendly to final, with a human approving every email.
          </p>
          <ul className="auto-tags">
            <li>
              AI
            </li>
            <li>
              Email
            </li>
            <li>
              Approval
            </li>
          </ul>
        </li>
        <li className="auto-card card">
          <div className="auto-top">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-clapperboard" />
              </svg>
            </span>
          </div>
          <h3>
            AI YouTube Video Automation
          </h3>
          <p className="auto-tag">
            From one topic to a published video.
          </p>
          <p>
            An n8n pipeline that turns one topic into a scripted, edited, captioned video and uploads it to YouTube with no manual editing.
          </p>
          <ul className="auto-tags">
            <li>
              n8n
            </li>
            <li>
              YouTube
            </li>
            <li>
              AI
            </li>
          </ul>
        </li>
      </ul>
    </section>
    </>
  );
}
