// Admin Layout Manager
class AdminLayout {
  constructor() {
    this.currentPage = this.getCurrentPage();
    this.loadComponents();
  }

  getCurrentPage() {
    // Use stored page name if available
    if (window.adminCurrentPage) {
      return window.adminCurrentPage;
    }
    
    const path = window.location.pathname;
    const filename = path.split('/').pop().replace('.html', '');
    return filename || 'dashboard';
  }

  async loadComponents() {
    try {
      // Load sidebar
      const sidebarResponse = await fetch('./components/sidebar.html');
      const sidebarHtml = await sidebarResponse.text();
      document.getElementById('admin-sidebar').innerHTML = sidebarHtml;

      // Load header
      const headerResponse = await fetch('./components/header.html');
      const headerHtml = await headerResponse.text();
      document.getElementById('admin-header').innerHTML = headerHtml;

      // Initialize after components are loaded
      this.initializeLayout();
    } catch (error) {
      console.error('Error loading admin components:', error);
    }
  }

  initializeLayout() {
    // Set active navigation
    this.setActiveNav();
    
    // Set page title
    this.setPageTitle();
    
    // Initialize sidebar functionality
    this.initializeSidebar();
  }

  setActiveNav() {
    // Remove active class from all nav items
    const navItems = document.querySelectorAll('[id^="nav-"]');
    navItems.forEach(item => {
      item.classList.remove('text-green-500', 'bg-green-50');
      item.classList.add('text-gray-600');
    });

    // Set active nav item
    const activeNav = document.getElementById(`nav-${this.currentPage}`);
    if (activeNav) {
      activeNav.classList.remove('text-gray-600');
      activeNav.classList.add('text-green-500', 'bg-green-50');
    }
  }

  setPageTitle() {
    const pageTitles = {
      'dashboard': 'Admin Dashboard',
      'employees': 'Employee Management',
      'projects': 'Project Management',
      'profile': 'Admin Profile',
      'add-employee': 'Add Employee',
      'edit-employee': 'Edit Employee',
      'employee-detail': 'Employee Details',
      'create-project': 'Create Project',
      'edit-project': 'Edit Project',
      'project-detail': 'Project Details'
    };

    const title = pageTitles[this.currentPage] || 'Admin Panel';
    const titleElement = document.getElementById('page-title');
    if (titleElement) {
      titleElement.textContent = title;
    }
    
    // Also update document title
    document.title = `${title} | Council Approval AI-PPA`;
  }

  initializeSidebar() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebar-close');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if (!sidebarToggle || !sidebar) return;

    const openSidebar = () => {
      sidebar.classList.remove('-translate-x-full');
      sidebarOverlay.classList.remove('hidden');
    };

    const closeSidebar = () => {
      sidebar.classList.add('-translate-x-full');
      sidebarOverlay.classList.add('hidden');
    };

    sidebarToggle.addEventListener('click', openSidebar);
    sidebarClose?.addEventListener('click', closeSidebar);
    sidebarOverlay?.addEventListener('click', closeSidebar);

    // Close sidebar when clicking on main content on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth < 1024) {
        if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
          closeSidebar();
        }
      }
    });
  }
}

// Global function for manual initialization
function initializeAdminLayout(pageName) {
  // Store the page name for navigation highlighting
  if (pageName) {
    window.adminCurrentPage = pageName;
  }
  
  // Create new AdminLayout instance
  new AdminLayout();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new AdminLayout();
});
