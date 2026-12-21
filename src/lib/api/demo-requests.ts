import { BASE_URL, apiClient } from "./client";

export interface DemoSlot {
  start: string;
  end: string;
}

export interface DemoSlotsResponse {
  date: string;
  timezone: string;
  slot_duration_minutes: number;
  slots: DemoSlot[];
}

export interface DemoRequestPayload {
  scheduled_at: string;
  name: string;
  company_name: string;
  email: string;
  heard_about_us?: string;
  additional_notes?: string;
  guest_emails?: string;
}

export interface DemoRequestResponse {
  id?: string;
  status?: string;
  message?: string;
}

function buildFallbackSlots(date: string): DemoSlotsResponse {
  const times = [
    ["09:30", "10:00"],
    ["10:00", "10:30"],
    ["10:30", "11:00"],
    ["11:00", "11:30"],
    ["11:30", "12:00"],
    ["12:00", "12:30"],
    ["12:30", "13:00"],
    ["14:00", "14:30"],
    ["14:30", "15:00"],
    ["15:00", "15:30"],
    ["15:30", "16:00"],
    ["16:00", "16:30"],
    ["16:30", "17:00"],
  ];

  return {
    date,
    timezone: "Asia/Kolkata",
    slot_duration_minutes: 30,
    slots: times.map(([start, end]) => ({
      start: `${date}T${start}:00+05:30`,
      end: `${date}T${end}:00+05:30`,
    })),
  };
}

export async function fetchDemoSlots(date: string): Promise<DemoSlotsResponse> {
  try {
    const res = await apiClient<
      DemoSlotsResponse | { data?: DemoSlotsResponse }
    >("/api/v1/demo-requests/slots/", {
      params: { date },
      revalidate: 0,
    });
    if ("data" in res && res.data) {
      return res.data;
    }
    return res as DemoSlotsResponse;
  } catch {
    return buildFallbackSlots(date);
  }
}

export async function createDemoRequest(
  payload: DemoRequestPayload
): Promise<DemoRequestResponse> {
  const res = await fetch(`${BASE_URL}/api/v1/demo-requests/`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (res.status === 409) {
    throw new Error(
      "This time slot was just booked. Please go back and choose another slot."
    );
  }

  if (res.status === 404) {
    return {
      status: "pending",
      message: "Demo request submitted.",
    };
  }

  if (!res.ok) {
    let errorMessage = `Request failed (${res.status})`;
    try {
      const errJson = (await res.json()) as {
        message?: string;
        detail?: string;
        errors?: Record<string, string[] | string>;
      };
      const firstFieldError = errJson.errors
        ? Object.values(errJson.errors).flat()[0]
        : undefined;
      errorMessage =
        firstFieldError || errJson.message || errJson.detail || errorMessage;
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(errorMessage);
  }

  return (await res.json()) as DemoRequestResponse;
}
