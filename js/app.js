/**
 * Biopharmaceutical Development Intelligence - Main App
 */

(function() {
  'use strict';

  const sections = ['dashboard', 'cmc', 'compliance', 'organizations', 'audit'];
  const titles = {
    dashboard: 'Dashboard',
    cmc: 'CMC Development Navigator',
    compliance: 'Regulatory Compliance',
    organizations: 'Organizations',
    audit: 'Audit Trail'
  };

  let currentUser = null;

  function init() {
    currentUser = JSON.parse(sessionStorage.getItem('user'));
    if (!currentUser) {
      window.location.href = 'index.html';
      return;
    }

    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role;

    document.getElementById('btnLogout').addEventListener('click', logout);

    document.querySelectorAll('.sidebar-nav a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.dataset.section;
        if (section) showSection(section);
      });
    });

    showSection('dashboard');
    renderDashboard();
    renderCMC();
    renderCompliance();
    renderOrganizations();
    renderAudit();
    setupCMCFilters();
  }

  function showSection(sectionId) {
    sections.forEach(id => {
      const el = document.getElementById('section-' + id);
      document.querySelector(`[data-section="${id}"]`).classList.toggle('active', id === sectionId);
      if (el) el.style.display = id === sectionId ? 'block' : 'none';
    });
    document.getElementById('pageTitle').textContent = titles[sectionId] || 'Dashboard';
  }

  function logout() {
    sessionStorage.removeItem('user');
    window.location.href = 'index.html';
  }

  function renderDashboard() {
    const programs = DEMO_DATA.programs;
    const completed = DEMO_DATA.cmcMilestones.filter(m => m.status === 'completed').length;
    const total = DEMO_DATA.cmcMilestones.length;
    const avgScore = DEMO_DATA.complianceScores.length
      ? Math.round(DEMO_DATA.complianceScores.reduce((a, c) => a + c.score, 0) / DEMO_DATA.complianceScores.length)
      : 0;

    document.getElementById('statPrograms').textContent = programs.length;
    document.getElementById('statMilestones').textContent = completed + ' / ' + total;
    document.getElementById('statOrgs').textContent = DEMO_DATA.organizations.length;
    document.getElementById('statCompliance').textContent = avgScore + '%';

    const list = document.getElementById('programList');
    list.innerHTML = programs.map(p => `
        <li class="program-item slide-in">
          <div class="program-info">
            <h4>${p.name}</h4>
            <span>${p.phase} • ${p.status}</span>
          </div>
          <div class="progress-bar-wrap">
            <div class="progress-bar" style="width:${p.progress}%"></div>
          </div>
        </li>
    `).join('');
  }

  function renderCMC() {
    const programs = DEMO_DATA.programs;
    const select = document.getElementById('cmcProgramFilter');
    select.innerHTML = '<option value="">All Programs</option>' +
      programs.map(p => `<option value="${p.id}">${p.name}</option>`).join('');

    const tbody = document.getElementById('cmcTableBody');
    const programId = document.getElementById('cmcProgramFilter').value;
    const category = document.getElementById('cmcCategoryFilter').value;

    let items = DEMO_DATA.cmcMilestones;
    if (programId) items = items.filter(m => m.programId === programId);
    if (category) items = items.filter(m => m.category === category);

    tbody.innerHTML = items.map(m => {
      const prog = programs.find(p => p.id === m.programId);
      return `
        <tr class="slide-in">
          <td data-label="Program">${prog ? prog.name : m.programId}</td>
          <td data-label="Category">${m.category}</td>
          <td data-label="Task">${m.task}</td>
          <td data-label="Status"><span class="status-badge ${m.status.replace(' ', '-')}">${m.status}</span></td>
          <td data-label="Due Date">${m.dueDate}</td>
        </tr>
      `;
    }).join('');
  }

  function renderCompliance() {
    const programs = DEMO_DATA.programs;
    const grid = document.getElementById('complianceGrid');
    grid.innerHTML = DEMO_DATA.complianceScores.map(c => {
      const prog = programs.find(p => p.id === c.programId);
      return `
        <div class="compliance-item slide-in">
          <div>
            <div class="compliance-framework">${c.framework}</div>
            <div class="compliance-program">${prog ? prog.name : c.programId}</div>
          </div>
          <div class="score-circle ${c.status.replace(' ', '-')}">${c.score}</div>
        </div>
      `;
    }).join('');
  }

  function renderOrganizations() {
    const grid = document.getElementById('orgGrid');
    grid.innerHTML = DEMO_DATA.organizations.map(o => `
      <div class="org-card slide-in">
        <h4>${o.name}</h4>
        <div class="meta">${o.programs} programs • ${o.members} members</div>
      </div>
    `).join('');
  }

  function renderAudit() {
    const list = document.getElementById('auditList');
    const users = DEMO_DATA.users;
    list.innerHTML = DEMO_DATA.auditLog.map(a => {
      const user = users.find(u => u.id === a.userId);
      const time = new Date(a.timestamp).toLocaleString();
      return `
        <li class="audit-item slide-in">
          <span class="audit-time">${time}</span>
          <div>
            <span class="audit-action">${a.action}</span>
            <span class="audit-details"> — ${a.details}</span>
            ${user ? `<div class="audit-details">${user.name}</div>` : ''}
          </div>
        </li>
      `;
    }).join('');
  }

  function setupCMCFilters() {
    document.getElementById('cmcProgramFilter').addEventListener('change', renderCMC);
    document.getElementById('cmcCategoryFilter').addEventListener('change', renderCMC);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
