<script lang="ts">
  import "./input-area.style.css";
  import { CONSTANTS } from "../../helpers";

  export let onMessageSent: (message: string) => void;

  let message: string = "";

  const sendMessage = () => {
    if (message.trim()) {
      onMessageSent(message);
      message = "";
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };
</script>

<div class="input-container">
  <div class="input-controls">
    <div class="language-selector">
      <label class="language-label" for="language-select">Lenguaje:</label>
      <select id="language-select" class="language-select">
        {#each CONSTANTS.LANGUAGES as lang}
          <option value={lang}>{lang === "other" ? "Otro" : lang}</option>
        {/each}
      </select>
    </div>

    <div class="input-row">
      <div class="input-wrapper">
        <textarea
          class="message-input"
          data-input
          placeholder={CONSTANTS.PLACEHOLDER_TEXT}
          on:keydown={handleKeyDown}
          bind:value={message}
        ></textarea>
      </div>
      <button class="send-btn" data-action="send" on:click={sendMessage}>
        Enviar
      </button>
    </div>
  </div>
</div>
