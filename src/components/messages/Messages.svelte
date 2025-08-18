<script lang="ts">
  export let message;
</script>

<div class="message {message.type}">
  <div class="message-avatar {message.type}">
    {message.type === "user" ? "👤" : message.type === "error" ? "❌" : "🤖"}
  </div>
  <div class="message-content">
    <div class="message-bubble {message.type}">
      <div>{message.content}</div>
      <div class="message-footer">
        <span class="timestamp">{message.timestamp}</span>
      </div>
    </div>
  </div>
</div>
