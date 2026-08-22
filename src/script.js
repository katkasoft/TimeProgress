document.addEventListener("DOMContentLoaded", () => {
    const fromForm = document.getElementById("from");
    const toForm = document.getElementById("to");
    const count = document.getElementById("count");
    const fill = document.getElementById("fill");
    const percentageText = document.getElementById("percentage");
    const formatInput = document.getElementById("format");
    const today = new Date();
    const yyyy = today.getFullYear();
    const mths = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');   
    const hh = String(today.getHours()).padStart(2, '0'); 
    const mins = String(today.getMinutes()).padStart(2, '0');;
    fromForm.value = `${yyyy}-${mths}-${dd}`;
    formatInput.addEventListener('change', () => {
        const format = formatInput.value;
        if (format == "ymd") {
            fromForm.value = `${yyyy}-${mths}-${dd}`;
        } else if (format == "mdh") {
            fromForm.value = `${mths}-${dd}-${hh}`;
        } else if (format == "dhm") {
            fromForm.value = `${dd}-${hh}-${mins}`;
        }
    })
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