<script lang="ts">
  import "./my-message.style.css";

  export let text: string;
</script>

<div class="user-chat-container">
  <div class="user-chat-inner">
    <div class="user-avatar">F</div>
    <div class="user-message">
      {text}
    </div>
  </div>
</div>
