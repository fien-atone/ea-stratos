export default {
  name: 'E-Commerce Retailer',
  entities: [
    // ── Users ──
    { id: 'U-01', name: 'Online Shopper',      type: 'user', description: 'Browses catalog, adds to cart, completes purchases.' },
    { id: 'U-02', name: 'Merchandiser',        type: 'user', description: 'Manages product listings, pricing rules, promotions.' },
    { id: 'U-03', name: 'Warehouse Staff',     type: 'user', description: 'Picks, packs, and ships orders from fulfillment center.' },
    { id: 'U-04', name: 'Marketing Manager',   type: 'user', description: 'Plans campaigns, manages ad spend, analyzes conversion.' },
    { id: 'U-05', name: 'Fraud Analyst',       type: 'user', description: 'Reviews flagged transactions, tunes fraud rules.' },

    // ── Business Processes ──
    { id: 'BP-01', name: 'Browse-to-Buy',         type: 'business_process', description: 'Full customer purchase journey from discovery to payment.' },
    { id: 'BP-02', name: 'Order Fulfillment',      type: 'business_process', description: 'From confirmed order through warehouse to shipping.' },
    { id: 'BP-03', name: 'Product Onboarding',     type: 'business_process', description: 'Adding new products to catalog with full content.' },
    { id: 'BP-04', name: 'Campaign Launch',         type: 'business_process', description: 'Planning, targeting, and executing marketing campaigns.' },

    // ── Process Steps ──
    { id: 'PS-01', name: 'Search & Browse',     type: 'process_step', description: 'Customer searches, filters, browses product pages.' },
    { id: 'PS-02', name: 'Add to Cart',         type: 'process_step', description: 'Select variant, quantity, add to shopping cart.' },
    { id: 'PS-03', name: 'Checkout & Pay',      type: 'process_step', description: 'Enter address, select shipping, complete payment.' },
    { id: 'PS-04', name: 'Fraud Check',         type: 'process_step', description: 'Real-time transaction scoring for fraud signals.' },
    { id: 'PS-05', name: 'Pick & Pack',         type: 'process_step', description: 'Warehouse picks items, packs box, applies label.' },
    { id: 'PS-06', name: 'Ship & Track',        type: 'process_step', description: 'Hand off to carrier, generate tracking, notify customer.' },
    { id: 'PS-07', name: 'Create Listing',      type: 'process_step', description: 'Upload images, write descriptions, set initial price.' },
    { id: 'PS-08', name: 'Set Pricing Rules',   type: 'process_step', description: 'Configure dynamic pricing, competitor matching, promos.' },
    { id: 'PS-09', name: 'Define Audience',     type: 'process_step', description: 'Select target segments, configure lookalikes.' },
    { id: 'PS-10', name: 'Launch & Monitor',    type: 'process_step', description: 'Activate campaign, monitor ROAS, adjust bids.' },

    // ── Business Capabilities ──
    { id: 'BC-01', name: 'Personalized Recommendations', type: 'business_capability', description: 'ML-driven product suggestions from behavior data.' },
    { id: 'BC-02', name: 'Inventory Visibility',         type: 'business_capability', description: 'Real-time stock across warehouses and dropship.' },
    { id: 'BC-03', name: 'Dynamic Pricing',              type: 'business_capability', description: 'Auto-adjust prices on demand, competition, inventory.' },
    { id: 'BC-04', name: 'Fraud Detection',              type: 'business_capability', description: 'ML scoring of transactions in real-time.' },
    { id: 'BC-05', name: 'Multi-Channel Distribution',   type: 'business_capability', description: 'Publish products to web, mobile, social, marketplaces.' },

    // ── Organization Units ──
    { id: 'OU-01', name: 'Merchandising Team',   type: 'organization_unit', description: 'Catalog, pricing, vendor relationships.' },
    { id: 'OU-02', name: 'Digital Experience',    type: 'organization_unit', description: 'Website, mobile apps, UX engineering.' },
    { id: 'OU-03', name: 'Fulfillment Ops',      type: 'organization_unit', description: 'Warehouse operations, shipping logistics.' },
    { id: 'OU-04', name: 'Trust & Safety',       type: 'organization_unit', description: 'Fraud prevention, compliance, content moderation.' },
    { id: 'OU-05', name: 'Growth Marketing',     type: 'organization_unit', description: 'Acquisition, retention, SEO, paid media.' },

    // ── Applications ──
    { id: 'AP-01', name: 'Storefront',        type: 'application', description: 'Next.js e-commerce frontend — product pages, cart, checkout.' },
    { id: 'AP-02', name: 'Catalog Manager',   type: 'application', description: 'Internal tool for product content and pricing management.' },
    { id: 'AP-03', name: 'Order Management',  type: 'application', description: 'Central OMS orchestrating order lifecycle.' },
    { id: 'AP-04', name: 'FraudShield',       type: 'application', description: 'Transaction scoring with rules + ML models.' },
    { id: 'AP-05', name: 'CampaignStudio',    type: 'application', description: 'Marketing automation — email, push, ad management.' },

    // ── Systems ──
    { id: 'SY-01', name: 'Search & Reco Engine',  type: 'system', description: 'Elasticsearch + collaborative filtering for search and recs.' },
    { id: 'SY-02', name: 'Payment Gateway',       type: 'system', description: 'Stripe integration — card processing, refunds, disputes.' },
    { id: 'SY-03', name: 'Pricing Engine',        type: 'system', description: 'Competitor monitoring + algorithmic price adjustments.' },
    { id: 'SY-04', name: 'Shipping Label Service', type: 'system', description: 'Multi-carrier rate shopping and label generation.' },
    { id: 'SY-05', name: 'Notification Hub',      type: 'system', description: 'Transactional email, SMS, push notification dispatch.' },

    // ── Data Stores ──
    { id: 'DS-01', name: 'Product Catalog DB',    type: 'data_store', description: 'MongoDB — product metadata, variants, images, pricing.' },
    { id: 'DS-02', name: 'Order Transaction DB',  type: 'data_store', description: 'PostgreSQL — orders, line items, payments, shipments.' },
    { id: 'DS-03', name: 'Behavior Stream',       type: 'data_store', description: 'Kafka — clickstream, search queries, cart events.' },
    { id: 'DS-04', name: 'Analytics Data Lake',   type: 'data_store', description: 'BigQuery — all business data for analytics and ML.' },
    { id: 'DS-05', name: 'Session Cache',         type: 'data_store', description: 'Redis — user sessions, cart state, feature flags.' },

    // ── Information ──
    { id: 'IN-01', name: 'Product Catalog',       type: 'information', description: 'Product names, descriptions, images, variants, categories.' },
    { id: 'IN-02', name: 'Customer Profile',      type: 'information', description: 'Purchase history, preferences, segments, lifetime value.' },
    { id: 'IN-03', name: 'Order Record',          type: 'information', description: 'Items, quantities, prices, shipping, payment status.' },
    { id: 'IN-04', name: 'Conversion Analytics',  type: 'information', description: 'Funnel metrics, revenue, AOV, cart abandonment rate.' },
    { id: 'IN-05', name: 'Fraud Signals',         type: 'information', description: 'Risk scores, velocity checks, device fingerprints.' },
  ],

  relationships: [
    // Process → steps
    { source: 'BP-01', target: 'PS-01', type: 'contains', label: 'Search & Browse step' },
    { source: 'BP-01', target: 'PS-02', type: 'contains', label: 'Add to Cart step' },
    { source: 'BP-01', target: 'PS-03', type: 'contains', label: 'Checkout step' },
    { source: 'BP-01', target: 'PS-04', type: 'contains', label: 'Fraud Check step' },
    { source: 'BP-02', target: 'PS-05', type: 'contains', label: 'Pick & Pack step' },
    { source: 'BP-02', target: 'PS-06', type: 'contains', label: 'Ship & Track step' },
    { source: 'BP-03', target: 'PS-07', type: 'contains', label: 'Create Listing step' },
    { source: 'BP-03', target: 'PS-08', type: 'contains', label: 'Set Pricing step' },
    { source: 'BP-04', target: 'PS-09', type: 'contains', label: 'Define Audience step' },
    { source: 'BP-04', target: 'PS-10', type: 'contains', label: 'Launch & Monitor step' },

    // Step sequence
    { source: 'PS-01', target: 'PS-02', type: 'linked_to', label: 'Browse then add to cart' },
    { source: 'PS-02', target: 'PS-03', type: 'linked_to', label: 'Cart then checkout' },
    { source: 'PS-03', target: 'PS-04', type: 'linked_to', label: 'Checkout triggers fraud check' },
    { source: 'PS-05', target: 'PS-06', type: 'linked_to', label: 'Pack then ship' },
    { source: 'PS-07', target: 'PS-08', type: 'linked_to', label: 'List then set pricing' },
    { source: 'PS-09', target: 'PS-10', type: 'linked_to', label: 'Audience then launch' },

    // Users → steps
    { source: 'U-01', target: 'PS-01', type: 'performs', label: 'Shopper searches & browses' },
    { source: 'U-01', target: 'PS-02', type: 'performs', label: 'Shopper adds to cart' },
    { source: 'U-01', target: 'PS-03', type: 'performs', label: 'Shopper checks out' },
    { source: 'U-02', target: 'PS-07', type: 'performs', label: 'Merchandiser creates listings' },
    { source: 'U-02', target: 'PS-08', type: 'performs', label: 'Merchandiser sets pricing' },
    { source: 'U-03', target: 'PS-05', type: 'performs', label: 'Staff picks and packs' },
    { source: 'U-03', target: 'PS-06', type: 'performs', label: 'Staff ships orders' },
    { source: 'U-04', target: 'PS-09', type: 'performs', label: 'Marketing defines audience' },
    { source: 'U-04', target: 'PS-10', type: 'performs', label: 'Marketing launches campaign' },
    { source: 'U-05', target: 'PS-04', type: 'performs', label: 'Fraud analyst reviews checks' },

    // Steps → capabilities
    { source: 'PS-01', target: 'BC-01', type: 'realized_by', label: 'Search uses Recommendations' },
    { source: 'PS-03', target: 'BC-03', type: 'realized_by', label: 'Checkout uses Dynamic Pricing' },
    { source: 'PS-04', target: 'BC-04', type: 'realized_by', label: 'Fraud check uses Fraud Detection' },
    { source: 'PS-05', target: 'BC-02', type: 'realized_by', label: 'Picking uses Inventory Visibility' },
    { source: 'PS-08', target: 'BC-03', type: 'realized_by', label: 'Pricing rules use Dynamic Pricing' },
    { source: 'PS-07', target: 'BC-05', type: 'realized_by', label: 'Listing uses Multi-Channel' },

    // Capabilities → org/app
    { source: 'BC-01', target: 'AP-01', type: 'supported_by', label: 'Recs powered by Storefront' },
    { source: 'BC-02', target: 'AP-03', type: 'supported_by', label: 'Inventory via OMS' },
    { source: 'BC-03', target: 'AP-02', type: 'supported_by', label: 'Pricing via Catalog Manager' },
    { source: 'BC-04', target: 'AP-04', type: 'supported_by', label: 'Fraud via FraudShield' },
    { source: 'BC-05', target: 'OU-02', type: 'managed_by', label: 'Multi-Channel by Digital Experience' },
    { source: 'BC-01', target: 'OU-02', type: 'managed_by', label: 'Recs owned by Digital Exp' },
    { source: 'BC-02', target: 'OU-03', type: 'managed_by', label: 'Inventory by Fulfillment' },
    { source: 'BC-04', target: 'OU-04', type: 'managed_by', label: 'Fraud by Trust & Safety' },
    { source: 'BC-03', target: 'OU-01', type: 'managed_by', label: 'Pricing by Merchandising' },

    // Apps → systems
    { source: 'AP-01', target: 'SY-01', type: 'includes', label: 'Storefront includes Search engine' },
    { source: 'AP-01', target: 'SY-02', type: 'includes', label: 'Storefront includes Payment' },
    { source: 'AP-02', target: 'SY-03', type: 'includes', label: 'Catalog includes Pricing Engine' },
    { source: 'AP-03', target: 'SY-04', type: 'includes', label: 'OMS includes Shipping Service' },
    { source: 'AP-03', target: 'SY-05', type: 'includes', label: 'OMS includes Notification Hub' },

    // Systems → data stores
    { source: 'SY-01', target: 'DS-03', type: 'stores_in', label: 'Search reads Behavior Stream' },
    { source: 'SY-01', target: 'DS-01', type: 'stores_in', label: 'Search indexes Product DB' },
    { source: 'SY-02', target: 'DS-02', type: 'stores_in', label: 'Payment writes to Order DB' },
    { source: 'SY-03', target: 'DS-01', type: 'stores_in', label: 'Pricing reads/writes Product DB' },
    { source: 'SY-04', target: 'DS-02', type: 'stores_in', label: 'Shipping updates Order DB' },
    { source: 'DS-01', target: 'DS-04', type: 'flows_to', label: 'Products flow to Data Lake' },
    { source: 'DS-02', target: 'DS-04', type: 'flows_to', label: 'Orders flow to Data Lake' },
    { source: 'DS-03', target: 'DS-04', type: 'flows_to', label: 'Behavior flows to Data Lake' },

    // Steps ↔ Information
    { source: 'PS-01', target: 'IN-02', type: 'consumes', label: 'Search reads customer profile' },
    { source: 'PS-03', target: 'IN-03', type: 'produces', label: 'Checkout creates order record' },
    { source: 'PS-04', target: 'IN-05', type: 'produces', label: 'Fraud check produces signals' },
    { source: 'PS-07', target: 'IN-01', type: 'produces', label: 'Listing creates catalog entry' },
    { source: 'PS-06', target: 'IN-03', type: 'consumes', label: 'Shipping reads order record' },
    { source: 'PS-10', target: 'IN-04', type: 'produces', label: 'Campaign produces analytics' },

    // Information → data stores
    { source: 'IN-01', target: 'DS-01', type: 'stores_in', label: 'Catalog in Product DB' },
    { source: 'IN-02', target: 'DS-04', type: 'stores_in', label: 'Profiles in Data Lake' },
    { source: 'IN-03', target: 'DS-02', type: 'stores_in', label: 'Orders in Transaction DB' },
    { source: 'IN-04', target: 'DS-04', type: 'stores_in', label: 'Analytics in Data Lake' },
    { source: 'IN-05', target: 'DS-02', type: 'stores_in', label: 'Fraud signals in Order DB' },

    // GAP: OU-05 Growth Marketing has no capability link (intentional)
    // GAP: AP-05 CampaignStudio has no systems (intentional)
    // GAP: BC-05 has no app support (intentional)
  ],

  events: [
    { id: 'EV-01', name: 'Customer Purchase', path: ['U-01','PS-01','BC-01','SY-01','DS-03','IN-02','PS-02','DS-05','PS-03','BC-03','SY-02','IN-03','DS-02','PS-04','BC-04','IN-05','PS-05','BC-02','SY-04','PS-06','SY-05','DS-04','IN-04'] },
    { id: 'EV-02', name: 'New Product Launch', path: ['U-02','PS-07','BC-05','IN-01','DS-01','PS-08','BC-03','SY-03','AP-02','U-04','PS-09','PS-10','AP-05','IN-04','DS-04'] },
    { id: 'EV-03', name: 'Fraud Alert', path: ['U-01','PS-03','PS-04','BC-04','AP-04','IN-05','DS-02','U-05'] },
  ],
};
