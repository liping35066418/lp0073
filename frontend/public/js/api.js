const API_BASE = 'http://localhost:8803/api';

const api = {
  async request(url, options = {}) {
    try {
      const response = await fetch(`${API_BASE}${url}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API请求失败:', error);
      throw error;
    }
  },

  async getPets(ownerId) {
    const query = ownerId ? `?ownerId=${ownerId}` : '';
    return this.request(`/pets${query}`);
  },

  async getPet(id) {
    return this.request(`/pets/${id}`);
  },

  async getPetTodayRecords(id) {
    return this.request(`/pets/${id}/today-records`);
  },

  async createRecord(data) {
    return this.request('/records', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  async updateRecord(id, data) {
    return this.request(`/records/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  async quickAction(petId, action, subAction) {
    return this.request(`/pets/${petId}/quick-action`, {
      method: 'POST',
      body: JSON.stringify({ action, subAction })
    });
  },

  async markSpecial(petId, type, note) {
    return this.request(`/pets/${petId}/mark-special`, {
      method: 'POST',
      body: JSON.stringify({ type, note })
    });
  },

  async createPet(data) {
    return this.request('/pets', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  async getOwners() {
    return this.request('/owners');
  },

  async getOwner(id) {
    return this.request(`/owners/${id}`);
  },

  async getDashboardCapacity() {
    return this.request('/dashboard/capacity');
  },

  async getDashboardPetTypes() {
    return this.request('/dashboard/pet-types');
  },

  async getDashboardBeds() {
    return this.request('/dashboard/beds');
  },

  async getDashboardTodayOverview() {
    return this.request('/dashboard/today-overview');
  }
};

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type !== 'success' ? type : ''}`;
  const iconMap = { success: '✅', error: '❌', warning: '⚠️' };
  toast.innerHTML = `
    <span class="toast-icon">${iconMap[type] || '📢'}</span>
    <span class="toast-message">${message}</span>
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function getStatusClass(completed, skipped) {
  if (skipped) return 'skipped';
  if (completed) return 'done';
  return 'pending';
}

function getStatusText(completed, skipped) {
  if (skipped) return '跳过';
  if (completed) return '已完成';
  return '待进行';
}
