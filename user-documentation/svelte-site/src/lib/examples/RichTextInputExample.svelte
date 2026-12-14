<script lang="ts">
  let content = $state(
    '<p>Hello <strong>Bootstrap Extensions</strong>! Try adding a <a href="https://getbootstrap.com" target="_blank" rel="noopener noreferrer">link</a> or highlighting text.</p>',
  );
</script>

<div>
  <div class="mb-3">
    <BeRichTextInput
      bind:value={content}
      placeholder="Write something..."
    />
  </div>

  <div class="card mb-3">
    <div class="card-header small fw-semibold">Rendered with BeSafeHtml</div>
    <div class="card-body">
      <BeSafeHtml {content} />
    </div>
  </div>

  <BeDebug data={content} isShown />
</div>
