<script lang="ts">
  import "./agent-message.style.css";

  export let text: string;
</script>

<div class="chat-container">
  <div class="chat-inner">
    <div class="avatar">G</div>
    <div class="message">
      {text}
    </div>
  </div>
</div>
