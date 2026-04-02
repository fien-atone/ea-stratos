// ── Entity type definitions, colors, layer structure ──

export const ENTITY_TYPES = {
  user:                { label: 'User / Actor',         color: '#64b5f6' },
  business_process:    { label: 'Business Process',     color: '#f9a825' },
  process_step:        { label: 'Process Step',         color: '#ffb74d' },
  business_capability: { label: 'Business Capability',  color: '#66bb6a' },
  organization_unit:   { label: 'Organization Unit',    color: '#7e57c2' },
  application:         { label: 'Application',          color: '#ef5350' },
  system:              { label: 'System / Service',     color: '#ec407a' },
  data_store:          { label: 'Data Store',           color: '#ff7043' },
  information:         { label: 'Information / Data',   color: '#26c6da' },
};

// Main horizontal layers (top to bottom)
// process_step is rendered INSIDE its parent business_process
// data_store is rendered on the same layer as information
export const LAYERS = [
  { id: 'user',                label: 'Users & Actors',         color: '#64b5f6', group: 'business' },
  { id: 'business_process',    label: 'Business Processes',     color: '#f9a825', group: 'business' },
  // process_step: not a standalone layer — rendered inside process bubbles
  { id: 'business_capability', label: 'Business Capabilities',  color: '#66bb6a', group: 'capability' },
  { id: 'organization_unit',   label: 'Organization Structure', color: '#7e57c2', group: 'organization' },
  { id: 'application',         label: 'Applications',           color: '#ef5350', group: 'technology' },
  { id: 'system',              label: 'Systems & Services',     color: '#ec407a', group: 'technology' },
  { id: 'info_data',           label: 'Information & Data',     color: '#26c6da', group: 'data',
    // This layer merges information + data_store entities
    types: ['information', 'data_store'] },
];

export const LAYER_GROUPS = {
  business:     { label: 'Business Layer',      color: '#ffd54f' },
  capability:   { label: 'Capability Layer',    color: '#81c784' },
  organization: { label: 'Organization Layer',  color: '#b39ddb' },
  technology:   { label: 'Technology Layer',    color: '#ef9a9a' },
  data:         { label: 'Data Layer',          color: '#80deea' },
};

// Sphere radii — outer to inner
export const SPHERE_RADII = {
  user: 68,
  business_process: 60,
  business_capability: 48,
  organization_unit: 40,
  application: 32,
  system: 25,
  data_store: 16,
  information: 16,  // same shell as data_store
};

export const REL_COLORS = {
  performs:      '#64b5f6',
  contains:     '#ffd54f',
  linked_to:    '#ffb74d',
  realized_by:  '#66bb6a',
  managed_by:   '#7e57c2',
  supported_by: '#ef5350',
  includes:     '#ec407a',
  stores_in:    '#ff7043',
  flows_to:     '#26c6da',
  produces:     '#81c784',
  consumes:     '#90caf9',
  owns:         '#b39ddb',
  depends_on:   '#f9a825',
};
