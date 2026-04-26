export default function Toolbar() {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button className="toolbar-btn">
          <span className="btn-icon">⌨️</span>
          <span className="btn-label">左 Ctrl + 左 Win</span>
        </button>
        <button className="toolbar-btn">
          <span className="btn-icon">🎤</span>
          <span className="btn-label">语音输入</span>
          <span className="btn-sublabel">短按</span>
        </button>
        <button className="toolbar-btn">
          <span className="btn-icon">🤖</span>
          <span className="btn-label">语音助手</span>
          <span className="btn-sublabel">未设置</span>
        </button>
      </div>
      <div className="toolbar-stats">
        <div className="stat-item">
          <span className="stat-icon">⏱️</span>
          <span>47分</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">📄</span>
          <span>9,499 字</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⚡</span>
          <span>206 字/分</span>
        </div>
      </div>
    </div>
  );
}
