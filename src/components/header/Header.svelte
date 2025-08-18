<script lang="ts">
  import "./header.style.css";

  export let clear: () => void;
</script>

<div class="header">
  <div class="header-content">
    <div class="header-info">
      <div class="logo">💻</div>
      <div>
        <h1 class="title">Agente de Programación</h1>
        <p class="subtitle">
          Asistente especializado en resolver problemas de código
        </p>
      </div>
    </div>
    <button class="clear-btn" on:click={clear}>🗑️</button>
  </div>
</div>
