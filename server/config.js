export const APP_CONFIG = {
  slug: "riskassetstuff",
  name: "RiskAssetStuff",
  description: "Self-hosted security asset inventory with approvals, risk, collections, usage history, and open exports.",
  port: 4202,
  dataEnv: "RISKASSETSTUFF_DATA",
  dataFile: "riskassetstuff.json",
  primaryCollection: "assets",
  primaryLabel: "Asset",
  displayDateField: "updatedAt",
  theme: {
    accent: "#0f766e",
    accentDark: "#0f4f46",
    highlight: "#eab308",
    danger: "#dc2626"
  },
  workspaceFields: [
    { name: "organizationName", label: "Organization", type: "text", required: true },
    { name: "defaultReviewer", label: "Default reviewer", type: "text", required: true },
    { name: "retentionPolicy", label: "Retention policy", type: "textarea", required: true },
    { name: "taxonomy", label: "Taxonomy terms", type: "tags", required: true },
    { name: "allowedTypes", label: "Allowed asset types", type: "tags", required: true }
  ],
  collections: [
    {
      key: "assets",
      label: "Asset Inventory",
      navLabel: "Assets",
      singular: "Asset",
      prefix: "ast",
      description: "Searchable security asset records with lifecycle, ownership, criticality, exposure, and discovery metadata.",
      displayField: "title",
      defaultSort: "updatedAt:desc",
      filters: ["status", "type", "riskStatus", "owner"],
      fields: [
        { name: "title", label: "Title", type: "text", required: true },
        { name: "type", label: "Asset type", type: "select", options: ["Host", "Application", "Cloud resource", "Data store", "Network", "Identity"], required: true },
        { name: "status", label: "Lifecycle", type: "select", options: ["Active", "In review", "Remediation", "Accepted", "Retired"], required: true },
        { name: "sourceUri", label: "Discovery source", type: "url", required: true },
        { name: "localPath", label: "Asset identifier", type: "text" },
        { name: "owner", label: "Owner", type: "text", required: true },
        { name: "collectionId", label: "Asset group", type: "relation", collection: "collections" },
        { name: "riskStatus", label: "Exposure state", type: "select", options: ["Clear", "Review needed", "Expiring", "Expired", "Blocked"], required: true },
        { name: "expiresAt", label: "Review date", type: "date" },
        { name: "channels", label: "Environments", type: "tags" },
        { name: "tags", label: "Tags", type: "tags" },
        { name: "renditions", label: "Evidence refs", type: "tags" },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      key: "collections",
      label: "Asset Groups",
      navLabel: "Groups",
      singular: "Asset Group",
      prefix: "col",
      description: "Ownership and environment groupings for inventory coverage and review scope.",
      displayField: "name",
      defaultSort: "launchDate:asc",
      filters: ["status", "region", "owner"],
      fields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "owner", label: "Owner", type: "text", required: true },
        { name: "campaign", label: "Coverage scope", type: "text", required: true },
        { name: "region", label: "Environment", type: "select", options: ["Production", "Staging", "Development", "Corporate", "Third party"], required: true },
        { name: "launchDate", label: "Last verified", type: "date", required: true },
        { name: "status", label: "Coverage status", type: "select", options: ["Planning", "Live", "Paused", "Archived"], required: true },
        { name: "assetIds", label: "Assets", type: "relationMany", collection: "assets" },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      key: "approvals",
      label: "Findings",
      navLabel: "Findings",
      singular: "Finding",
      prefix: "apr",
      description: "Security findings linked to assets with severity, owner, due date, and remediation decisions.",
      displayField: "requestName",
      defaultSort: "dueDate:asc",
      filters: ["decision", "reviewer"],
      fields: [
        { name: "requestName", label: "Finding", type: "text", required: true },
        { name: "assetId", label: "Asset", type: "relation", collection: "assets", required: true },
        { name: "requester", label: "Reporter", type: "text", required: true },
        { name: "reviewer", label: "Remediation owner", type: "text", required: true },
        { name: "decision", label: "Decision", type: "select", options: ["Pending", "Approved", "Changes requested", "Rejected"], required: true },
        { name: "dueDate", label: "Due date", type: "date", required: true },
        { name: "comments", label: "Comments", type: "textarea" }
      ]
    },
    {
      key: "risk",
      label: "Evidence Checks",
      navLabel: "Evidence",
      singular: "Evidence Check",
      prefix: "rgt",
      description: "Evidence checks with scope, owner, next check date, contact, and residual risk.",
      displayField: "licenseName",
      defaultSort: "expirationDate:asc",
      filters: ["risk", "territory", "usageScope"],
      fields: [
        { name: "licenseName", label: "Check name", type: "text", required: true },
        { name: "assetId", label: "Asset", type: "relation", collection: "assets", required: true },
        { name: "territory", label: "Scope", type: "select", options: ["Global", "Production", "Corporate", "Cloud", "Third party"], required: true },
        { name: "licenseOwner", label: "Check owner", type: "text", required: true },
        { name: "usageScope", label: "Control type", type: "select", options: ["Access review", "Vulnerability scan", "Configuration", "Backup restore", "Vendor evidence"], required: true },
        { name: "expirationDate", label: "Next check date", type: "date", required: true },
        { name: "renewalContact", label: "Evidence contact", type: "email", required: true },
        { name: "risk", label: "Risk", type: "select", options: ["Low", "Medium", "High"], required: true },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      key: "usageEvents",
      label: "Remediation",
      navLabel: "Remediation",
      singular: "Remediation Task",
      prefix: "use",
      description: "Remediation tasks with severity, assignee, due date, and evidence URI.",
      displayField: "campaign",
      defaultSort: "usedAt:desc",
      filters: ["channel", "usedBy"],
      fields: [
        { name: "assetId", label: "Asset", type: "relation", collection: "assets", required: true },
        { name: "campaign", label: "Finding", type: "text", required: true },
        { name: "channel", label: "Severity", type: "select", options: ["Critical", "High", "Medium", "Low", "Informational"], required: true },
        { name: "publishedUrl", label: "Evidence URI", type: "url" },
        { name: "usedBy", label: "Assignee", type: "text", required: true },
        { name: "usedAt", label: "Due date", type: "date", required: true },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    }
  ],
  metrics: [
    { key: "usableAssets", label: "Covered assets", helper: "Active and clear", type: "countWhere", collection: "assets", where: { status: "Active", riskStatus: "Clear" } },
    { key: "approvalBacklog", label: "Open findings", helper: "Pending remediation decisions", type: "countWhere", collection: "approvals", where: { decision: "Pending" } },
    { key: "riskExpiring", label: "Checks due soon", helper: "Next 45 days", type: "dueSoon", collection: "risk", dateField: "expirationDate", days: 45 },
    { key: "blockedAssets", label: "Exposed assets", helper: "Expired or blocked risk", type: "countWhere", collection: "assets", where: { riskStatus: ["Expired", "Blocked"] } },
    { key: "liveCollections", label: "Covered groups", helper: "Active inventory scopes", type: "countWhere", collection: "collections", where: { status: "Live" } },
    { key: "usageEvents", label: "Remediation tasks", helper: "Tracked assignments", type: "count", collection: "usageEvents" }
  ],
  actions: [
    { key: "approve-asset", label: "Clear asset", collection: "assets", field: "status", value: "Active", activity: "cleared asset" },
    { key: "request-asset-changes", label: "Open finding", collection: "assets", field: "status", value: "Remediation", activity: "opened asset finding" },
    { key: "retire-asset", label: "Retire asset", collection: "assets", field: "status", value: "Retired", activity: "retired asset" },
    { key: "approve-review", label: "Resolve finding", collection: "approvals", field: "decision", value: "Approved", activity: "resolved finding" },
    { key: "request-review-changes", label: "Request review changes", collection: "approvals", field: "decision", value: "Changes requested", activity: "requested review changes" },
    { key: "renew-risk", label: "Pass evidence check", collection: "risk", field: "risk", value: "Low", activity: "passed evidence check" },
    { key: "activate-collection", label: "Set collection live", collection: "collections", field: "status", value: "Live", activity: "activated collection" }
  ],
  seeds: {
    session: { userId: "usr_josh", userName: "Josh Storm", role: "admin" },
    workspace: {
      id: "workspace_riskriskassetstuff",
      organizationName: "Northstar Security Ops",
      defaultReviewer: "Maya Chen",
      retentionPolicy: "Keep approved metadata and approval evidence indefinitely; review retired assets every 180 days.",
      taxonomy: ["brand", "launch", "regional", "product", "sales"],
      allowedTypes: ["Image", "Video", "Document", "Template", "Audio"],
      updatedAt: "2026-06-01T15:00:00.000Z"
    },
    assets: [
      { id: "ast_launch_hero", title: "Production API gateway", type: "Image", status: "Active", sourceUri: "https://assets.example.com/q3/hero.jpg", localPath: "/mnt/brand/q3/hero.jpg", owner: "Maya Chen", collectionId: "col_q3_launch", riskStatus: "Clear", expiresAt: "2026-10-30", channels: ["Website", "Email"], tags: ["launch", "homepage"], renditions: ["webp", "retina", "social"], notes: "Primary campaign hero for Q3 launch.", archivedAt: null, createdAt: "2026-05-20T12:00:00.000Z", updatedAt: "2026-06-08T13:00:00.000Z" },
      { id: "ast_founder_clip", title: "Customer portal application", type: "Video", status: "In review", sourceUri: "https://assets.example.com/video/founder-cutdown.mp4", localPath: "/mnt/video/founder-cutdown.mp4", owner: "Leo Grant", collectionId: "col_customer_stories", riskStatus: "Review needed", expiresAt: "2026-07-10", channels: ["Paid social", "Website"], tags: ["video", "founder"], renditions: ["1080p", "vertical"], notes: "Needs final legal approval for paid usage.", archivedAt: null, createdAt: "2026-06-03T09:00:00.000Z", updatedAt: "2026-06-10T16:30:00.000Z" },
      { id: "ast_partner_badge", title: "Finance data warehouse", type: "Template", status: "Remediation", sourceUri: "https://assets.example.com/templates/partner-badges.fig", localPath: "/mnt/design/partner-badges.fig", owner: "Priya Shah", collectionId: "col_partner_portal", riskStatus: "Clear", expiresAt: "2027-01-15", channels: ["Partner portal"], tags: ["partner", "template"], renditions: ["figma", "png"], notes: "Reviewer requested updated co-branding rules.", archivedAt: null, createdAt: "2026-05-28T14:20:00.000Z", updatedAt: "2026-06-11T11:00:00.000Z" },
      { id: "ast_legacy_banner", title: "Retired VPN concentrator", type: "Image", status: "Retired", sourceUri: "https://assets.example.com/archive/conf-banner.jpg", localPath: "/mnt/archive/conf-banner.jpg", owner: "Maya Chen", collectionId: "", riskStatus: "Expired", expiresAt: "2026-05-01", channels: ["Sales deck"], tags: ["conference", "legacy"], renditions: ["jpg"], notes: "Expired event photography.", archivedAt: null, createdAt: "2026-01-15T08:00:00.000Z", updatedAt: "2026-05-02T09:00:00.000Z" }
    ],
    collections: [
      { id: "col_q3_launch", name: "Production perimeter", owner: "Maya Chen", campaign: "Production perimeter review", region: "Global", launchDate: "2026-07-08", status: "Live", assetIds: ["ast_launch_hero", "ast_founder_clip"], notes: "Primary launch kit for web, email, and paid channels.", archivedAt: null, createdAt: "2026-05-18T10:00:00.000Z", updatedAt: "2026-06-08T13:00:00.000Z" },
      { id: "col_customer_stories", name: "Customer-facing apps", owner: "Leo Grant", campaign: "Application coverage", region: "North America", launchDate: "2026-07-22", status: "Planning", assetIds: ["ast_founder_clip"], notes: "Video and pull-quote assets for proof campaigns.", archivedAt: null, createdAt: "2026-06-01T12:00:00.000Z", updatedAt: "2026-06-10T16:30:00.000Z" },
      { id: "col_partner_portal", name: "Corporate services", owner: "Priya Shah", campaign: "Corporate coverage", region: "EMEA", launchDate: "2026-08-05", status: "Paused", assetIds: ["ast_partner_badge"], notes: "Waiting on co-marketing approval.", archivedAt: null, createdAt: "2026-05-24T09:30:00.000Z", updatedAt: "2026-06-11T11:00:00.000Z" }
    ],
    approvals: [
      { id: "apr_founder_legal", requestName: "Paid usage legal approval", assetId: "ast_founder_clip", requester: "Leo Grant", reviewer: "Maya Chen", decision: "Pending", dueDate: "2026-06-18", comments: "Confirm interview release covers paid social.", archivedAt: null, createdAt: "2026-06-10T16:30:00.000Z", updatedAt: "2026-06-10T16:30:00.000Z" },
      { id: "apr_partner_brand", requestName: "Co-branding update review", assetId: "ast_partner_badge", requester: "Priya Shah", reviewer: "Maya Chen", decision: "Changes requested", dueDate: "2026-06-20", comments: "Apply new spacing rules before approval.", archivedAt: null, createdAt: "2026-06-09T10:00:00.000Z", updatedAt: "2026-06-11T11:00:00.000Z" }
    ],
    risk: [
      { id: "rgt_launch_hero", licenseName: "Q3 hero commercial license", assetId: "ast_launch_hero", territory: "Global", licenseOwner: "Northstar", usageScope: "All channels", expirationDate: "2026-10-30", renewalContact: "risk@example.com", risk: "Low", notes: "Renew 30 days before expiration.", archivedAt: null, createdAt: "2026-05-20T12:10:00.000Z", updatedAt: "2026-06-08T13:00:00.000Z" },
      { id: "rgt_founder_clip", licenseName: "Founder interview release", assetId: "ast_founder_clip", territory: "US", licenseOwner: "Northstar", usageScope: "Paid social", expirationDate: "2026-07-10", renewalContact: "legal@example.com", risk: "High", notes: "Paid channel scope under review.", archivedAt: null, createdAt: "2026-06-03T09:15:00.000Z", updatedAt: "2026-06-10T16:30:00.000Z" }
    ],
    usageEvents: [
      { id: "use_launch_home", assetId: "ast_launch_hero", campaign: "Production perimeter review", channel: "Website", publishedUrl: "https://example.com/product", usedBy: "Maya Chen", usedAt: "2026-06-09", notes: "Homepage hero slot.", archivedAt: null, createdAt: "2026-06-09T09:00:00.000Z", updatedAt: "2026-06-09T09:00:00.000Z" },
      { id: "use_launch_email", assetId: "ast_launch_hero", campaign: "Production perimeter review", channel: "Email", publishedUrl: "https://example.com/email/q3", usedBy: "Noah Reed", usedAt: "2026-06-10", notes: "Launch nurture stream.", archivedAt: null, createdAt: "2026-06-10T12:00:00.000Z", updatedAt: "2026-06-10T12:00:00.000Z" }
    ],
    activity: [
      { id: "act_seed_1", actor: "Josh Storm", action: "approved asset", entityType: "assets", entityId: "ast_launch_hero", metadata: { title: "Production API gateway" }, createdAt: "2026-06-08T13:00:00.000Z" },
      { id: "act_seed_2", actor: "Maya Chen", action: "requested review changes", entityType: "approvals", entityId: "apr_partner_brand", metadata: { requestName: "Co-branding update review" }, createdAt: "2026-06-11T11:00:00.000Z" },
      { id: "act_seed_3", actor: "Leo Grant", action: "created usage event", entityType: "usageEvents", entityId: "use_launch_email", metadata: { campaign: "Production perimeter review" }, createdAt: "2026-06-10T12:00:00.000Z" }
    ]
  }
};
