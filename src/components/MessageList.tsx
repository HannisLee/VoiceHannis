interface Message {
  id: number;
  time: string;
  content: string;
  type: "input" | "assistant";
}

const sampleMessages: Message[] = [
  { id: 1, time: "12:53", content: "帮我晚整的翻译一下这个作业吧。", type: "input" },
  { id: 2, time: "12:49", content: "帮我仔细的完成这个report。", type: "input" },
  { id: 3, time: "12:49", content: "你的内容", type: "input" },
  { id: 4, time: "12:49", content: "图片是作业，参考pdf", type: "input" },
  {
    id: 5,
    time: "12:44",
    content:
      "这里是会有个作业assment，帮我查看一下这个assment是什么意思，帮我解析一下，目前先不用做。",
    type: "input",
  },
];

export default function MessageList() {
  return (
    <div className="message-list">
      {sampleMessages.map((msg) => (
        <div key={msg.id} className="message-item">
          <div className="message-header">
            <span className="message-time">{msg.time}</span>
            <span className="message-type">
              {msg.type === "input" ? "语音输入" : "语音助手"}
            </span>
          </div>
          <div className="message-content">{msg.content}</div>
          <div className="message-actions">
            <button className="action-btn">📋 复制</button>
            <button className="action-btn delete">🗑️ 删除</button>
            <button className="action-btn">⋯</button>
          </div>
        </div>
      ))}
    </div>
  );
}
