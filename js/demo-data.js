/**
 * Demo data for Biopharmaceutical Development Intelligence MVP
 * No database - all data is predefined for demo purposes
 */

const DEMO_DATA = {
  users: [
    { id: 'u1', username: 'admin', password: 'admin', name: 'Admin User', role: 'admin', orgId: 'org1' },
    { id: 'u2', username: 'scientist', password: 'demo', name: 'Dr. Jane Smith', role: 'scientist', orgId: 'org1' },
    { id: 'u3', username: 'regulatory', password: 'demo', name: 'Mike Johnson', role: 'regulatory', orgId: 'org1' }
  ],

  organizations: [
    { id: 'org1', name: 'BioPharm Innovations Inc.', programs: 3, members: 12 },
    { id: 'org2', name: 'NexGen Therapeutics', programs: 2, members: 8 },
    { id: 'org3', name: 'CellTech Solutions', programs: 1, members: 5 }
  ],

  programs: [
    { id: 'p1', name: 'BIO-101 Monoclonal Antibody', phase: 'Phase 2', status: 'active', orgId: 'org1', progress: 68 },
    { id: 'p2', name: 'BIO-102 Gene Therapy', phase: 'Pre-IND', status: 'active', orgId: 'org1', progress: 35 },
    { id: 'p3', name: 'BIO-103 mRNA Vaccine', phase: 'Phase 1', status: 'planning', orgId: 'org1', progress: 22 }
  ],

  cmcMilestones: [
    { id: 'm1', programId: 'p1', category: 'Drug Substance', task: 'Cell line development', status: 'completed', dueDate: '2024-01-15' },
    { id: 'm2', programId: 'p1', category: 'Drug Substance', task: 'Upstream process optimization', status: 'completed', dueDate: '2024-03-20' },
    { id: 'm3', programId: 'p1', category: 'Drug Substance', task: 'Purification process validation', status: 'in-progress', dueDate: '2025-06-30' },
    { id: 'm4', programId: 'p1', category: 'Drug Product', task: 'Formulation development', status: 'in-progress', dueDate: '2025-08-15' },
    { id: 'm5', programId: 'p1', category: 'Analytical', task: 'Stability study initiation', status: 'pending', dueDate: '2025-09-01' },
    { id: 'm6', programId: 'p2', category: 'Drug Substance', task: 'Vector design & construction', status: 'completed', dueDate: '2024-02-28' },
    { id: 'm7', programId: 'p2', category: 'Drug Product', task: 'Fill-finish process development', status: 'pending', dueDate: '2025-12-01' }
  ],

  complianceScores: [
    { programId: 'p1', framework: 'ICH Q7', score: 92, status: 'compliant', lastReview: '2025-02-15' },
    { programId: 'p1', framework: 'ICH Q11', score: 88, status: 'compliant', lastReview: '2025-02-15' },
    { programId: 'p1', framework: 'FDA 21 CFR Part 211', score: 85, status: 'compliant', lastReview: '2025-01-20' },
    { programId: 'p1', framework: 'EMA Annex 1', score: 78, status: 'needs-review', lastReview: '2024-11-10' },
    { programId: 'p2', framework: 'ICH Q7', score: 65, status: 'needs-review', lastReview: '2025-01-05' },
    { programId: 'p2', framework: 'FDA 21 CFR Part 211', score: 58, status: 'action-required', lastReview: '2024-12-01' }
  ],

  auditLog: [
    { id: 'a1', userId: 'u1', action: 'Login', timestamp: '2025-03-17T09:15:00', details: 'User logged in' },
    { id: 'a2', userId: 'u2', action: 'CMC Update', timestamp: '2025-03-16T14:30:00', details: 'Updated purification milestone status' },
    { id: 'a3', userId: 'u3', action: 'Compliance Review', timestamp: '2025-03-16T11:00:00', details: 'Reviewed ICH Q11 compliance' },
    { id: 'a4', userId: 'u1', action: 'Program Created', timestamp: '2025-03-15T10:00:00', details: 'Added BIO-103 to pipeline' }
  ]
};
