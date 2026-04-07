function initCardToggles() {
    if (window.innerWidth > 1024) return;

    // FEATURE CARDS
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('click', function () {
            const isAlreadyActive = this.classList.contains('is-active');
            featureCards.forEach(c => c.classList.remove('is-active'));
            if (!isAlreadyActive) {
                this.classList.add('is-active');
            }
        });
    });

    // ENEMY CARDS
    const enemyCards = document.querySelectorAll('.enemy-card');
    enemyCards.forEach(card => {
        card.addEventListener('click', function () {
            const isAlreadyActive = this.classList.contains('is-active');
            enemyCards.forEach(c => c.classList.remove('is-active'));
            if (!isAlreadyActive) {
                this.classList.add('is-active');
            }
        });
    });

    // BOSS CARDS
    const bossCards = document.querySelectorAll('.boss-card');
    bossCards.forEach(card => {
        card.addEventListener('click', function () {
            const isAlreadyActive = this.classList.contains('is-active');
            bossCards.forEach(c => c.classList.remove('is-active'));
            if (!isAlreadyActive) {
                this.classList.add('is-active');
            }
        });
    });

    // STAGE ITEMS 
    const stageItems = document.querySelectorAll('.stage-item');
    stageItems.forEach(card => {
        card.addEventListener('click', function () {
            const isAlreadyActive = this.classList.contains('is-active');
            stageItems.forEach(c => c.classList.remove('is-active'));
            if (!isAlreadyActive) {
                this.classList.add('is-active');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initCardToggles);
window.addEventListener('resize', initCardToggles);