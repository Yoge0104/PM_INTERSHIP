// PM Internship Scheme - Smart Allocation Engine JavaScript

// Sample Data
const sampleData = {
  candidates: [
    {
      id: "CAND_001",
      name: "Rahul Kumar", 
      age: 23,
      location: "Maharashtra",
      education: "Graduate",
      skills: ["Python", "Excel", "Communication"],
      category: "General",
      score: 0.867,
      status: "Allocated"
    },
    {
      id: "CAND_002", 
      name: "Priya Sharma",
      age: 22,
      location: "Karnataka", 
      education: "Diploma",
      skills: ["Java", "Digital Marketing", "Leadership"],
      category: "EWS",
      score: 0.798,
      status: "Allocated"
    },
    {
      id: "CAND_003",
      name: "Arjun Singh",
      age: 24,
      location: "Uttar Pradesh",
      education: "Graduate", 
      skills: ["Data Analysis", "SQL", "Problem Solving"],
      category: "OBC",
      score: 0.891,
      status: "Allocated"
    },
    {
      id: "CAND_004",
      name: "Meera Patel",
      age: 21,
      location: "Gujarat",
      education: "ITI",
      skills: ["AutoCAD", "Mechanical", "Teamwork"], 
      category: "SC",
      score: 0.634,
      status: "Pending"
    }
  ],
  companies: [
    {
      id: "COMP_001",
      name: "TCS",
      sector: "Information Technology",
      positions: 18,
      requirements: ["Python", "Java", "Communication"],
      location: "Bangalore",
      applications: 156
    },
    {
      id: "COMP_002", 
      name: "HDFC Bank",
      sector: "Banking & Finance",
      positions: 15,
      requirements: ["Excel", "Finance", "Customer Service"],
      location: "Mumbai", 
      applications: 98
    },
    {
      id: "COMP_003",
      name: "Reliance Industries", 
      sector: "Oil & Gas",
      positions: 20,
      requirements: ["Engineering", "Safety", "Operations"],
      location: "Gujarat",
      applications: 134
    }
  ],
  allocationStats: {
    totalCandidates: 10000,
    totalPositions: 125000,
    successfulAllocations: 89500,
    allocationRate: 89.5,
    categoryDistribution: {
      "Merit": 38.3,
      "OBC": 27.7, 
      "SC": 14.9,
      "ST": 8.5,
      "EWS": 10.6
    },
    sectorDistribution: {
      "IT": 25,
      "Banking": 18,
      "Manufacturing": 15,
      "Healthcare": 12,
      "Others": 30
    }
  },
  scoringWeights: {
    skillMatch: 30,
    educationMatch: 25,
    locationPreference: 20, 
    sectorInterest: 15,
    affirmativeActionBoost: 10
  }
};

// Current user state
let currentUser = {
  role: null,
  data: null
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Show landing page by default
  showLandingPage();
  
  // Add event listeners
  setupEventListeners();
}

function setupEventListeners() {
  // Form submissions
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', handleFormSubmit);
  });
  
  // Add some sample interaction handlers
  document.addEventListener('click', function(e) {
    if (e.target.matches('.btn--primary') && e.target.textContent.includes('Apply')) {
      showToast('Application submitted successfully!', 'success');
    }
    
    if (e.target.matches('.btn--outline') && e.target.textContent.includes('Select')) {
      showToast('Candidate selected for interview', 'success');
    }
  });
}

// Navigation Functions
function showRoleSelection() {
  document.getElementById('roleModal').classList.remove('hidden');
}

function hideRoleSelection() {
  document.getElementById('roleModal').classList.add('hidden');
}

function selectRole(role) {
  currentUser.role = role;
  hideRoleSelection();
  
  // Hide all sections
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('candidateDashboard').classList.add('hidden');
  document.getElementById('companyDashboard').classList.add('hidden');
  document.getElementById('adminDashboard').classList.add('hidden');
  
  // Show selected dashboard
  switch(role) {
    case 'candidate':
      showCandidateDashboard();
      break;
    case 'company':
      showCompanyDashboard();
      break;
    case 'admin':
      showAdminDashboard();
      break;
  }
}

function showLandingPage() {
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('candidateDashboard').classList.add('hidden');
  document.getElementById('companyDashboard').classList.add('hidden');
  document.getElementById('adminDashboard').classList.add('hidden');
}

// Dashboard Functions
function showCandidateDashboard() {
  document.getElementById('candidateDashboard').classList.remove('hidden');
  populateCandidateData();
  showTab('candidate', 'profile');
}

function showCompanyDashboard() {
  document.getElementById('companyDashboard').classList.remove('hidden');
  populateCompanyData();
  showTab('company', 'overview');
  
  // Initialize company charts
  setTimeout(() => {
    initializeCompanyCharts();
  }, 100);
}

function showAdminDashboard() {
  document.getElementById('adminDashboard').classList.remove('hidden');
  populateAdminData();
  showTab('admin', 'overview');
  
  // Initialize admin charts
  setTimeout(() => {
    initializeAdminCharts();
  }, 100);
}

// Tab Management
function showTab(dashboard, tabName) {
  // Hide all tab contents for this dashboard
  document.querySelectorAll(`#${dashboard}Dashboard .tab-content`).forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Remove active class from all tab buttons
  document.querySelectorAll(`#${dashboard}Dashboard .tab-btn`).forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab content
  document.getElementById(`${dashboard}-${tabName}`).classList.add('active');
  
  // Add active class to selected tab button
  event.target.classList.add('active');
}

// Data Population Functions
function populateCandidateData() {
  const candidate = sampleData.candidates[0]; // Use first candidate as current user
  
  // Update candidate name
  document.getElementById('candidateName').textContent = candidate.name;
  
  // Populate matches
  populateCandidateMatches();
}

function populateCandidateMatches() {
  const matchesContainer = document.getElementById('candidateMatches');
  const companies = sampleData.companies;
  
  matchesContainer.innerHTML = '';
  
  companies.forEach((company, index) => {
    const matchScore = (0.8 + Math.random() * 0.15).toFixed(3); // Random score between 0.8-0.95
    
    const matchCard = document.createElement('div');
    matchCard.className = 'match-card';
    
    matchCard.innerHTML = `
      <div class="match-header">
        <div class="company-info">
          <h4>${company.name} - Software Development Intern</h4>
          <p>${company.location}, ${company.sector}</p>
        </div>
        <div class="match-score">
          <span class="score-value">${(matchScore * 100).toFixed(1)}%</span>
          <span class="score-label">Match Score</span>
        </div>
      </div>
      
      <div class="match-details">
        <h5>Requirements</h5>
        <div class="requirements-list">
          ${company.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
        </div>
        
        <div class="score-breakdown">
          <div class="score-item">
            <span class="value">${(Math.random() * 40 + 60).toFixed(0)}%</span>
            <span class="label">Skill Match</span>
          </div>
          <div class="score-item">
            <span class="value">${(Math.random() * 30 + 70).toFixed(0)}%</span>
            <span class="label">Education</span>
          </div>
          <div class="score-item">
            <span class="value">${(Math.random() * 25 + 75).toFixed(0)}%</span>
            <span class="label">Location</span>
          </div>
          <div class="score-item">
            <span class="value">${(Math.random() * 35 + 65).toFixed(0)}%</span>
            <span class="label">Sector Interest</span>
          </div>
        </div>
        
        <button class="btn btn--primary" onclick="applyToInternship('${company.id}')">
          Apply Now
        </button>
      </div>
    `;
    
    matchesContainer.appendChild(matchCard);
  });
}

function populateCompanyData() {
  populateCompanyCandidates();
}

function populateCompanyCandidates() {
  const candidatesContainer = document.getElementById('companyCandidates');
  const candidates = sampleData.candidates;
  
  candidatesContainer.innerHTML = '';
  
  candidates.forEach(candidate => {
    const candidateCard = document.createElement('div');
    candidateCard.className = 'candidate-card';
    
    candidateCard.innerHTML = `
      <div class="candidate-info">
        <h4>${candidate.name}</h4>
        <div class="candidate-details">${candidate.age} years • ${candidate.location} • ${candidate.education}</div>
        <div class="candidate-details">Category: ${candidate.category}</div>
        <div class="candidate-skills">
          ${candidate.skills.map(skill => `<span class="candidate-skill">${skill}</span>`).join('')}
        </div>
      </div>
      
      <div class="candidate-actions">
        <div class="candidate-score">${(candidate.score * 100).toFixed(1)}%</div>
        <button class="btn btn--outline btn--sm" onclick="selectCandidate('${candidate.id}')">
          Select
        </button>
      </div>
    `;
    
    candidatesContainer.appendChild(candidateCard);
  });
}

function populateAdminData() {
  // Admin data is mostly static and populated via HTML
  // Dynamic content will be handled by charts
}

// Chart Initialization Functions
function initializeCompanyCharts() {
  // Application Trends Chart
  const ctx1 = document.getElementById('applicationTrendsChart').getContext('2d');
  new Chart(ctx1, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Applications Received',
        data: [45, 52, 48, 65, 78, 85],
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // Skill Distribution Chart
  const ctx2 = document.getElementById('skillDistributionChart').getContext('2d');
  new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Programming', 'Communication', 'Analytics', 'Design', 'Others'],
      datasets: [{
        data: [35, 25, 20, 15, 5],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });

  // Application Sources Chart
  const ctx3 = document.getElementById('applicationSourcesChart').getContext('2d');
  new Chart(ctx3, {
    type: 'bar',
    data: {
      labels: ['Website', 'Campus', 'Referral', 'Social Media'],
      datasets: [{
        data: [45, 30, 15, 10],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function initializeAdminCharts() {
  // Allocation Performance Chart
  const ctx1 = document.getElementById('allocationPerformanceChart').getContext('2d');
  new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: [
        {
          label: 'Successful Allocations',
          data: [22000, 23500, 24200, 19800],
          backgroundColor: '#1FB8CD'
        },
        {
          label: 'Pending Applications',
          data: [2800, 2100, 1900, 2350],
          backgroundColor: '#FFC185'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // Category Distribution Chart
  const ctx2 = document.getElementById('categoryDistributionChart').getContext('2d');
  new Chart(ctx2, {
    type: 'pie',
    data: {
      labels: ['Merit', 'OBC', 'SC', 'ST', 'EWS'],
      datasets: [{
        data: [38.3, 27.7, 14.9, 8.5, 10.6],
        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

// Interactive Functions
function applyToInternship(companyId) {
  showToast('Application submitted successfully! You will be notified about the selection.', 'success');
}

function selectCandidate(candidateId) {
  showToast('Candidate has been shortlisted for the next round.', 'success');
}

function runAllocation() {
  showToast('AI Allocation process started. This may take a few minutes...', 'info');
  
  // Simulate allocation process
  setTimeout(() => {
    showToast('Allocation completed successfully! 8,950 candidates allocated.', 'success');
    
    // Update allocation results
    const successCount = document.querySelector('.result-item:nth-child(2) .value');
    if (successCount) {
      successCount.textContent = '8,950 candidates';
    }
  }, 3000);
}

// Utility Functions
function handleFormSubmit(e) {
  e.preventDefault();
  showToast('Form submitted successfully!', 'success');
}

function showToast(message, type = 'success') {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  // Create new toast
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // Hide toast after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
  // ESC key to close modals
  if (e.key === 'Escape') {
    hideRoleSelection();
  }
  
  // Tab navigation enhancement
  if (e.key === 'Tab') {
    // Add focus styles for better accessibility
    document.body.classList.add('keyboard-navigation');
  }
});

document.addEventListener('mousedown', function() {
  document.body.classList.remove('keyboard-navigation');
});

// Simulate real-time updates
function simulateRealTimeUpdates() {
  setInterval(() => {
    // Update application counts randomly
    const applicationCounts = document.querySelectorAll('.stat-card h3');
    applicationCounts.forEach(count => {
      if (count.textContent.includes('156')) {
        const newCount = 156 + Math.floor(Math.random() * 5);
        count.textContent = newCount;
      }
    });
  }, 10000); // Update every 10 seconds
}

// Initialize real-time updates
setTimeout(simulateRealTimeUpdates, 5000);

// Add search functionality for better UX
function setupSearch() {
  const searchInputs = document.querySelectorAll('input[type="search"]');
  
  searchInputs.forEach(input => {
    input.addEventListener('input', function(e) {
      const query = e.target.value.toLowerCase();
      const searchableItems = document.querySelectorAll('.candidate-card, .match-card');
      
      searchableItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// Enhanced form validation
function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.classList.add('error');
      isValid = false;
    } else {
      field.classList.remove('error');
    }
  });
  
  return isValid;
}

// Add loading states for better UX
function showLoading(element) {
  element.classList.add('loading');
  element.disabled = true;
}

function hideLoading(element) {
  element.classList.remove('loading');
  element.disabled = false;
}

// Export functionality for reports
function exportData(format = 'csv') {
  showToast(`Exporting data in ${format.toUpperCase()} format...`, 'info');
  
  setTimeout(() => {
    showToast(`Data exported successfully!`, 'success');
  }, 2000);
}

// Add print functionality
function printReport() {
  window.print();
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', function() {
  setupSearch();
  
  // Add print button functionality
  document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.includes('Generate Report')) {
      btn.addEventListener('click', function() {
        showToast('Generating report...', 'info');
        setTimeout(() => {
          showToast('Report generated successfully!', 'success');
        }, 2000);
      });
    }
  });
});

// Performance monitoring
let performanceMetrics = {
  pageLoadTime: 0,
  interactionCount: 0,
  errorCount: 0
};

// Track page load time
window.addEventListener('load', function() {
  performanceMetrics.pageLoadTime = performance.now();
});

// Track user interactions
document.addEventListener('click', function() {
  performanceMetrics.interactionCount++;
});

// Global error handling
window.addEventListener('error', function(e) {
  performanceMetrics.errorCount++;
  console.error('Application error:', e.error);
});

// Accessibility enhancements
function enhanceAccessibility() {
  // Add ARIA labels to interactive elements
  document.querySelectorAll('.btn').forEach(btn => {
    if (!btn.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', btn.textContent.trim());
    }
  });
  
  // Add focus indicators
  document.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', enhanceAccessibility);