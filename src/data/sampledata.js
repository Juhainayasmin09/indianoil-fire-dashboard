export const cameraData = [
  { id: "CAM-01", location: "Tank Area", status: "Online" },
  { id: "CAM-02", location: "Utility Zone", status: "Online" },
  { id: "CAM-03", location: "Loading Bay", status: "Online" },
  { id: "CAM-04", location: "Storage Area", status: "Online" },
  { id: "CAM-05", location: "Pipeline Area", status: "Offline" },
  { id: "CAM-06", location: "Processing Unit", status: "Online" },
  { id: "CAM-07", location: "Warehouse", status: "Online" },
  { id: "CAM-08", location: "Gate Area", status: "Offline" },
];

export const alertSeed = [
  { id: "ALT-1045", type: "Fire", severity: "Critical", camera: "CAM-01", timestamp: "12:16 PM, 25 Dec", confidence: 94, status: "New" },
  { id: "ALT-1044", type: "Smoke", severity: "Warning", camera: "CAM-02", timestamp: "12:08 PM, 25 Dec", confidence: 88, status: "New" },
  { id: "ALT-1043", type: "Smoke", severity: "Warning", camera: "CAM-03", timestamp: "11:52 AM, 25 Dec", confidence: 82, status: "Acknowledged" },
  { id: "ALT-1042", type: "Fire", severity: "Critical", camera: "CAM-01", timestamp: "11:37 AM, 25 Dec", confidence: 91, status: "New" },
  { id: "ALT-1041", type: "Smoke", severity: "Normal", camera: "CAM-04", timestamp: "10:58 AM, 25 Dec", confidence: 76, status: "Resolved" },
  { id: "ALT-1040", type: "Smoke", severity: "Warning", camera: "CAM-06", timestamp: "10:21 AM, 25 Dec", confidence: 85, status: "New" },
  { id: "ALT-1039", type: "Fire", severity: "Normal", camera: "CAM-03", timestamp: "09:42 AM, 25 Dec", confidence: 93, status: "Acknowledged" },
  { id: "ALT-1038", type: "Smoke", severity: "Normal", camera: "CAM-07", timestamp: "09:16 AM, 25 Dec", confidence: 72, status: "Resolved" },
  { id: "ALT-1037", type: "Smoke", severity: "Warning", camera: "CAM-02", timestamp: "08:45 AM, 25 Dec", confidence: 89, status: "New" },
  { id: "ALT-1036", type: "Smoke", severity: "Normal", camera: "CAM-08", timestamp: "08:22 AM, 25 Dec", confidence: 68, status: "Resolved" },
  { id: "ALT-1035", type: "Fire", severity: "Normal", camera: "CAM-06", timestamp: "07:51 AM, 25 Dec", confidence: 90, status: "Acknowledged" },
  { id: "ALT-1034", type: "Smoke", severity: "Warning", camera: "CAM-04", timestamp: "07:24 AM, 25 Dec", confidence: 84, status: "New" },
];

export const detectionSeed = [
  { id: "EVT-0782", type: "Fire", camera: "CAM-01", timestamp: "12:16 PM, 25 Dec 2026", confidence: 94, date: "2026-12-25" },
  { id: "EVT-0781", type: "Smoke", camera: "CAM-02", timestamp: "12:08 PM, 25 Dec 2026", confidence: 88, date: "2026-12-25" },
  { id: "EVT-0780", type: "Smoke", camera: "CAM-03", timestamp: "11:52 AM, 25 Dec 2026", confidence: 82, date: "2026-12-25" },
  { id: "EVT-0779", type: "Fire", camera: "CAM-01", timestamp: "11:37 AM, 25 Dec 2026", confidence: 91, date: "2026-12-25" },
  { id: "EVT-0778", type: "Smoke", camera: "CAM-04", timestamp: "10:58 AM, 25 Dec 2026", confidence: 76, date: "2026-12-25" },
  { id: "EVT-0777", type: "Smoke", camera: "CAM-06", timestamp: "10:21 AM, 24 Dec 2026", confidence: 85, date: "2026-12-24" },
  { id: "EVT-0776", type: "Fire", camera: "CAM-03", timestamp: "09:42 AM, 24 Dec 2026", confidence: 93, date: "2026-12-24" },
  { id: "EVT-0775", type: "Smoke", camera: "CAM-07", timestamp: "09:16 AM, 23 Dec 2026", confidence: 72, date: "2026-12-23" },
  { id: "EVT-0774", type: "Smoke", camera: "CAM-02", timestamp: "08:45 AM, 23 Dec 2026", confidence: 89, date: "2026-12-23" },
  { id: "EVT-0773", type: "Fire", camera: "CAM-06", timestamp: "07:51 AM, 22 Dec 2026", confidence: 90, date: "2026-12-22" },
  { id: "EVT-0772", type: "Smoke", camera: "CAM-04", timestamp: "07:24 AM, 21 Dec 2026", confidence: 84, date: "2026-12-21" },
  { id: "EVT-0771", type: "Fire", camera: "CAM-01", timestamp: "06:55 AM, 20 Dec 2026", confidence: 87, date: "2026-12-20" },
];
