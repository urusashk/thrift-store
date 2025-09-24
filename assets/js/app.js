// Alpine-ready helpers can go here later
document.addEventListener('alpine:init', () => {
    // Example: global Alpine store for cart count
    window.Alpine.store('cart', {
        count: 0,
        add(amount = 1) { this.count += amount },
        reset() { this.count = 0 },
    })
})


