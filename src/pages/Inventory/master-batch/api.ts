
import axios from 'axios';
import { API_BASE } from  '../../../api';
export const fetchMasterBatchVendors = () => axios.get(`${API_BASE}/master-batch-vendors`).then(res => res.data);
export const addMasterBatchVendors = (vendor: { name: string; contact: string; address: string }) => axios.post(`${API_BASE}/master-batch-vendors`, vendor).then(res => res.data);

export const fetchMasterBatchColors = () => axios.get(`${API_BASE}/master-batch-colors`).then(res => res.data);
export const addMasterBatchColor = (data: { name: string; code: string; vendorId: string }) => axios.post(`${API_BASE}/master-batch-colors`, data).then(res => res.data);

export const fetchMasterBatchInventory = () => axios.get(`${API_BASE}/master-batch-inventory`).then(res => res.data);
export const addMasterBatchInventory = (data: { colorId: string; code: string; vendorId: string; weight: number }) => axios.post(`${API_BASE}/master-batch-inventory`, data).then(res => res.data);

