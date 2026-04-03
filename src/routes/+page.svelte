<script lang="ts">
  import type { PageData } from "./$types";
  import { env } from "$env/dynamic/public";

  let { data }: { data: PageData } = $props();
  const user = data.user;
  const portalUrl = env.PUBLIC_PORTAL_URL ?? "/";
</script>

<div style="min-height: 100vh; background: #fafafa; font-family: system-ui, sans-serif;">
  <!-- Header -->
  <header style="border-bottom: 1px solid #e4e4e7; background: white; padding: 1rem 1.5rem;">
    <div style="max-width: 56rem; margin: 0 auto; display: flex; align-items: center; justify-content: space-between;">
      <h1 style="font-size: 1.125rem; font-weight: 600; color: #18181b;">
        Tablero Test 2 <span style="font-size: 0.75rem; color: #a1a1aa; font-weight: 400;">(SvelteKit)</span>
      </h1>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span style="font-size: 0.875rem; color: #52525b;">{user.name}</span>
        <span style="background: #dbeafe; color: #1d4ed8; padding: 0.125rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem; font-weight: 500;">
          {user.role}
        </span>
        <a
          href={portalUrl}
          style="border: 1px solid #e4e4e7; padding: 0.375rem 0.75rem; border-radius: 0.375rem; font-size: 0.75rem; color: #71717a; text-decoration: none;"
        >
          Portal
        </a>
      </div>
    </div>
  </header>

  <!-- Content -->
  <main style="max-width: 56rem; margin: 0 auto; padding: 2rem 1.5rem;">
    <!-- SSO Info -->
    <div style="border: 1px solid #bbf7d0; background: #f0fdf4; padding: 1rem; border-radius: 0.5rem; margin-bottom: 2rem;">
      <p style="font-size: 0.875rem; font-weight: 500; color: #166534;">SSO funcionando correctamente</p>
      <p style="font-size: 0.75rem; color: #15803d; margin-top: 0.25rem;">
        Autenticado via Portal Linktic — SvelteKit app, mismo SDK.
      </p>
    </div>

    <!-- User Info -->
    <div style="border: 1px solid #e4e4e7; background: white; padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 2rem;">
      <h2 style="font-size: 0.875rem; font-weight: 500; color: #71717a; margin-bottom: 1rem;">
        Datos recibidos del Portal
      </h2>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
        <div>
          <dt style="font-size: 0.75rem; color: #a1a1aa;">ID</dt>
          <dd style="font-size: 0.875rem; color: #18181b; font-family: monospace; margin-top: 0.25rem;">
            {user.id.slice(0, 8)}...
          </dd>
        </div>
        <div>
          <dt style="font-size: 0.75rem; color: #a1a1aa;">Email</dt>
          <dd style="font-size: 0.875rem; color: #18181b; margin-top: 0.25rem;">{user.email}</dd>
        </div>
        <div>
          <dt style="font-size: 0.75rem; color: #a1a1aa;">Nombre</dt>
          <dd style="font-size: 0.875rem; color: #18181b; margin-top: 0.25rem;">{user.name}</dd>
        </div>
        <div>
          <dt style="font-size: 0.75rem; color: #a1a1aa;">Rol</dt>
          <dd style="font-size: 0.875rem; color: #18181b; margin-top: 0.25rem;">{user.role}</dd>
        </div>
      </div>
    </div>

    <!-- Role sections -->
    <h2 style="font-size: 0.875rem; font-weight: 500; color: #71717a; margin-bottom: 1rem;">
      Secciones por rol
    </h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
      <div style="border: 1px solid #e4e4e7; background: white; padding: 1rem; border-radius: 0.5rem;">
        <h3 style="font-size: 0.875rem; font-weight: 500; color: #18181b;">Vista general</h3>
        <p style="font-size: 0.75rem; color: #71717a; margin-top: 0.25rem;">Visible para todos.</p>
      </div>

      {#if user.role === "editor" || user.role === "admin"}
        <div style="border: 1px solid #bfdbfe; background: #eff6ff; padding: 1rem; border-radius: 0.5rem;">
          <h3 style="font-size: 0.875rem; font-weight: 500; color: #1e40af;">Edición</h3>
          <p style="font-size: 0.75rem; color: #3b82f6; margin-top: 0.25rem;">Visible para editor y admin.</p>
        </div>
      {/if}

      {#if user.role === "admin"}
        <div style="border: 1px solid #fde68a; background: #fffbeb; padding: 1rem; border-radius: 0.5rem;">
          <h3 style="font-size: 0.875rem; font-weight: 500; color: #92400e;">Administración</h3>
          <p style="font-size: 0.75rem; color: #d97706; margin-top: 0.25rem;">Visible solo para admin.</p>
        </div>
      {/if}
    </div>
  </main>
</div>
