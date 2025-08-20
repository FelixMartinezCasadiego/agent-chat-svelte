<script lang="ts">
  import Welcome from "../../components/welcome/Welcome.svelte";
  import DashboardLayout from "../../layouts/dashboard-layout/DashboardLayout.layout.svelte";
  import AgentMessage from "../../components/chat-bubbles/agent-message/AgentMessage.svelte";

  export let messages: string[] = [];

  interface Message {
    text: string;
    isGpt: boolean;
  }
</script>

<div>
  <DashboardLayout>
    {#if messages.length === 0}
      <Welcome />
    {/if}

    <AgentMessage text={"ESTO ES UNA PRUEBA"} />
  </DashboardLayout>
</div>
