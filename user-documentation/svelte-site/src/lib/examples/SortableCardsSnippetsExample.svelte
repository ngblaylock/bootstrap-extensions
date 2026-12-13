<script lang="ts">
  let data = $state([
    { fruit: "Banana", price: 2.5 },
    { fruit: "Apple", price: 3 },
    { fruit: "Orange", price: 1.5 },
    { fruit: "Grapes", price: 2.75 },
  ]);

  let newFruit = $state("");
</script>

<div>
  <BeSortableCards bind:items={data} class="mb-3">
    {#snippet children(item, index)}
      <div class="py-2 px-3 d-flex align-items-end gap-2">
        <div class="flex-fill">
          <label for="fruit-price-{index}" class="form-label small mb-1">
            {item.fruit} Price
          </label>
          <input
            id="fruit-price-{index}"
            type="number"
            step="0.25"
            class="form-control form-control-sm"
            bind:value={item.price}
          />
        </div>
        <BeButton
          icon="mdi:close"
          size="sm"
          colorVariant="outline-danger"
          title="Remove"
          aria-label="Remove {item.fruit}"
          onclick={() => {
            data.splice(index, 1);
          }}
        />
      </div>
    {/snippet}
  </BeSortableCards>

  <div class="d-flex align-items-end gap-2 mb-3">
    <div class="flex-fill">
      <label for="add-fruit-input" class="form-label small mb-1">Add Fruit</label>
      <input
        id="add-fruit-input"
        type="text"
        class="form-control form-control-sm"
        bind:value={newFruit}
        placeholder="Strawberry"
      />
    </div>
    <BeButton
      size="sm"
      colorVariant="primary"
      disabled={!newFruit.trim()}
      onclick={() => {
        data.push({ fruit: newFruit.trim(), price: 0 });
        newFruit = "";
      }}
    >
      Add
    </BeButton>
  </div>

  <BeDebug {data} isShown />
</div>
