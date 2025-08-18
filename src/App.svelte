<script lang="ts">
  import Header from "./components/header/Header.svelte";
  import InputArea from "./components/inputArea/InputArea.svelte";
  import Welcome from "./components/welcome/Welcome.svelte";

  let messages: string[] = [];

  const clearHeader = () => {
    messages = [];
    console.log("clear header");
  };

  const handleMessageSent = (message: string) => {
    messages = [...messages, message];
    console.log("message --> ", message);
    console.log("messages ACA --> ", messages);
  };
</script>

<main class="main-container">
  <Header clear={clearHeader} />

  {#if messages.length === 0}
    <Welcome />
  {/if}

  <InputArea onMessageSent={handleMessageSent} />
</main>
