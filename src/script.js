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
    const mins = String(today.getMinutes()).padStart(2, '0');
    fromForm.value = `${yyyy}-${mths}-${dd}`;
    formatInput.addEventListener('change', () => {
        const format = formatInput.value;
        if (format === "ymd") {
            fromForm.value = `${yyyy}-${mths}-${dd}`;
        } else if (format === "mdh") {
            fromForm.value = `${mths}-${dd}-${hh}`;
        } else if (format === "dhm") {
            fromForm.value = `${dd}-${hh}-${mins}`;
        }
    });
    count.addEventListener('click', () => {
        const format = formatInput.value;
        const fromVal = fromForm.value.trim();
        const toVal = toForm.value.trim();
        if (fromVal === "" || toVal === "") return;
        const ymdRegex = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
        const mdhRegex = /^(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])-(?:[01]\d|2[0-3])$/;
        const dhmRegex = /^(?:0[1-9]|[12]\d|3[01])-(?:[01]\d|2[0-3])-(?:[0-5]\d)$/;
        if ((!ymdRegex.test(fromVal) || !ymdRegex.test(toVal)) && format === "ymd") {
            alert("Date must be in yyyy-mm-dd format");
            return;
        } else if ((!mdhRegex.test(fromVal) || !mdhRegex.test(toVal)) && format === "mdh") {
            alert("Date must be in mm-dd-hh format");
            return;
        } else if ((!dhmRegex.test(fromVal) || !dhmRegex.test(toVal)) && format === "dhm") {
            alert("Date must be in dd-hh-mm format");
            return;
        }
        let start, end;
        const currentYear = new Date().getFullYear();
        if (format === "ymd") {
            start = new Date(fromVal);
            end = new Date(toVal);
        } else if (format === "mdh") {
            start = new Date(`${currentYear}-${fromVal.replace(/^(\d{2})-(\d{2})-(\d{2})$/, '$1-$2T$3:00')}`);
            end = new Date(`${currentYear}-${toVal.replace(/^(\d{2})-(\d{2})-(\d{2})$/, '$1-$2T$3:00')}`);
        } else if (format === "dhm") {
            start = new Date(`${currentYear}-${mths}-${fromVal.replace(/^(\d{2})-(\d{2})-(\d{2})$/, '$1T$2:$3')}`);
            end = new Date(`${currentYear}-${mths}-${toVal.replace(/^(\d{2})-(\d{2})-(\d{2})$/, '$1T$2:$3')}`);
        }
        const now = new Date();
        const totalTime = end - start;
        const elapsed = now - start;
        if (totalTime <= 0) {
            alert("Конечная дата должна быть позже начальной!");
            return;
        }
        let progress = (elapsed / totalTime) * 100;
        progress = Math.min(100, Math.max(0, progress));
        fill.style.width = progress + '%';
        percentageText.textContent = progress.toFixed(1) + '%';
    });
});