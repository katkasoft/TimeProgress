document.addEventListener("DOMContentLoaded", () => {
    const fromForm = document.getElementById("from");
    const toForm = document.getElementById("to");
    const count = document.getElementById("count");
    const fill = document.getElementById("fill");
    const percentageText = document.getElementById("percentage");
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');    
    fromForm.value = `${yyyy}-${mm}-${dd}`;
    count.addEventListener('click', () => {
        const from = fromForm.value.trim();
        const to = toForm.value.trim()
        if (from == "" || to == "") return
        const isoDateRegex = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
        if (!isoDateRegex.test(from) || !isoDateRegex.test(from)) {
            alert("Date must be in yyyy-mm-dd format");
            return;
        }
        const start = new Date(fromForm.value);
        const end = new Date(toForm.value);
        const now = new Date();
        const totalTime = end - start;
        const elapsed = now - start;
        let progress = (elapsed / totalTime) * 100;
        progress = Math.min(100, Math.max(0, progress));
        fill.style.width = progress + '%';
        percentageText.textContent = progress.toFixed(1) + '%';
    })
})