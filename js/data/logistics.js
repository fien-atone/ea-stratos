export default {
  name: 'Delivery Logistics',
  entities: [
    // ── Users / Actors ──
    { id: 'U-01', name: 'Dispatch Manager',    type: 'user', description: 'Oversees daily dispatch operations, assigns drivers to routes.' },
    { id: 'U-02', name: 'Delivery Driver',     type: 'user', description: 'Performs last-mile deliveries, captures proof of delivery.' },
    { id: 'U-03', name: 'Warehouse Operator',  type: 'user', description: 'Handles package receiving, sorting, and loading.' },
    { id: 'U-04', name: 'Customer',            type: 'user', description: 'End recipient of deliveries, tracks shipments, schedules windows.' },
    { id: 'U-05', name: 'Finance Analyst',     type: 'user', description: 'Reviews shipping costs, invoicing, carrier rate analysis.' },

    // ── Business Processes ──
    { id: 'BP-01', name: 'Order-to-Delivery',        type: 'business_process', description: 'End-to-end process from order receipt through final delivery.' },
    { id: 'BP-02', name: 'Returns & Reverse Logistics', type: 'business_process', description: 'Handling returned, damaged, or undeliverable packages.' },
    { id: 'BP-03', name: 'Fleet Maintenance Cycle',  type: 'business_process', description: 'Scheduled and reactive vehicle maintenance workflow.' },

    // ── Process Steps ──
    { id: 'PS-01', name: 'Receive Order',         type: 'process_step', description: 'Validate incoming order data, assign priority level.' },
    { id: 'PS-02', name: 'Sort & Stage',          type: 'process_step', description: 'Sort packages by destination zone, stage for loading.' },
    { id: 'PS-03', name: 'Optimize Route',        type: 'process_step', description: 'Calculate optimal multi-stop route with time windows.' },
    { id: 'PS-04', name: 'Load Vehicle',          type: 'process_step', description: 'Load packages in reverse delivery order for efficiency.' },
    { id: 'PS-05', name: 'Execute Delivery',      type: 'process_step', description: 'Drive route, deliver packages, handle exceptions.' },
    { id: 'PS-06', name: 'Capture Proof',         type: 'process_step', description: 'Collect signature, photo, or GPS confirmation.' },
    { id: 'PS-07', name: 'Initiate Return Pickup', type: 'process_step', description: 'Schedule return pickup from customer location.' },
    { id: 'PS-08', name: 'Inspect & Reclassify',  type: 'process_step', description: 'Inspect returned item, determine restock/dispose/repair.' },

    // ── Business Capabilities ──
    { id: 'BC-01', name: 'Real-Time Tracking',     type: 'business_capability', description: 'GPS-based live tracking of all vehicles and packages.' },
    { id: 'BC-02', name: 'Dynamic Route Planning',  type: 'business_capability', description: 'AI-driven route recalculation based on live conditions.' },
    { id: 'BC-03', name: 'Capacity Forecasting',    type: 'business_capability', description: 'Predict vehicle/warehouse demand from order patterns.' },
    { id: 'BC-04', name: 'SLA Enforcement',         type: 'business_capability', description: 'Monitor and enforce delivery time commitments.' },
    { id: 'BC-05', name: 'Freight Cost Optimization', type: 'business_capability', description: 'Minimize shipping cost across carriers and modes.' },

    // ── Organization Units ──
    { id: 'OU-01', name: 'Fleet Operations',      type: 'organization_unit', description: 'Manages vehicles, drivers, route assignments.' },
    { id: 'OU-02', name: 'Warehouse Division',    type: 'organization_unit', description: 'Receiving, storage, sorting, packing.' },
    { id: 'OU-03', name: 'Customer Service',      type: 'organization_unit', description: 'Inquiries, complaints, tracking support.' },
    { id: 'OU-04', name: 'Finance & Billing',     type: 'organization_unit', description: 'Invoicing, payments, cost reporting.' },

    // ── Applications ──
    { id: 'AP-01', name: 'FleetTracker Pro',  type: 'application', description: 'Fleet management with GPS, driver management, maintenance scheduling.' },
    { id: 'AP-02', name: 'WarehouseOS',       type: 'application', description: 'WMS: inventory, bin locations, pick lists, packing.' },
    { id: 'AP-03', name: 'RouteGenius',       type: 'application', description: 'AI route optimizer processing thousands of stops per minute.' },
    { id: 'AP-04', name: 'CustomerConnect',   type: 'application', description: 'Customer portal and mobile app for tracking and scheduling.' },
    { id: 'AP-05', name: 'DispatchCommand',   type: 'application', description: 'Real-time dispatch console for operations center.' },

    // ── Systems / Services ──
    { id: 'SY-01', name: 'GPS Ingestion Service',   type: 'system', description: 'Ingests GPS data from vehicle transponders every 5 seconds.' },
    { id: 'SY-02', name: 'Route Calculation Engine', type: 'system', description: 'Core optimization algorithm using OR-tools and weather data.' },
    { id: 'SY-03', name: 'Notification Service',    type: 'system', description: 'Sends SMS/push/email notifications for delivery updates.' },
    { id: 'SY-04', name: 'Billing Engine',          type: 'system', description: 'Calculates charges, generates invoices, processes payments.' },
    { id: 'SY-05', name: 'PoD Capture Service',     type: 'system', description: 'Handles photo upload, signature capture, GPS stamping.' },

    // ── Data Stores ──
    { id: 'DS-01', name: 'Shipment Database',    type: 'data_store', description: 'PostgreSQL — shipment records, statuses, history.' },
    { id: 'DS-02', name: 'Geospatial Cache',     type: 'data_store', description: 'Redis — real-time vehicle positions, route geometries.' },
    { id: 'DS-03', name: 'Document Archive',      type: 'data_store', description: 'S3 — proof-of-delivery photos, signed documents.' },
    { id: 'DS-04', name: 'Analytics Warehouse',  type: 'data_store', description: 'Snowflake — historical analytics and BI.' },

    // ── Information (cross-cutting) ──
    { id: 'IN-01', name: 'Shipment Record',       type: 'information', description: 'Core data entity: tracking #, origin, destination, status, timestamps.' },
    { id: 'IN-02', name: 'Route Plan',            type: 'information', description: 'Ordered sequence of stops with ETAs and constraints.' },
    { id: 'IN-03', name: 'Delivery Proof',        type: 'information', description: 'Signature, photo, GPS coordinates, timestamp of delivery.' },
    { id: 'IN-04', name: 'Performance Metrics',   type: 'information', description: 'On-time %, failed delivery rate, avg delivery time, SLA compliance.' },
    { id: 'IN-05', name: 'Cost & Invoice Data',   type: 'information', description: 'Carrier rates, surcharges, fuel costs, customer invoices.' },
  ],

  relationships: [
    // Process contains steps
    { source: 'BP-01', target: 'PS-01', type: 'contains', label: 'Receive Order step' },
    { source: 'BP-01', target: 'PS-02', type: 'contains', label: 'Sort & Stage step' },
    { source: 'BP-01', target: 'PS-03', type: 'contains', label: 'Optimize Route step' },
    { source: 'BP-01', target: 'PS-04', type: 'contains', label: 'Load Vehicle step' },
    { source: 'BP-01', target: 'PS-05', type: 'contains', label: 'Execute Delivery step' },
    { source: 'BP-01', target: 'PS-06', type: 'contains', label: 'Capture Proof step' },
    { source: 'BP-02', target: 'PS-07', type: 'contains', label: 'Initiate Return step' },
    { source: 'BP-02', target: 'PS-08', type: 'contains', label: 'Inspect & Reclassify step' },

    // Step sequence
    { source: 'PS-01', target: 'PS-02', type: 'linked_to', label: 'After receiving, sort packages' },
    { source: 'PS-02', target: 'PS-03', type: 'linked_to', label: 'After sorting, plan routes' },
    { source: 'PS-03', target: 'PS-04', type: 'linked_to', label: 'After routing, load vehicles' },
    { source: 'PS-04', target: 'PS-05', type: 'linked_to', label: 'After loading, drive route' },
    { source: 'PS-05', target: 'PS-06', type: 'linked_to', label: 'After delivery, capture proof' },
    { source: 'PS-07', target: 'PS-08', type: 'linked_to', label: 'After pickup, inspect item' },

    // Users perform specific steps
    { source: 'U-04', target: 'PS-01', type: 'performs', label: 'Customer submits order' },
    { source: 'U-03', target: 'PS-02', type: 'performs', label: 'Warehouse Operator sorts packages' },
    { source: 'U-01', target: 'PS-03', type: 'performs', label: 'Dispatch Manager plans routes' },
    { source: 'U-03', target: 'PS-04', type: 'performs', label: 'Warehouse Operator loads vehicles' },
    { source: 'U-02', target: 'PS-05', type: 'performs', label: 'Driver executes delivery' },
    { source: 'U-02', target: 'PS-06', type: 'performs', label: 'Driver captures proof' },
    { source: 'U-04', target: 'PS-07', type: 'performs', label: 'Customer initiates return' },
    { source: 'U-03', target: 'PS-08', type: 'performs', label: 'Warehouse inspects return' },
    { source: 'U-05', target: 'PS-06', type: 'performs', label: 'Finance reviews delivery costs' },

    // Steps realized by capabilities
    { source: 'PS-03', target: 'BC-02', type: 'realized_by', label: 'Route step uses Dynamic Route Planning' },
    { source: 'PS-05', target: 'BC-01', type: 'realized_by', label: 'Delivery tracked in real-time' },
    { source: 'PS-06', target: 'BC-04', type: 'realized_by', label: 'Proof enforces SLA' },
    { source: 'PS-01', target: 'BC-03', type: 'realized_by', label: 'Order intake feeds capacity forecasting' },
    { source: 'PS-02', target: 'BC-05', type: 'realized_by', label: 'Sorting optimizes freight cost' },

    // Capabilities managed by org units
    { source: 'BC-01', target: 'OU-01', type: 'managed_by', label: 'Tracking managed by Fleet Ops' },
    { source: 'BC-02', target: 'OU-01', type: 'managed_by', label: 'Routing managed by Fleet Ops' },
    { source: 'BC-03', target: 'OU-02', type: 'managed_by', label: 'Capacity managed by Warehouse' },
    { source: 'BC-04', target: 'OU-03', type: 'managed_by', label: 'SLA managed by Customer Service' },
    { source: 'BC-05', target: 'OU-04', type: 'managed_by', label: 'Cost optimization by Finance' },

    // Capabilities supported by apps
    { source: 'BC-01', target: 'AP-01', type: 'supported_by', label: 'Tracking via FleetTracker Pro' },
    { source: 'BC-02', target: 'AP-03', type: 'supported_by', label: 'Routing powered by RouteGenius' },
    { source: 'BC-03', target: 'AP-02', type: 'supported_by', label: 'Capacity via WarehouseOS' },
    { source: 'BC-04', target: 'AP-04', type: 'supported_by', label: 'SLA via CustomerConnect' },

    // Apps include systems
    { source: 'AP-01', target: 'SY-01', type: 'includes', label: 'FleetTracker includes GPS service' },
    { source: 'AP-03', target: 'SY-02', type: 'includes', label: 'RouteGenius includes calc engine' },
    { source: 'AP-04', target: 'SY-03', type: 'includes', label: 'CustomerConnect includes notifications' },
    { source: 'AP-05', target: 'SY-01', type: 'includes', label: 'Dispatch uses GPS service' },
    { source: 'AP-01', target: 'SY-05', type: 'includes', label: 'FleetTracker includes PoD capture' },

    // Systems store in data stores
    { source: 'SY-01', target: 'DS-02', type: 'stores_in', label: 'GPS data cached in Redis' },
    { source: 'SY-02', target: 'DS-01', type: 'stores_in', label: 'Route results in Shipment DB' },
    { source: 'SY-04', target: 'DS-01', type: 'stores_in', label: 'Billing writes to Shipment DB' },
    { source: 'SY-05', target: 'DS-03', type: 'stores_in', label: 'PoD photos in Document Archive' },
    { source: 'DS-01', target: 'DS-04', type: 'flows_to',  label: 'Shipment data flows to Warehouse' },
    { source: 'DS-02', target: 'DS-04', type: 'flows_to',  label: 'Geo data flows to Warehouse' },

    // Information stored in data stores
    { source: 'IN-01', target: 'DS-01', type: 'stores_in', label: 'Shipment records stored in DB' },
    { source: 'IN-02', target: 'DS-02', type: 'stores_in', label: 'Route plans cached in Redis' },
    { source: 'IN-03', target: 'DS-03', type: 'stores_in', label: 'Delivery proofs in archive' },
    { source: 'IN-04', target: 'DS-04', type: 'stores_in', label: 'Metrics in analytics warehouse' },
    { source: 'IN-05', target: 'DS-01', type: 'stores_in', label: 'Invoice data in shipment DB' },

    // Steps produce/consume information
    { source: 'PS-01', target: 'IN-01', type: 'produces', label: 'Receive Order creates shipment record' },
    { source: 'PS-03', target: 'IN-02', type: 'produces', label: 'Route optimization produces route plan' },
    { source: 'PS-06', target: 'IN-03', type: 'produces', label: 'Proof capture creates delivery proof' },
    { source: 'PS-05', target: 'IN-04', type: 'produces', label: 'Delivery produces performance data' },
    { source: 'PS-02', target: 'IN-05', type: 'produces', label: 'Sorting produces cost data' },
    { source: 'PS-05', target: 'IN-01', type: 'consumes', label: 'Delivery reads shipment record' },
    { source: 'PS-03', target: 'IN-01', type: 'consumes', label: 'Routing reads shipment data' },

    // GAP: BC-05 has no supporting application (intentional)
    // GAP: SY-04 Billing Engine has no parent application (intentional)
    // GAP: BP-03 Fleet Maintenance has no steps defined (intentional)
  ],

  events: [
    { id: 'EV-01', name: 'New Delivery Order', path: ['U-04','PS-01','IN-01','DS-01','PS-02','BC-05','IN-05','PS-03','BC-02','SY-02','IN-02','DS-02','PS-04','PS-05','BC-01','SY-01','IN-04','PS-06','SY-05','IN-03','DS-03','DS-04'] },
    { id: 'EV-02', name: 'Vehicle Breakdown',  path: ['U-02','PS-05','BC-01','SY-01','DS-02','AP-05','AP-01','PS-03','BC-02','SY-02','IN-02','AP-04','SY-03','U-04'] },
    { id: 'EV-03', name: 'Customer Return',    path: ['U-04','PS-07','PS-08','IN-01','DS-01','IN-04','DS-04'] },
  ],
};
