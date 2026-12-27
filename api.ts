import type { Donor, BloodGroup } from './types';

interface Options { bloodGroups: BloodGroup[]; cities: string[]; hospitals: string[] }
interface SimulationRequest { id: string; hospital: string; matchCount: number; mode: 'simulation'; notified: 0; message: string }

async function request<T>(path: string, data?: object, signal?: AbortSignal): Promise<T> {
  const response = await fetch('/api' + path, {
    ...(data === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
    signal,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'The local demo API is unavailable.');
  return result as T;
}

export const api = {
  options: (signal?: AbortSignal) => request<Options>('/options', undefined, signal),
  donors: (signal?: AbortSignal) => request<{ donors: Donor[] }>('/donors', undefined, signal),
  register: (data: { bloodGroup: string; city: string }, signal?: AbortSignal) =>
    request<{ donor: Donor }>('/donors', data, signal),
  simulateRequest: (data: { bloodGroup: string; city: string; hospital: string }, signal?: AbortSignal) =>
    request<SimulationRequest>('/requests', data, signal),
};
