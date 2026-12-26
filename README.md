# IndianOil Fire & Smoke Monitoring Dashboard

A responsive React + Vite demonstration dashboard for industrial fire and smoke monitoring. It includes routed dashboard, camera monitoring, alert management, detection history, and reports/settings views.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` and `npm run build` to check the source and production bundle.

## Demo data and integrations

Camera preview cards show a dark “Waiting for Camera Connection” state with no sample photographs. The camera component can accept a future video stream URL and detection results; no live CCTV stream, backend API, email service, or fire/smoke AI model is currently connected. Detection events and chart values remain demonstration data. Connect and validate the required services before operational deployment. The detection-history PDF action uses the browser print dialog; choose “Save as PDF” to export.
