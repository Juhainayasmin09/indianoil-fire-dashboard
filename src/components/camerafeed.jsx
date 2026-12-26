import { Camera, Expand, Flame } from "lucide-react";

export function CameraFeed({ camera, compact = false, onExpand }) {
  const offline = camera.status === "Offline";
  return (
    <article className={`camera-card ${compact ? "camera-card-compact" : ""}`}>
      <div className="camera-heading">
        <span><strong>{camera.id}</strong><span className="camera-location">{camera.location}</span></span>
        <span className={`camera-live ${offline ? "offline" : ""}`}>
          <span className="live-dot" /> {offline ? "Offline" : "Online"}
        </span>
      </div>
      <div className="camera-feed">
        {camera.streamUrl ? (
          <video className="camera-stream" src={camera.streamUrl} autoPlay muted playsInline />
        ) : (
          <div className="camera-placeholder">
            <Camera size={25} strokeWidth={1.8} />
            <span>Waiting for Camera Connection</span>
          </div>
        )}
        {camera.type && camera.confidence != null && (
          <div className={`detection-box ${camera.type.toLowerCase()}`}>
            <span>{camera.type === "Fire" && <Flame size={12} />} {camera.type} {camera.confidence}%</span>
          </div>
        )}
        {onExpand && (
          <button className="feed-expand icon-button" aria-label={`Expand ${camera.id} camera preview`} onClick={() => onExpand(camera)}>
            <Expand size={15} />
          </button>
        )}
      </div>
      {!compact && (
        <div className="camera-footer">
          <span>{camera.location}</span>
          <span className={offline ? "text-muted" : "text-green"}>{offline ? "Connection lost" : camera.type ? `${camera.type} detected` : "No detections"}</span>
        </div>
      )}
    </article>
  );
}

export default CameraFeed;