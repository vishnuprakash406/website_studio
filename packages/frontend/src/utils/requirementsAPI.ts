// API utility for requirements form
import { RequirementsFormData } from '../shared/src/requirementTypes';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class RequirementsFormAPI {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private getHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Use JWT token if available, otherwise use x-user-id
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else {
      headers['x-user-id'] = localStorage.getItem('userId') || '';
    }

    return headers;
  }

  async createForm(title: string, description?: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ title, description }),
    });

    if (!response.ok) throw new Error('Failed to create form');
    return await response.json();
  }

  async getForm(formId: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}`, {
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to fetch form');
    return await response.json();
  }

  async updateForm(formId: string, updates: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });

    if (!response.ok) throw new Error('Failed to update form');
    return await response.json();
  }

  async getUserForms(): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/requirements/forms`, {
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to fetch forms');
    return await response.json();
  }

  async deleteForm(formId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to delete form');
  }

  async updateFormStatus(formId: string, status: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/status`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ status }),
    });

    if (!response.ok) throw new Error('Failed to update form status');
    return await response.json();
  }

  async updateSectionProgress(formId: string, sectionName: string, completionPercentage: number): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/section/${sectionName}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ completionPercentage }),
    });

    if (!response.ok) throw new Error('Failed to update section progress');
    return await response.json();
  }

  async addComment(formId: string, comment: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/comments`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ comment }),
    });

    if (!response.ok) throw new Error('Failed to add comment');
    return await response.json();
  }

  async getComments(formId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/comments`, {
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to fetch comments');
    return await response.json();
  }

  async uploadFile(formId: string, file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);

    const headers: any = {};
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else {
      headers['x-user-id'] = localStorage.getItem('userId') || '';
    }

    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/files`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) throw new Error('Failed to upload file');
    return await response.json();
  }

  async getFormFiles(formId: string): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/files`, {
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to fetch files');
    return await response.json();
  }

  async deleteFile(formId: string, fileId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/requirements/forms/${formId}/files/${fileId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to delete file');
  }
}

export const requirementsAPI = new RequirementsFormAPI();
