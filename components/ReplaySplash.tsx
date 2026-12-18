'use client';
export default function ReplaySplash() {
  return (<div className="note">Draft for review &middot; sample text <button onClick={() => dispatchEvent(new Event('svai-replay'))}>Replay splash</button></div>);
}
