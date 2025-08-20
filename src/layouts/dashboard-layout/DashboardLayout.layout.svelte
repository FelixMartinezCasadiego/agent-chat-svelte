<script lang="ts">
  import Header from "../../components/header/Header.svelte";
  import InputArea from "../../components/inputArea/InputArea.svelte";

  export let messages: string[] = [];

  const clearHeader = () => {
    messages = [];
    console.log("clear header");
  };

  const handleMessageSent = (message: string) => {
    messages = [...messages, message];
    console.log("message --> ", message);
    console.log("messages --> ", messages);
  };
</script>

<div class="main-container">
  <Header clear={clearHeader} />

  <slot />

  <InputArea onMessageSent={handleMessageSent} />
</div>
