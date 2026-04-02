export default {
  name: 'SaaS Platform',
  entities: [
    // ── Users ──
    { id: 'U-01', name: 'End User (Tenant)',     type: 'user', description: 'Customer using the SaaS product through web/API.' },
    { id: 'U-02', name: 'Platform Engineer',     type: 'user', description: 'Builds and maintains core platform infrastructure.' },
    { id: 'U-03', name: 'Customer Success Manager', type: 'user', description: 'Onboards customers, drives adoption, manages renewals.' },
    { id: 'U-04', name: 'Product Manager',       type: 'user', description: 'Defines roadmap, prioritizes features, reviews metrics.' },
    { id: 'U-05', name: 'Security Engineer',     type: 'user', description: 'Runs audits, manages compliance, responds to incidents.' },

    // ── Business Processes ──
    { id: 'BP-01', name: 'Customer Onboarding',   type: 'business_process', description: 'From signup through tenant provisioning to first value.' },
    { id: 'BP-02', name: 'Feature Delivery',      type: 'business_process', description: 'From idea through development to production release.' },
    { id: 'BP-03', name: 'Incident Management',   type: 'business_process', description: 'Detection through resolution and post-mortem.' },
    { id: 'BP-04', name: 'Billing & Renewal',     type: 'business_process', description: 'Usage metering, invoicing, payment, renewal cycle.' },

    // ── Process Steps ──
    { id: 'PS-01', name: 'Trial Signup',          type: 'process_step', description: 'User registers, verifies email, selects plan.' },
    { id: 'PS-02', name: 'Provision Tenant',      type: 'process_step', description: 'Create database schema, configure defaults, seed data.' },
    { id: 'PS-03', name: 'Guided Setup',          type: 'process_step', description: 'Walk user through key features, import initial data.' },
    { id: 'PS-04', name: 'Code & Review',         type: 'process_step', description: 'Develop feature, peer review, address feedback.' },
    { id: 'PS-05', name: 'Test & Stage',          type: 'process_step', description: 'Automated tests, staging deploy, QA validation.' },
    { id: 'PS-06', name: 'Canary & Release',      type: 'process_step', description: 'Canary deploy to 5%, monitor, full rollout.' },
    { id: 'PS-07', name: 'Detect Anomaly',        type: 'process_step', description: 'Monitoring alerts on error rate, latency, or availability.' },
    { id: 'PS-08', name: 'Triage & Mitigate',     type: 'process_step', description: 'Assess severity, engage on-call, apply mitigation.' },
    { id: 'PS-09', name: 'Post-Mortem',           type: 'process_step', description: 'Root cause analysis, action items, share learnings.' },
    { id: 'PS-10', name: 'Meter Usage',           type: 'process_step', description: 'Count API calls, storage, compute per tenant per hour.' },
    { id: 'PS-11', name: 'Generate Invoice',      type: 'process_step', description: 'Aggregate usage, apply plan rates, create invoice.' },

    // ── Business Capabilities ──
    { id: 'BC-01', name: 'Multi-Tenant Isolation',   type: 'business_capability', description: 'Complete data/compute isolation between tenants.' },
    { id: 'BC-02', name: 'API Gateway',              type: 'business_capability', description: 'Rate limiting, auth, versioning, routing.' },
    { id: 'BC-03', name: 'Feature Flag Management',  type: 'business_capability', description: 'Granular toggles per tenant, segment, percentage.' },
    { id: 'BC-04', name: 'Usage-Based Billing',      type: 'business_capability', description: 'Real-time metering tied to flexible plans.' },
    { id: 'BC-05', name: 'Auto-Scaling',             type: 'business_capability', description: 'Horizontal scaling with per-tenant guarantees.' },
    { id: 'BC-06', name: 'Observability',            type: 'business_capability', description: 'Distributed tracing, metrics, logs, alerting.' },

    // ── Organization Units ──
    { id: 'OU-01', name: 'Product Engineering',    type: 'organization_unit', description: 'Core platform feature development.' },
    { id: 'OU-02', name: 'Platform & Infra',       type: 'organization_unit', description: 'Cloud infra, CI/CD, monitoring, tools.' },
    { id: 'OU-03', name: 'Customer Success',       type: 'organization_unit', description: 'Onboarding, renewals, adoption.' },
    { id: 'OU-04', name: 'Revenue Operations',     type: 'organization_unit', description: 'Sales pipeline, billing, revenue analytics.' },
    { id: 'OU-05', name: 'Security & Compliance',  type: 'organization_unit', description: 'SOC2, audits, incident response.' },

    // ── Applications ──
    { id: 'AP-01', name: 'Core Platform API',   type: 'application', description: 'REST/GraphQL API serving all product features.' },
    { id: 'AP-02', name: 'Admin Console',       type: 'application', description: 'Internal dashboard for tenant management.' },
    { id: 'AP-03', name: 'Billing Service',     type: 'application', description: 'Subscription, invoicing, payment collection.' },
    { id: 'AP-04', name: 'Customer Portal',     type: 'application', description: 'Self-service account, API keys, usage.' },
    { id: 'AP-05', name: 'CI/CD Pipeline',      type: 'application', description: 'GitHub Actions — build, test, deploy, canary.' },

    // ── Systems ──
    { id: 'SY-01', name: 'Auth Service',          type: 'system', description: 'Auth0-backed SSO, MFA, session management.' },
    { id: 'SY-02', name: 'API Gateway Service',   type: 'system', description: 'Kong-based rate limiting, routing, auth.' },
    { id: 'SY-03', name: 'Feature Flag Service',  type: 'system', description: 'LaunchDarkly wrapper for flag evaluation.' },
    { id: 'SY-04', name: 'Metering Collector',    type: 'system', description: 'Aggregates usage events per tenant per hour.' },
    { id: 'SY-05', name: 'Monitoring Stack',      type: 'system', description: 'Grafana + Prometheus + PagerDuty.' },
    { id: 'SY-06', name: 'Notification Service',  type: 'system', description: 'Email/Slack/webhook notification dispatch.' },

    // ── Data Stores ──
    { id: 'DS-01', name: 'Tenant DB Cluster',   type: 'data_store', description: 'Sharded PostgreSQL with per-tenant schemas.' },
    { id: 'DS-02', name: 'Event Bus (Kafka)',    type: 'data_store', description: 'Inter-service events and event sourcing.' },
    { id: 'DS-03', name: 'Usage Metrics Store',  type: 'data_store', description: 'TimescaleDB — API, storage, compute metrics.' },
    { id: 'DS-04', name: 'Audit Log Archive',    type: 'data_store', description: 'Append-only S3 — compliance audit logs.' },
    { id: 'DS-05', name: 'Analytics Warehouse',  type: 'data_store', description: 'Redshift — business analytics, product metrics.' },

    // ── Information ──
    { id: 'IN-01', name: 'Tenant Configuration',  type: 'information', description: 'Plan, feature flags, limits, custom settings per tenant.' },
    { id: 'IN-02', name: 'API Usage Metrics',     type: 'information', description: 'Call counts, latencies, error rates per endpoint per tenant.' },
    { id: 'IN-03', name: 'Revenue Data',          type: 'information', description: 'MRR, ARR, churn rate, expansion, ARPU.' },
    { id: 'IN-04', name: 'Incident Records',      type: 'information', description: 'Severity, timeline, root cause, action items.' },
    { id: 'IN-05', name: 'Audit Trail',           type: 'information', description: 'Who did what, when, from where — immutable log.' },
  ],

  relationships: [
    // Process → steps
    { source: 'BP-01', target: 'PS-01', type: 'contains', label: 'Trial Signup step' },
    { source: 'BP-01', target: 'PS-02', type: 'contains', label: 'Provision step' },
    { source: 'BP-01', target: 'PS-03', type: 'contains', label: 'Guided Setup step' },
    { source: 'BP-02', target: 'PS-04', type: 'contains', label: 'Code & Review step' },
    { source: 'BP-02', target: 'PS-05', type: 'contains', label: 'Test & Stage step' },
    { source: 'BP-02', target: 'PS-06', type: 'contains', label: 'Canary & Release step' },
    { source: 'BP-03', target: 'PS-07', type: 'contains', label: 'Detect step' },
    { source: 'BP-03', target: 'PS-08', type: 'contains', label: 'Triage step' },
    { source: 'BP-03', target: 'PS-09', type: 'contains', label: 'Post-Mortem step' },
    { source: 'BP-04', target: 'PS-10', type: 'contains', label: 'Meter Usage step' },
    { source: 'BP-04', target: 'PS-11', type: 'contains', label: 'Generate Invoice step' },

    // Step sequence
    { source: 'PS-01', target: 'PS-02', type: 'linked_to', label: 'Signup then provision' },
    { source: 'PS-02', target: 'PS-03', type: 'linked_to', label: 'Provision then setup' },
    { source: 'PS-04', target: 'PS-05', type: 'linked_to', label: 'Code then test' },
    { source: 'PS-05', target: 'PS-06', type: 'linked_to', label: 'Test then release' },
    { source: 'PS-07', target: 'PS-08', type: 'linked_to', label: 'Detect then triage' },
    { source: 'PS-08', target: 'PS-09', type: 'linked_to', label: 'Triage then post-mortem' },
    { source: 'PS-10', target: 'PS-11', type: 'linked_to', label: 'Meter then invoice' },

    // Users → steps
    { source: 'U-01', target: 'PS-01', type: 'performs', label: 'End user signs up for trial' },
    { source: 'U-01', target: 'PS-03', type: 'performs', label: 'End user completes guided setup' },
    { source: 'U-02', target: 'PS-02', type: 'performs', label: 'Engineer provisions tenant' },
    { source: 'U-02', target: 'PS-04', type: 'performs', label: 'Engineer codes and reviews' },
    { source: 'U-02', target: 'PS-05', type: 'performs', label: 'Engineer runs tests' },
    { source: 'U-02', target: 'PS-06', type: 'performs', label: 'Engineer deploys canary' },
    { source: 'U-02', target: 'PS-08', type: 'performs', label: 'Engineer triages incident' },
    { source: 'U-03', target: 'PS-03', type: 'performs', label: 'CSM guides customer setup' },
    { source: 'U-04', target: 'PS-04', type: 'performs', label: 'PM defines feature scope' },
    { source: 'U-05', target: 'PS-07', type: 'performs', label: 'Security monitors for anomalies' },
    { source: 'U-05', target: 'PS-09', type: 'performs', label: 'Security leads post-mortem' },

    // Steps → capabilities
    { source: 'PS-01', target: 'BC-02', type: 'realized_by', label: 'Signup goes through API Gateway' },
    { source: 'PS-02', target: 'BC-01', type: 'realized_by', label: 'Provisioning uses Tenant Isolation' },
    { source: 'PS-06', target: 'BC-03', type: 'realized_by', label: 'Release uses Feature Flags' },
    { source: 'PS-06', target: 'BC-05', type: 'realized_by', label: 'Release triggers Auto-Scaling' },
    { source: 'PS-07', target: 'BC-06', type: 'realized_by', label: 'Detection uses Observability' },
    { source: 'PS-10', target: 'BC-04', type: 'realized_by', label: 'Metering feeds Billing' },

    // Capabilities → org/app
    { source: 'BC-01', target: 'AP-01', type: 'supported_by', label: 'Isolation in Core Platform' },
    { source: 'BC-02', target: 'AP-01', type: 'supported_by', label: 'Gateway in Core Platform' },
    { source: 'BC-03', target: 'AP-01', type: 'supported_by', label: 'Flags served by Core Platform' },
    { source: 'BC-04', target: 'AP-03', type: 'supported_by', label: 'Billing via Billing Service' },
    { source: 'BC-06', target: 'AP-02', type: 'supported_by', label: 'Observability in Admin Console' },
    { source: 'BC-01', target: 'OU-02', type: 'managed_by', label: 'Isolation by Platform team' },
    { source: 'BC-02', target: 'OU-02', type: 'managed_by', label: 'Gateway by Platform team' },
    { source: 'BC-03', target: 'OU-01', type: 'managed_by', label: 'Flags by Product Eng' },
    { source: 'BC-04', target: 'OU-04', type: 'managed_by', label: 'Billing by RevOps' },
    { source: 'BC-06', target: 'OU-02', type: 'managed_by', label: 'Observability by Platform' },

    // Apps → systems
    { source: 'AP-01', target: 'SY-01', type: 'includes', label: 'Platform includes Auth' },
    { source: 'AP-01', target: 'SY-02', type: 'includes', label: 'Platform includes Gateway' },
    { source: 'AP-01', target: 'SY-03', type: 'includes', label: 'Platform includes Feature Flags' },
    { source: 'AP-03', target: 'SY-04', type: 'includes', label: 'Billing includes Metering' },
    { source: 'AP-02', target: 'SY-05', type: 'includes', label: 'Admin includes Monitoring' },
    { source: 'AP-04', target: 'SY-06', type: 'includes', label: 'Portal includes Notifications' },

    // Systems → data stores
    { source: 'SY-01', target: 'DS-01', type: 'stores_in', label: 'Auth reads Tenant DB' },
    { source: 'SY-02', target: 'DS-02', type: 'stores_in', label: 'Gateway publishes to Event Bus' },
    { source: 'SY-03', target: 'DS-02', type: 'stores_in', label: 'Flags read from Event Bus' },
    { source: 'SY-04', target: 'DS-03', type: 'stores_in', label: 'Metering writes Usage Store' },
    { source: 'SY-05', target: 'DS-04', type: 'stores_in', label: 'Monitoring writes Audit Logs' },
    { source: 'DS-01', target: 'DS-05', type: 'flows_to', label: 'Tenant data to Warehouse' },
    { source: 'DS-02', target: 'DS-05', type: 'flows_to', label: 'Events to Warehouse' },
    { source: 'DS-03', target: 'DS-05', type: 'flows_to', label: 'Usage to Warehouse' },

    // Steps ↔ Information
    { source: 'PS-02', target: 'IN-01', type: 'produces', label: 'Provisioning creates tenant config' },
    { source: 'PS-10', target: 'IN-02', type: 'produces', label: 'Metering produces API metrics' },
    { source: 'PS-11', target: 'IN-03', type: 'produces', label: 'Invoice produces revenue data' },
    { source: 'PS-07', target: 'IN-04', type: 'produces', label: 'Detection produces incident record' },
    { source: 'PS-09', target: 'IN-04', type: 'consumes', label: 'Post-mortem updates incident record' },
    { source: 'PS-08', target: 'IN-05', type: 'produces', label: 'Triage writes audit trail' },
    { source: 'PS-01', target: 'IN-01', type: 'consumes', label: 'Signup reads tenant config' },
    { source: 'PS-03', target: 'IN-01', type: 'consumes', label: 'Setup reads tenant config' },

    // Information → data stores
    { source: 'IN-01', target: 'DS-01', type: 'stores_in', label: 'Config in Tenant DB' },
    { source: 'IN-02', target: 'DS-03', type: 'stores_in', label: 'API metrics in Usage Store' },
    { source: 'IN-03', target: 'DS-05', type: 'stores_in', label: 'Revenue in Warehouse' },
    { source: 'IN-04', target: 'DS-04', type: 'stores_in', label: 'Incidents in Audit Log' },
    { source: 'IN-05', target: 'DS-04', type: 'stores_in', label: 'Audit trail in Archive' },

    // GAP: OU-03 Customer Success has no capability (intentional)
    // GAP: OU-05 Security has no capability (intentional)
    // GAP: BC-05 Auto-Scaling has no app support (intentional)
    // GAP: AP-05 CI/CD has no systems (intentional)
  ],

  events: [
    { id: 'EV-01', name: 'New Customer Signup', path: ['U-01','PS-01','BC-02','SY-02','DS-02','SY-01','DS-01','IN-01','PS-02','BC-01','PS-03','U-03','AP-04','SY-06','PS-10','BC-04','SY-04','DS-03','IN-02','PS-11','IN-03','DS-05'] },
    { id: 'EV-02', name: 'Production Incident', path: ['U-05','PS-07','BC-06','SY-05','DS-04','IN-04','PS-08','U-02','IN-05','SY-06','PS-09','IN-04','DS-05'] },
    { id: 'EV-03', name: 'Feature Release',     path: ['U-04','PS-04','U-02','PS-05','AP-05','PS-06','BC-03','SY-03','DS-02','BC-05','AP-01','SY-02','IN-02','DS-03','DS-05'] },
  ],
};
